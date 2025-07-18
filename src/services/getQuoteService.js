import {
  differenceInCalendarDays,
  addHours,
  subHours,
  formatISO,
} from "date-fns";
import db, { sequelize } from "../models/index.js";
import { v4 as uuidv4 } from "uuid";
import { Op, where, fn, col } from "sequelize";
import { sendZeroResultsEmail } from "./emailService.js";

const { Quote } = db;

export const getQuoteService = async (
  arrDate,
  arrTime,
  retDate,
  retTime,
  discountCode,
  carParkCode,
  req = null,
) => {
  const arrTimePriorBuffer = parseInt(
    process.env.ARR_TIME_PRIOR_BUFFER || "0",
    10,
  );
  const arrTimePostBuffer = parseInt(
    process.env.ARR_TIME_POST_BUFFER || "0",
    10,
  );
  const retTimePriorBuffer = parseInt(
    process.env.RET_TIME_PRIOR_BUFFER || "0",
    10,
  );
  const retTimePostBuffer = parseInt(
    process.env.RET_TIME_POST_BUFFER || "0",
    10,
  );
  const maxAllowableOverlaps = parseInt(
    process.env.MAX_ALLOWABLE_OVERLAPS || "0",
    10,
  );

  console.log('arrDate: "' + arrDate + '"');
  console.log('arrTime: "' + arrTime + '"');
  console.log('retDate: "' + retDate + '"');
  console.log('retTime: "' + retTime + '"');

  const duration = differenceInCalendarDays(
    new Date(retDate),
    new Date(arrDate),
  );

  const formattedArrDate = new Date(arrDate).toISOString().split("T")[0];
  const formattedRetDate = new Date(retDate).toISOString().split("T")[0];
  const quoteUuid = uuidv4();

  let finalResults = [];
  let overlapsTooHigh = false;

  console.log("quoteUuid: " + quoteUuid);

  // STEP 1: Check for booking overlaps if no carParkCode is provided. If carParkCode provided it is a quote recap request
  if (!carParkCode) {
    console.log("checking for overlaps...");

    // Create DateTime objects from date and time strings
    const arrDateTime = new Date(`${arrDate}T${arrTime}`);
    const retDateTime = new Date(`${retDate}T${retTime}`);

    const arrStart = subHours(arrDateTime, arrTimePriorBuffer);
    const arrEnd = addHours(arrDateTime, arrTimePostBuffer);

    const retStart = subHours(retDateTime, retTimePriorBuffer);
    const retEnd = addHours(retDateTime, retTimePostBuffer);

    // helper ⇒ 'HH:mm'
    const toHHMM = (d) => d.toTimeString().slice(0, 5);
    // helper ⇒ 'YYYY-MM-DD'
    const toYMD = (d) => formatISO(d, { representation: "date" });

    const buildTimeClause = (dateCol, dateObjStart, dateObjEnd) => {
      const sameDay = toYMD(dateObjStart) === toYMD(dateObjEnd);

      // window stays inside a single day   → one clause
      if (sameDay) {
        return {
          [Op.and]: [
            where(fn("DATE", col(dateCol)), toYMD(dateObjStart)),
            {
              [dateCol.replace("Date", "Time")]: {
                [Op.between]: [toHHMM(dateObjStart), toHHMM(dateObjEnd)],
              },
            },
          ],
        };
      }

      // window spans midnight  → two sub-clauses OR’ed together
      return {
        [Op.or]: [
          {
            [Op.and]: [
              where(fn("DATE", col(dateCol)), toYMD(dateObjStart)),
              {
                [dateCol.replace("Date", "Time")]: {
                  [Op.gte]: toHHMM(dateObjStart),
                },
              },
            ],
          },
          {
            [Op.and]: [
              where(fn("DATE", col(dateCol)), toYMD(dateObjEnd)),
              {
                [dateCol.replace("Date", "Time")]: {
                  [Op.lte]: toHHMM(dateObjEnd),
                },
              },
            ],
          },
        ],
      };
    };

    const arrivalClause = buildTimeClause("arrDate", arrStart, arrEnd);
    const returnClause = buildTimeClause("retDate", retStart, retEnd);

    const overlapCount = await db.Booking.count({
      where: {
        status: "confirmed",
        [Op.or]: [arrivalClause, returnClause],
      },
    });

    console.log("overlapCount: ", overlapCount);

    overlapsTooHigh = overlapCount > maxAllowableOverlaps;

    console.log("overlapsTooHigh: " + overlapsTooHigh);
  }

  // STEP 2: If overlaps within acceptable range generate quote
  if (!overlapsTooHigh) {
    const replacements = {
      formattedArrDate,
      formattedRetDate,
      bookingDuration: duration,
    };

    if (carParkCode) {
      replacements.carParkCode = carParkCode;
    }

    const results = await sequelize.query(
      `
  SELECT 
      cp.*, 
      p.amount AS base_amount, 
      rb."rateBand", 
      orate."dailyOverageRate", 
      orate."maxGranularDuration"
  FROM "CarParks" cp
  JOIN (
      SELECT DISTINCT ON (rb."carParkCode")
      rb.*
      FROM "RateBands" rb
      WHERE (
        :formattedArrDate BETWEEN rb."startDate" AND rb."endDate"
        OR :formattedRetDate BETWEEN rb."startDate" AND rb."endDate"
      )
      ORDER BY rb."carParkCode", rb."id" DESC
  ) rb ON cp."carParkCode" = rb."carParkCode"
  LEFT JOIN "OverageRates" orate 
      ON cp."carParkCode" = orate."carParkCode"
      AND rb."rateBand" = orate."rateBand"
  LEFT JOIN LATERAL (
      SELECT *
      FROM "Prices" p2
      WHERE p2."carParkCode" = cp."carParkCode"
      AND p2."rateBand" = rb."rateBand"
      AND p2."duration" = LEAST(:bookingDuration, COALESCE(orate."maxGranularDuration", 15))
      LIMIT 1
  ) p ON true
  WHERE rb."rateBand" != 'X'
      AND cp."active" = TRUE
      ${carParkCode ? 'AND cp."carParkCode" = :carParkCode' : ""}
  `,
      {
        replacements,
        type: sequelize.QueryTypes.SELECT,
      },
    );
    console.log("results", JSON.stringify(results));

    // Initialize discount state
    let discount = null;
    let discountStatus = "none";

    if (discountCode) {
      const today = new Date().toISOString().split("T")[0];
      const [discountResult] = await sequelize.query(
        `
      SELECT *
      FROM "DiscountCodes"
      WHERE code = :discountCode
      LIMIT 1
      `,
        {
          replacements: { discountCode },
          type: sequelize.QueryTypes.SELECT,
        },
      );

      if (!discountResult || !discountResult.active) {
        discountStatus = "invalid";
      } else if (
        today <
          new Date(discountResult.validFrom).toISOString().split("T")[0] ||
        today > new Date(discountResult.validTo).toISOString().split("T")[0]
      ) {
        discountStatus = "expired";
      } else if (
        discountResult.usageLimit !== null &&
        discountResult.timesUsed >= discountResult.usageLimit
      ) {
        discountStatus = "usage_limit_reached";
      } else {
        discount = discountResult;
        discountStatus = "valid";
      }
    }

    // Calculate totals and apply discount if applicable
    finalResults = results.map((row) => {
      const maxDuration = parseInt(row.maxGranularDuration || 15);
      const extraDays = duration > maxDuration ? duration - maxDuration : 0;
      const extraCost = extraDays * parseFloat(row.dailyOverageRate || 0);
      const baseAmount = parseFloat(row.base_amount);
      const totalBeforeDiscount = baseAmount + extraCost;

      let discountAmount = 0;

      if (discountStatus === "valid") {
        if (discount.discountType === "percentage") {
          discountAmount =
            (totalBeforeDiscount * parseFloat(discount.discountValue)) / 100;
        } else if (discount.discountType === "fixed") {
          discountAmount = parseFloat(discount.discountValue);
        }
      }

      const totalAfterDiscount = Math.max(
        0,
        totalBeforeDiscount - discountAmount,
      );

      return {
        ...row,
        quotedDuration: duration,
        totalBeforeDiscount,
        discountApplied: discount ? discount.code : null,
        discountStatus,
        discountAmount,
        totalAmount: totalAfterDiscount,
      };
    });
  }

  // STEP 3: Create a new quote record if no carParkCode is provided. If carParkCode provided it is a quote recap request
  if (!carParkCode) {
    try {
      await Quote.create({
        arrDate,
        arrTime,
        retDate,
        retTime,
        duration,
        ...(discountCode && { discountCode }),
        uuid: quoteUuid,
        numResults: finalResults.length,
      });
    } catch (err) {
      console.error("Failed to log quote request:", err.message);
    }

    // STEP 4: Send email if we have a zero result
    if (finalResults.length === 0) {
      sendZeroResultsEmail({
        arrDate,
        arrTime,
        retDate,
        retTime,
        discountCode,
        overlapsTooHigh,
        quoteUuid,
        duration,
        extra: {
          ip: req?.ip || "unknown",
          ua: req?.headers?.["user-agent"] || "unknown",
        },
      }).catch((err) =>
        console.error("Failed to send ZERO RESULTS email:", err.message),
      );
    }
  }

  // STEP 4: Final quote return
  return { uuid: quoteUuid, quotes: finalResults };
};
