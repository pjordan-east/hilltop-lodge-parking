import db from "../models/index.js";
const { Booking } = db;

export const addTravelDetailsService = async (formData, bookinguuid) => {
  const {
    vRegistration,
    vManufacturer,
    vModel,
    vColor,
    obTerminal,
    obFlightNo,
    obFlightNoUnknown,
    ibTerminal,
    ibFlightNo,
    ibFlightNoUnknown,
  } = formData;

  console.log("formData: ", JSON.stringify(formData));

  // Step 3: Check for existing booking from previous step
  const whereClause = {
    bookinguuid: bookinguuid,
  };

  console.log("========== whereClause: ", JSON.stringify(whereClause));

  const existingBooking = await Booking.findOne({ where: whereClause });

  if (!existingBooking) {
    throw new Error(`Booking with UUID ${bookinguuid} not found`);
  }

  console.log("existing booking found... updating DB with payload");

  const updatePayload = {
    vRegistration,
    vManufacturer,
    vModel,
    vColor,
    obTerminal,
    obFlightNo,
    obFlightNoUnknown,
    ibTerminal,
    ibFlightNo,
    ibFlightNoUnknown,
  };

  console.log("updatePayload: ", JSON.stringify(updatePayload));

  await existingBooking.update(updatePayload);
  return existingBooking;
};
