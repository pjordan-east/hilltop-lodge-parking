import { getQuoteService } from "../services/getQuoteService.js";

// Standardized response function
const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({ status, message, data });
};

export const getQuote = async (req, res, next) => {
  const { arrDate, arrTime, retDate, retTime, discountCode } = req.body;
  try {
    const quoteResult = await getQuoteService(
      arrDate,
      arrTime,
      retDate,
      retTime,
      discountCode
    );
    if (!quoteResult) return handleResponse(res, 404, "Car Parks not found");
    handleResponse(res, 200, "Car Parks fetched successfully", quoteResult);
  } catch (error) {
    next(error);
  }
};
