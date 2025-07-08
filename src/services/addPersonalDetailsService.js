import db from "../models/index.js";
import { v4 as uuidv4 } from "uuid";
const { User, Booking } = db;

export const addPersonalDetailsService = async (
  formData,
  quoteDetails,
  uuid,
) => {
  const {
    title,
    firstName,
    lastName,
    email,
    telephone,
    addrLine1,
    addrLine2,
    addrLine3,
    townCity,
    region,
    postcode,
  } = formData;

  const {
    arrDate,
    arrTime,
    retDate,
    retTime,
    duration,
    carParkId,
    carParkCode,
    amount,
    discountCode,
    originalAmount,
  } = quoteDetails;

  console.log("formData: ", JSON.stringify(formData));
  console.log("quoteDetails: ", JSON.stringify(quoteDetails));

  // Step 1: Find or create/update User
  let user = await User.findOne({ where: { email } });

  if (user) {
    await user.update({
      title,
      firstName,
      lastName,
      telephone,
      addrLine1,
      addrLine2,
      addrLine3,
      townCity,
      region,
      postcode,
    });
  } else {
    user = await User.create({
      title,
      firstName,
      lastName,
      email,
      telephone,
      addrLine1,
      addrLine2,
      addrLine3,
      townCity,
      region,
      postcode,
      carParkId,
    });
  }

  // Step 2: Normalize dates to midnight for accurate comparison
  const normalizeDate = (dateStr) => {
    const date = new Date(dateStr);
    date.setUTCHours(0, 0, 0, 0); // ensure time is 00:00:00 UTC
    return date;
  };

  const arrDateNormalized = normalizeDate(arrDate);
  const retDateNormalized = normalizeDate(retDate);

  // Step 3: Check for duplicate booking
  const whereClause = {
    userId: user.id,
    quoteId: quoteDetails.id,
    uuid,
    status: "pending",
    arrDate: arrDateNormalized,
    arrTime,
    retDate: retDateNormalized,
    retTime,
    duration,
    carParkId,
    carParkCode,
    amount,
    discountCode,
    originalAmount,
    paid: false,
  };

  console.log("========== whereClause: ", JSON.stringify(whereClause));

  const existingBooking = await Booking.findOne({ where: whereClause });

  if (existingBooking) {
    console.log("Duplicate booking found. Returning existing booking.");
    return existingBooking;
  }

  console.log("========== No duplicate booking found. Creating new booking.");

  const bookingUuid = uuidv4();

  console.log("durationCheck: ", JSON.stringify(duration));

  // Step 4: Create new Booking
  const newBooking = await Booking.create({
    userId: user.id,
    quoteId: quoteDetails.id,
    uuid,
    status: "pending",
    arrDate: arrDateNormalized,
    arrTime,
    retDate: retDateNormalized,
    retTime,
    duration,
    carParkId,
    carParkCode,
    amount,
    ...(discountCode && { discountCode }),
    originalAmount,
    paid: false,
    obTerminal: "",
    obFlightNo: "",
    ibTerminal: "",
    ibFlightNo: "",
    vRegistration: "",
    vManufacturer: "",
    vModel: "",
    vColor: "",
    paxNumber: 1,
    bookinguuid: bookingUuid,
  });

  return newBooking;
};
