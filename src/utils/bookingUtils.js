import Stripe from "stripe";
import db from "../models/index.js";
import { formatDates } from "../utils/formatDates.js";
import { formatTimes } from "../utils/formatTimes.js";

import {
  getBookingDetailsService,
  incrementDiscountUsage,
  sendConfirmationEmail,
} from "../services/index.js";

const { Booking } = db;
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const ensureBookingFinalised = async (sessionId) => {
  let booking = await getBookingDetailsService({
    stripeTransactionId: sessionId,
  });

  if (booking) return booking;

  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const bookinguuid = session.metadata.booking_id;
  const customerEmail = session.customer_email;
  const stripeTransactionId = session.id.slice(0, 99);

  await Booking.update(
    { status: "confirmed", paid: true, stripeTransactionId },
    { where: { bookinguuid } },
  );

  booking = await getBookingDetailsService({ bookinguuid });

  if (booking && booking.discountCode) {
    await incrementDiscountUsage(booking.discountCode);
  }

  await sendConfirmationEmail({
    to: customerEmail,
    bookingId: bookinguuid.slice(0, 4) + booking.id,
    session,
    booking,
    ...formatDates(booking.arrDate, booking.retDate),
    ...formatTimes(booking.arrTime, booking.retTime),
    discountCode: booking.discountCode,
    amount: booking.amount,
    totalBeforeDiscount: booking.originalAmount,
    discountAmount: booking.originalAmount - booking.amount,
  });

  return booking;
};
