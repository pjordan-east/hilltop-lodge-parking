import express from "express";
import Stripe from "stripe";
import bcrypt from "bcrypt";
import { parseISO, isAfter } from "date-fns";

import requireLogin from "../../middleware/requireLogin.js";
import validateContactUsForm from "../../middleware/contactUsFormValidator.js";
import validateGetQuote from "../../middleware/getQuoteInputValidator.js";
import validatePersonalDetails from "../../middleware/personalDetailsInputValidator.js";
import validateTravelDetails from "../../middleware/travelDetailsInputValidator.js";

import {
  getCarParkByIdService,
  getQuoteService,
  getQuoteDetailsService,
  addQuoteResultsDetailsService,
  getBookingDetailsService,
  addPersonalDetailsService,
  addTravelDetailsService,
  createAccountTokenService,
  getValidTokenWithUserService,
  updateUserPasswordAndConsumeTokenService,
  getUserByEmailService,
  getUserWithBookingsService,
  updateUserByIdService,
  updateBookingByUuidService,
} from "../../services/index.js";

import { isEmpty } from "../../utils/dataUtils.js";
import { formatDates } from "../../utils/formatDates.js";
import { formatTimes } from "../../utils/formatTimes.js";
import { sendGeneralEmail } from "../../services/emailService.js";
import { ensureBookingFinalised } from "../../utils/bookingUtils.js";
import { getHourOptions, getMinuteOptions } from "../../utils/timeOptions.js";

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Helpers
const setCookie = (res, name, value) => {
  res.cookie(name, value, {
    maxAge: 3 * 24 * 60 * 60 * 1000,
    sameSite: "Lax",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
};

const isProduction = process.env.NODE_ENV === "production";

const defaultStylesheets = isProduction
  ? ["/css/tailwind.css", "/css/global.min.css"]
  : ["/css/tailwind.css", "/css/global.css"];

const homepageStylesheets = isProduction
  ? [...defaultStylesheets, "/css/airbnb.min.css"]
  : [...defaultStylesheets, "/css/airbnb.css"];

const timeOptionVars = (selected = {}) => ({
  arrHourOptions: getHourOptions(selected.arrHour),
  arrMinuteOptions: getMinuteOptions(selected.arrMinute),
  retHourOptions: getHourOptions(selected.retHour),
  retMinuteOptions: getMinuteOptions(selected.retMinute),
});

// GET /
router.get("/", (req, res) => {
  res.render("homepage", {
    formData: {},
    validationErrors: {},
    stylesheets: homepageStylesheets,
    ...timeOptionVars(),
  });
});

// GET /about-us
router.get("/about-us", (req, res) => {
  res.render("about-us", {
    formData: {},
    validationErrors: {},
    stylesheets: homepageStylesheets,
    ...timeOptionVars(),
  });
});

// GET /how-it-works
router.get("/how-it-works", (req, res) => {
  res.render("how-it-works", {
    formData: {},
    validationErrors: {},
    stylesheets: homepageStylesheets,
    ...timeOptionVars(),
  });
});

// GET /directions
router.get("/directions", (req, res) => {
  res.render("directions", {
    formData: {},
    validationErrors: {},
    stylesheets: homepageStylesheets,
    ...timeOptionVars(),
  });
});

// GET /faq
router.get("/faq", (req, res) => {
  res.render("faq", {
    formData: {},
    validationErrors: {},
    stylesheets: homepageStylesheets,
    ...timeOptionVars(),
  });
});

// GET /contact-us
router.get("/contact-us", (req, res) => {
  res.render("contact-us", {
    formData: {},
    validationErrors: {},
    stylesheets: homepageStylesheets,
    successMessage: null,
    ...timeOptionVars(),
  });
});

// GET /privacy policy
router.get("/privacy-policy", (req, res) => {
  res.render("privacy-policy", {
    formData: {},
    validationErrors: {},
    stylesheets: homepageStylesheets,
    ...timeOptionVars(),
  });
});

// GET /terms & conditions
router.get("/terms-conditions", (req, res) => {
  res.render("terms-conditions", {
    formData: {},
    validationErrors: {},
    stylesheets: homepageStylesheets,
    ...timeOptionVars(),
  });
});

// GET /sitemap
router.get("/sitemap", (req, res) => {
  res.render("sitemap", {
    formData: {},
    validationErrors: {},
    stylesheets: homepageStylesheets,
    ...timeOptionVars(),
  });
});

// POST /contact-us
router.post("/contact-us", validateContactUsForm, async (req, res) => {
  const formData = req.body;

  if (req.validationErrors) {
    return res.render("contact-us", {
      formData,
      validationErrors: req.validationErrors,
      successMessage: null,
      ...timeOptionVars(),
      stylesheets: homepageStylesheets,
    });
  }

  try {
    await sendGeneralEmail(
      "phil@hilltoplodgeparking.com",
      `Contact Form: ${formData.subject}`,
      `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${formData.name}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Subject:</strong> ${formData.subject}</p>
        <p><strong>Message:</strong><br>${formData.message.replace(/\n/g, "<br>")}</p>
      `,
    );

    res.render("contact-us", {
      formData: {},
      successMessage: "Thank you for contacting us. We'll be in touch shortly.",
      validationErrors: {},
      ...timeOptionVars(),
      stylesheets: homepageStylesheets,
    });
  } catch (err) {
    console.error("Error sending contact email:", err);
    res.render("contact-us", {
      formData,
      errorMessage: "Something went wrong. Please try again later.",
      validationErrors: {},
      ...timeOptionVars(),
      successMessage: null,
      stylesheets: homepageStylesheets,
    });
  }
});

// POST /booking/result
router.post("/booking/result", validateGetQuote, async (req, res) => {
  const formData = req.body;
  if (req.validationErrors) {
    console.log("formData", formData);

    return res.render("homepage", {
      formData,
      validationErrors: req.validationErrors,
      stylesheets: homepageStylesheets,
      ...timeOptionVars(formData),
    });
  }

  formData.arrTime = `${formData.arrHour}:${formData.arrMinute}`;
  formData.retTime = `${formData.retHour}:${formData.retMinute}`;

  try {
    const results = await getQuoteService(
      formData.arrDate,
      formData.arrTime,
      formData.retDate,
      formData.retTime,
      formData.discountCode,
      null,
      req,
    );

    if (results?.uuid) setCookie(res, "uuid", results.uuid);

    res.render("quote-results", {
      results,
      formData,
      ...formatDates(formData.arrDate, formData.retDate),
      stylesheets: homepageStylesheets,
      ...timeOptionVars(formData),
    });
  } catch (err) {
    console.error("Quote error:", err);
    res.render("homepage", {
      formData,
      errorMessage:
        "Something went wrong while getting your quote. Please try again.",
      validationErrors: {},
      stylesheets: homepageStylesheets,
      ...timeOptionVars(formData),
    });
  }
});

// GET /booking/booking-details
router.get("/booking/booking-details", async (req, res) => {
  const { carParkId, carParkCode } = req.query;
  const uuid = req.cookies.uuid;
  if (!uuid || !carParkId || !carParkCode) return res.redirect("/quote");

  try {
    const quoteDetails = await getQuoteDetailsService(uuid);
    if (!quoteDetails?.carPark) return res.redirect("/quote");

    const { arrDate, arrTime, retDate, retTime, duration, discountCode } =
      quoteDetails;
    const carPark = await getCarParkByIdService(carParkId);
    const priceResult = await getQuoteService(
      arrDate,
      arrTime,
      retDate,
      retTime,
      discountCode,
      carParkCode,
      null,
    );

    const price = priceResult?.quotes?.[0]?.totalAmount;
    const originalPrice = priceResult?.quotes?.[0]?.totalBeforeDiscount;
    if (typeof price !== "number") return res.redirect("/quote");

    await addQuoteResultsDetailsService(
      uuid,
      carParkId,
      carParkCode,
      price,
      originalPrice,
    );

    res.render("booking-details", {
      ...formatDates(arrDate, retDate),
      ...formatTimes(arrTime, retTime),
      formData: {},
      carPark,
      duration,
      discountCode,
      amount: price,
      totalBeforeDiscount: originalPrice,
      discountAmount: originalPrice - price,
      carParkName: carPark.name,
      carParkImage: carPark.image,
      errorMessage: null,
      validationErrors: {},
      stylesheets: defaultStylesheets,
    });
  } catch (err) {
    console.error("Booking details error:", err);
    res.redirect("/quote");
  }
});

// GET /booking/personal-details
router.get("/booking/personal-details", async (req, res) => {
  const { carParkId, carParkCode } = req.query;
  const uuid = req.cookies.uuid;
  if (!uuid || !carParkId || !carParkCode) return res.redirect("/quote");

  try {
    const quoteDetails = await getQuoteDetailsService(uuid);
    if (!quoteDetails?.carPark) return res.redirect("/quote");

    const { arrDate, arrTime, retDate, retTime, duration, discountCode } =
      quoteDetails;
    const carPark = await getCarParkByIdService(carParkId);
    const priceResult = await getQuoteService(
      arrDate,
      arrTime,
      retDate,
      retTime,
      discountCode,
      carParkCode,
      null,
    );

    const price = priceResult?.quotes?.[0]?.totalAmount;
    const originalPrice = priceResult?.quotes?.[0]?.totalBeforeDiscount;
    if (typeof price !== "number") return res.redirect("/quote");

    await addQuoteResultsDetailsService(
      uuid,
      carParkId,
      carParkCode,
      price,
      originalPrice,
    );

    res.render("personal-details", {
      ...formatDates(arrDate, retDate),
      ...formatTimes(arrTime, retTime),
      formData: {},
      carPark,
      duration,
      discountCode,
      amount: price,
      totalBeforeDiscount: originalPrice,
      discountAmount: originalPrice - price,
      carParkName: carPark.name,
      carParkImage: carPark.image,
      errorMessage: null,
      validationErrors: {},
      showTawkPopup: true,
      tawkPopupDelay: process.env.TAWK_POPUP_DELAY,
      stylesheets: defaultStylesheets,
    });
  } catch (err) {
    console.error("Booking details error:", err);
    res.redirect("/quote");
  }
});

// POST /booking/personal-details
router.post(
  "/booking/personal-details",
  validatePersonalDetails,
  async (req, res) => {
    const formData = req.body;

    console.log("formData: " + JSON.stringify(formData));
    console.log(
      "req.validationErrors: " + JSON.stringify(req.validationErrors),
    );

    const uuid = req.cookies.uuid;
    if (!uuid) return res.redirect("/quote");

    const quoteDetails = await getQuoteDetailsService(uuid);
    if (!quoteDetails?.carPark) return res.redirect("/quote");

    const {
      arrDate,
      arrTime,
      retDate,
      retTime,
      duration,
      discountCode,
      carParkId,
    } = quoteDetails;
    const carPark = await getCarParkByIdService(carParkId);
    const carParkCode = carPark.carParkCode;
    const priceResult = await getQuoteService(
      arrDate,
      arrTime,
      retDate,
      retTime,
      discountCode,
      carParkCode,
      null,
    );

    const price = priceResult?.quotes?.[0]?.totalAmount;
    const originalPrice = priceResult?.quotes?.[0]?.totalBeforeDiscount;
    if (typeof price !== "number") return res.redirect("/quote");

    if (req.validationErrors || !quoteDetails) {
      console.log("error = re-render page...");
      return res.render("personal-details", {
        ...formatDates(arrDate, retDate),
        ...formatTimes(arrTime, retTime),
        formData,
        carPark,
        duration,
        discountCode,
        amount: price,
        totalBeforeDiscount: originalPrice,
        discountAmount: originalPrice - price,
        carParkName: carPark.name,
        carParkImage: carPark.image,
        errorMessage: null,
        validationErrors: req.validationErrors,
        showTawkPopup: true,
        tawkPopupDelay: process.env.TAWK_POPUP_DELAY,
        stylesheets: defaultStylesheets,
      });
    }

    try {
      console.log("adding booking data...");
      const booking = await addPersonalDetailsService(
        formData,
        quoteDetails,
        uuid,
      );
      if (booking?.bookinguuid) setCookie(res, "buuid", booking.bookinguuid);
      console.log("did the DB update?...");

      res.redirect("/booking/travel-details");
    } catch (err) {
      console.log("failed to insert. Loading page again...");
      console.error("Booking submission error:", err);
      res.render("personal-details", {
        formData,
        errorMessage:
          "There was a problem saving your booking. Please try again.",
        stylesheets: defaultStylesheets,
      });
    }
  },
);

// GET /booking/travel-details
router.get("/booking/travel-details", async (req, res) => {
  const uuid = req.cookies.uuid;

  try {
    const quoteDetails = await getQuoteDetailsService(uuid);
    if (!quoteDetails?.carPark) return res.redirect("/quote");

    console.log("quoteDetails: " + JSON.stringify(quoteDetails));

    const { arrDate, arrTime, retDate, retTime, duration, discountCode } =
      quoteDetails;
    const carPark = quoteDetails.carPark;
    const carParkCode = carPark.carParkCode;
    const priceResult = await getQuoteService(
      arrDate,
      arrTime,
      retDate,
      retTime,
      discountCode,
      carParkCode,
      null,
    );

    const price = priceResult?.quotes?.[0]?.totalAmount;
    const originalPrice = priceResult?.quotes?.[0]?.totalBeforeDiscount;
    if (typeof price !== "number") return res.redirect("/quote");

    res.render("travel-details", {
      ...formatDates(arrDate, retDate),
      ...formatTimes(arrTime, retTime),
      formData: {},
      carPark,
      duration,
      discountCode,
      amount: price,
      totalBeforeDiscount: originalPrice,
      discountAmount: originalPrice - price,
      carParkName: carPark.name,
      carParkImage: carPark.image,
      errorMessage: null,
      validationErrors: {},
      showTawkPopup: true,
      tawkPopupDelay: process.env.TAWK_POPUP_DELAY,
      stylesheets: defaultStylesheets,
    });
  } catch (err) {
    console.error("Travel details error:", err);
    res.redirect("/quote");
  }
});

// POST /booking/travel-details
router.post(
  "/booking/travel-details",
  validateTravelDetails,
  async (req, res) => {
    const formData = req.body;
    const bookinguuid = req.cookies.buuid;

    formData.obFlightNoUnknown =
      formData.obFlightNoUnknown === "on" || isEmpty(formData.obFlightNo);

    formData.ibFlightNoUnknown =
      formData.ibFlightNoUnknown === "on" || isEmpty(formData.ibFlightNo);

    console.log("formData: " + JSON.stringify(formData));
    console.log(
      "req.validationErrors: " + JSON.stringify(req.validationErrors),
    );

    const uuid = req.cookies.uuid;
    if (!uuid) return res.redirect("/quote");

    const quoteDetails = await getQuoteDetailsService(uuid);
    if (!quoteDetails?.carPark) return res.redirect("/quote");

    const {
      arrDate,
      arrTime,
      retDate,
      retTime,
      duration,
      discountCode,
      carParkId,
    } = quoteDetails;
    const carPark = await getCarParkByIdService(carParkId);
    const carParkCode = carPark.carParkCode;
    const priceResult = await getQuoteService(
      arrDate,
      arrTime,
      retDate,
      retTime,
      discountCode,
      carParkCode,
      null,
    );

    const price = priceResult?.quotes?.[0]?.totalAmount;
    const originalPrice = priceResult?.quotes?.[0]?.totalBeforeDiscount;
    if (typeof price !== "number") return res.redirect("/quote");

    if (req.validationErrors || !quoteDetails) {
      return res.render("travel-details", {
        ...formatDates(arrDate, retDate),
        ...formatTimes(arrTime, retTime),
        formData,
        carPark,
        duration,
        discountCode,
        amount: price,
        totalBeforeDiscount: originalPrice,
        discountAmount: originalPrice - price,
        carParkName: carPark.name,
        carParkImage: carPark.image,
        errorMessage: null,
        validationErrors: req.validationErrors,
        showTawkPopup: true,
        tawkPopupDelay: process.env.TAWK_POPUP_DELAY,
        stylesheets: defaultStylesheets,
      });
    }

    try {
      const booking = await addTravelDetailsService(formData, bookinguuid);
      booking && res.redirect("/booking/payment");
    } catch (err) {
      console.error("Travel details submission error:", err);
      res.render("travel-details", {
        formData,
        errorMessage:
          "There was a problem saving your booking. Please try again.",
        stylesheets: defaultStylesheets,
      });
    }
  },
);

// GET /booking/payment
router.get("/booking/payment", async (req, res) => {
  const { uuid, buuid: bookinguuid } = req.cookies;
  if (!uuid || !bookinguuid) return res.redirect("/booking-details");

  try {
    const quoteDetails = await getQuoteDetailsService(uuid);
    const booking = await getBookingDetailsService({ bookinguuid });
    if (!quoteDetails?.carPark || !booking)
      return res.redirect("/booking-details");

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: booking.user.email,
      line_items: [
        {
          price_data: {
            currency: "gbp",
            product_data: { name: `Parking at ${booking.carPark.name}` },
            unit_amount: Math.round(booking.amount * 100),
          },
          quantity: 1,
        },
      ],
      metadata: { booking_id: bookinguuid },
      payment_intent_data: { description: "Airport parking booking" },
      success_url: `${process.env.BASE_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.BASE_URL}/payment-cancelled?bookingId=${bookinguuid}`,
    });

    res.render("payment", {
      ...formatDates(booking.arrDate, booking.retDate),
      ...formatTimes(booking.arrTime, booking.retTime),
      carPark: booking.carPark,
      duration: booking.duration,
      discountCode: booking.discountCode,
      amount: booking.amount,
      totalBeforeDiscount: booking.originalAmount,
      discountAmount: booking.originalAmount - booking.amount,
      carParkName: booking.carPark.name,
      carParkImage: booking.carPark.image,
      sessionId: session.id,
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
      showTawkPopup: true,
      tawkPopupDelay: process.env.TAWK_POPUP_DELAY,
      stylesheets: defaultStylesheets,
    });
  } catch (err) {
    console.error("Payment error:", err);
    res.status(500).send("Unable to create Stripe session");
  }
});

