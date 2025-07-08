import {
  getPricesByCarParkCodeService,
  getPricesByCarParkCodeAndRateBandService,
  getPriceByIdService,
  createPriceByCarParkCodeService,
  updatePriceService,
  deletePriceService,
} from "../services/priceService.js";

// Standardized response function
const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({ status, message, data });
};

export const getPricesByCarParkCode = async (req, res, next) => {
  try {
    const prices = await getPricesByCarParkCodeService(req.params.carParkCode);
    if (!prices) return handleResponse(res, 404, "Prices not found");
    handleResponse(res, 200, "Prices fetched successfully", prices);
  } catch (error) {
    next(error);
  }
};

export const getPricesByCarParkCodeAndRateBand = async (req, res, next) => {
  try {
    const prices = await getPricesByCarParkCodeAndRateBandService(
      req.params.carParkCode,
      req.params.rateBand
    );
    if (!prices) return handleResponse(res, 404, "Prices not found");
    handleResponse(res, 200, "Prices fetched successfully", prices);
  } catch (error) {
    next(error);
  }
};

export const getPriceById = async (req, res, next) => {
  try {
    const price = await getPriceByIdService(req.params.id);
    if (!price) return handleResponse(res, 404, "Price not found");
    handleResponse(res, 200, "Price fetched successfully", price);
  } catch (error) {
    next(error);
  }
};

export const createPriceByCarParkCode = async (req, res, next) => {
  const { carParkId, carParkCode, rateBand, duration, amount, active } =
    req.body;
  try {
    const newPrice = await createPriceByCarParkCodeService(
      carParkId,
      carParkCode,
      rateBand,
      duration,
      amount,
      active
    );
    handleResponse(res, 201, "Price created successfully", newPrice);
  } catch (error) {
    next(error);
  }
};

export const updatePrice = async (req, res, next) => {
  const { carParkId, carParkCode, rateBand, duration, amount, active } =
    req.body;
  try {
    const updatedPrice = await updatePriceService(
      carParkId,
      carParkCode,
      rateBand,
      duration,
      amount,
      active,
      req.params.id
    );
    if (!updatedPrice) return handleResponse(res, 404, "Price not found");
    handleResponse(res, 200, "Price updated successfully", updatedPrice);
  } catch (error) {
    next(error);
  }
};

export const deletePrice = async (req, res, next) => {
  try {
    const deletedPrice = await deletePriceService(req.params.id);
    if (!deletedPrice) return handleResponse(res, 404, "Price not found");
    handleResponse(res, 200, "Price deleted successfully", deletedPrice);
  } catch (error) {
    next(error);
  }
};
