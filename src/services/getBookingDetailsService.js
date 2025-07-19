import db from "../models/index.js";
const { CarPark, Booking, User, DiscountCode } = db;

export const getBookingDetailsService = async ({
  bookinguuid,
  stripeTransactionId,
}) => {
  try {
    const whereClause = bookinguuid
      ? { bookinguuid }
      : stripeTransactionId
        ? { stripeTransactionId }
        : null;

    if (!whereClause) {
      throw new Error(
        "Either bookinguuid or stripeTransactionId must be provided.",
      );
    }

    const booking = await Booking.findOne({
      where: whereClause,
      include: [
        {
          model: CarPark,
          attributes: [
            "name",
            "image",
            "feature1",
            "feature2",
            "feature3",
            "feature4",
            "feature5",
            "feature6",
            "feature7",
            "feature8",
            "carParkCode",
          ],
          as: "carPark",
        },
        {
          model: User,
          attributes: ["id", "email", "firstName", "lastName", "telephone"],
          as: "user",
        },
        {
          model: DiscountCode,
          as: "discount",
          attributes: ["code", "discountType", "discountValue"],
        },
      ],
    });

    return booking || null;
  } catch (error) {
    console.error("Error fetching booking details:", error);
    throw error;
  }
};