// GET /payment-cancelled
router.get("/payment-cancelled", (req, res) => {
  const bookinguuid = req.cookies.buuid;
  res.redirect(bookinguuid ? "/booking/payment" : "/quote");
});

// GET /payment-success
router.get("/payment-success", async (req, res) => {
  const sessionId = req.query.session_id;
  if (!sessionId) return res.redirect("/quote");

  try {
    const booking = await ensureBookingFinalised(sessionId);
    if (!booking) throw new Error("Booking not found after finalisation.");

    const bookingId = booking.bookinguuid.slice(0, 4) + booking.id;

    let passwordToken = null;
    const userHasPassword = Boolean(booking.user?.password);

    if (!userHasPassword) {
      const { token } = await createAccountTokenService(
        booking.user.id,
        "create-account",
      );
      passwordToken = token;
    }

    res.render("payment-success", {
      bookingId,
      booking,
      userHasPassword,
      passwordToken,
      session: {
        id: sessionId,
        customer_email: booking.user?.email || "unknown",
      },
      ...formatDates(booking.arrDate, booking.retDate),
      ...formatTimes(booking.arrTime, booking.retTime),
      discountCode: booking.discountCode,
      amount: booking.amount,
      totalBeforeDiscount: booking.originalAmount,
      discountAmount: booking.originalAmount - booking.amount,
      currentUrl: req.originalUrl,
      stylesheets: defaultStylesheets,
    });
  } catch (err) {
    console.error("Payment success error:", err);
    res
      .status(500)
      .send("We couldn't confirm your booking. Please contact support.");
  }
});

