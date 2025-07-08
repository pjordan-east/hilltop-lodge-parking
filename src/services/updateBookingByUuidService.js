import db from "../models/index.js";
import { isEmpty } from "../utils/dataUtils.js";

export const updateBookingByUuidService = async (
  bookinguuid,
  updatedFields,
) => {
  const booking = await db.Booking.findOne({ where: { bookinguuid } });

  if (!booking) {
    throw new Error("Booking not found");
  }

  updatedFields.obFlightNoUnknown =
    updatedFields.obFlightNoUnknown === "on" ||
    isEmpty(updatedFields.obFlightNo);

  updatedFields.ibFlightNoUnknown =
    updatedFields.ibFlightNoUnknown === "on" ||
    isEmpty(updatedFields.ibFlightNo);

  await booking.update(updatedFields);

  return booking;
};
