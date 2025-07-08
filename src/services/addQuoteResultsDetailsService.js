import db from "../models/index.js";
const { Quote } = db;

export const addQuoteResultsDetailsService = async (
  uuid,
  carParkId,
  carParkCode,
  amount,
  originalAmount
) => {
  const existingQuote = await Quote.findOne({ where: { uuid } });

  if (existingQuote) {
    await existingQuote.update({
      carParkId,
      carParkCode,
      amount,
      originalAmount,
    });
  }
};