// GET /create-account
router.get("/create-account", async (req, res) => {
  const { token } = req.query;
  if (!token) return res.status(400).send("Missing token.");

  const tokenRecord = await getValidTokenWithUserService(
    token,
    "create-account",
  );

  if (!tokenRecord) {
    return res.status(400).send("This token is invalid or has expired.");
  }

  console.log("tokenRecord: " + JSON.stringify(tokenRecord));

  res.render("create-account", {
    token,
    email: tokenRecord.user.email,
    stylesheets: defaultStylesheets,
  });
});

// POST /create-account
router.post("/create-account", async (req, res) => {
  const { token, password } = req.body;
  if (!token || !password) {
    return res.status(400).send("Missing token or password");
  }

  try {
    const tokenRecord = await getValidTokenWithUserService(
      token,
      "create-account",
    );
    if (!tokenRecord) {
      return res.status(400).send("This token is invalid or has expired.");
    }

    console.log(">>> tokenRecord: " + JSON.stringify(tokenRecord));

    const hash = await bcrypt.hash(password, 10);
    await updateUserPasswordAndConsumeTokenService(
      tokenRecord.userId,
      hash,
      token,
    );

    req.session.userId = tokenRecord.userId;

    req.session.save((err) => {
      if (err) {
        console.error("Session save error:", err);
        return res.status(500).send("Session error. Please try again.");
      }

      console.log("Session saved successfully:", req.session);
      res.redirect("/dashboard");
    });
  } catch (err) {
    console.error("Error setting password:", err);
    res.status(500).send("An error occurred. Please try again later.");
  }
});

