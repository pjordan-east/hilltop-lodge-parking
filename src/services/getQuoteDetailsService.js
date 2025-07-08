import db from "../models/index.js";

const { Quote, CarPark } = db;

export const getQuoteDetailsService = async (uuid) => {
  const quoteDetails = await Quote.findOne({
    where: {
      uuid,
    },
    include: [
      {
        model: CarPark,
        as: "carPark",
      },
    ],
  });

  if (!quoteDetails) {
    return null;
  }

  return quoteDetails;
};
