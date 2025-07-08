import db from "../models/index.js";

export const getUserWithBookingsService = async (userId) => {
  return db.User.findByPk(userId, {
    include: [
      {
        model: db.Booking,
        as: "bookings",
        where: {
          paid: true,
        },
        required: false,
        include: [
          { model: db.CarPark, as: "carPark" },
          { model: db.DiscountCode, as: "discount" },
        ],
      },
    ],
    order: [[{ model: db.Booking, as: "bookings" }, "arrDate", "DESC"]],
  });
};