// GET /login
router.get("/login", (req, res) => {
  if (req.session.userId) return res.redirect("/dashboard");

  res.render("login", {
    formData: {},
    errorMessage: null,
    stylesheets: defaultStylesheets,
  });
});

// POST /login
router.post("/login", async (req, res) => {
  const { email = "", password = "" } = req.body;

  try {
    const user = await getUserByEmailService(email.trim().toLowerCase());
    const valid = user && (await bcrypt.compare(password, user.password));

    if (!valid) {
      return res.render("login", {
        formData: { email },
        errorMessage: "Incorrect email or password",
        stylesheets: defaultStylesheets,
      });
    }

    // Success ➜ establish session
    req.session.userId = user.id;

    req.session.save((err) => {
      if (err) {
        console.error("Session save error on login:", err);
        return res.status(500).render("login", {
          formData: { email },
          errorMessage: "Session error. Please try again.",
          stylesheets: defaultStylesheets,
        });
      }

      console.log("Session saved on login:", req.session);
      res.redirect("/dashboard");
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).render("login", {
      formData: { email },
      errorMessage: "Server error",
      stylesheets: defaultStylesheets,
    });
  }
});

// GET /logout
router.get("/logout", (req, res) => {
  req.session.destroy(() => res.redirect("/login"));
});

// ------------------------------------------------------------
// Login protected routes

// GET /dashboard
router.get("/dashboard", requireLogin, async (req, res) => {
  const user = await getUserWithBookingsService(req.session.userId);
  const now = new Date();

  const futureBookings = [];
  const pastBookings = [];

  let needsAttentionCount = 0;

  user.bookings.forEach((booking) => {
    const arrDateRaw =
      typeof booking.arrDate === "string"
        ? parseISO(booking.arrDate)
        : new Date(booking.arrDate);

    const retDateRaw =
      typeof booking.retDate === "string"
        ? parseISO(booking.retDate)
        : new Date(booking.retDate);

    const hasMissingFlightInfo =
      booking.obFlightNoUnknown || booking.ibFlightNoUnknown;

    const formatted = {
      ...booking.get({ plain: true }),
      ...formatDates(arrDateRaw, retDateRaw),
      ...formatTimes(booking.arrTime, booking.retTime),
      hasMissingFlightInfo,
    };

    if (isAfter(arrDateRaw, now)) {
      if (hasMissingFlightInfo) needsAttentionCount++;
      futureBookings.push(formatted);
    } else {
      pastBookings.push(formatted);
    }
  });

  res.render("dashboard", {
    layout: "layout-dashboard",
    user,
    futureBookings,
    pastBookings,
    needsAttentionCount,
    currentPath: req.path,
    stylesheets: defaultStylesheets,
  });
});

// GET /dashboard/edit-booking/:bookinguuid
router.get(
  "/dashboard/booking/:bookinguuid",
  requireLogin,
  async (req, res) => {
    const { bookinguuid } = req.params;

    try {
      const bookingInstance = await getBookingDetailsService({ bookinguuid });

      if (!bookingInstance || bookingInstance.user.id !== req.session.userId) {
        return res.status(404).render("404", { message: "Booking not found." });
      }

      const booking = {
        ...bookingInstance.get({ plain: true }),
        ...formatDates(bookingInstance.arrDate, bookingInstance.retDate),
        ...formatTimes(bookingInstance.arrTime, bookingInstance.retTime),
      };

      console.log("booking: " + JSON.stringify(booking));

      res.render("dashboard-booking", {
        layout: "layout-dashboard",
        booking,
        bookinguuid,
        user: req.session.user,
        validationErrors: {},
        success: req.query.success === "1",
        currentPath: req.path,
        stylesheets: defaultStylesheets,
      });
    } catch (error) {
      console.error("Error loading booking details page:", error);
      res.status(500).render("500", { message: "Something went wrong." });
    }
  },
);

// POST /dashboard/booking/
router.post(
  "/dashboard/booking/:bookinguuid",
  validateTravelDetails,
  async (req, res) => {
    const { userId } = req.session;
    const { bookinguuid } = req.params;

    if (req.validationErrors) {
      try {
        const bookingInstance = await getBookingDetailsService({ bookinguuid });

        if (!bookingInstance || bookingInstance.user.id !== userId) {
          return res
            .status(404)
            .render("404", { message: "Booking not found." });
        }

        const booking = {
          ...bookingInstance.get({ plain: true }),
          ...formatDates(bookingInstance.arrDate, bookingInstance.retDate),
          ...formatTimes(bookingInstance.arrTime, bookingInstance.retTime),
        };

        return res.render("dashboard-booking", {
          layout: "layout-dashboard",
          booking,
          user: req.session.user,
          validationErrors: req.validationErrors,
          currentPath: req.path,
          stylesheets: defaultStylesheets,
        });
      } catch (err) {
        console.error("Error reloading booking for validation error:", err);
        return res
          .status(500)
          .render("500", { message: "Something went wrong." });
      }
    }

    try {
      await updateBookingByUuidService(bookinguuid, req.body);
      return res.redirect(`/dashboard/booking/${bookinguuid}?success=1`);
    } catch (err) {
      console.error("Error updating booking:", err);
      return res.status(500).render("500", {
        message: "Something went wrong while updating your booking details.",
      });
    }
  },
);

// GET /dashboard/account/:userid
router.get("/dashboard/account", requireLogin, async (req, res) => {
  try {
    const userInstance = await getUserWithBookingsService(req.session.userId);
    const user = userInstance.get({ plain: true });

    res.render("dashboard-account", {
      layout: "layout-dashboard",
      user,
      validationErrors: {},
      success: req.query.success === "1",
      currentPath: req.path,
      stylesheets: defaultStylesheets,
    });
  } catch (err) {
    console.error("Account page error:", err);
    return res.status(500).render("500", { message: "Something went wrong." });
  }
});

// POST /dashboard/account/
router.post("/dashboard/account", validatePersonalDetails, async (req, res) => {
  const { userId } = req.session;

  if (req.validationErrors) {
    const userInstance = await getUserWithBookingsService(userId);
    const user = userInstance.get({ plain: true });

    return res.render("dashboard-account", {
      layout: "layout-dashboard",
      user,
      validationErrors: req.validationErrors,
      currentPath: req.path,
      stylesheets: defaultStylesheets,
    });
  }

  try {
    const updatedUser = await updateUserByIdService(userId, req.body);
    req.session.user = {
      ...req.session.user,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      email: updatedUser.email,
    };

    return res.redirect("/dashboard/account?success=1");
  } catch (err) {
    console.error("Error updating user:", err);

    return res.status(500).render("500", {
      message: "Something went wrong while updating your details.",
    });
  }
});

export default router;
