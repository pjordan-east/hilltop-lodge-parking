import {
  getOverageRateByIdService,
  getOverageRateByCarParkCodeService,
  createOverageRateService,
  updateOverageRateService,
  deleteOverageRateService,
} from "../services/overageRateService.js";

// Standardized response function
const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({ status, message, data });
};

export const getOverageRateById = async (req, res, next) => {
  try {
    const overageRate = await getOverageRateByIdService(req.params.id);
    if (!overageRate) return handleResponse(res, 404, "Overage Rate not found");
    handleResponse(res, 200, "Overage Rate fetched successfully", overageRate);
  } catch (error) {
    next(error);
  }
};

export const getOverageRateByCarParkCode = async (req, res, next) => {
  try {
    const overageRate = await getOverageRateByCarParkCodeService(
      req.params.carParkCode
    );
    if (!overageRate) return handleResponse(res, 404, "Overage Rate not found");
    handleResponse(res, 200, "Overage Rate fetched successfully", overageRate);
  } catch (error) {
    next(error);
  }
};

export const createOverageRate = async (req, res, next) => {
  const { carParkCode, rateBand, dailyOverageRate, maxGranularDuration } =
    req.body;
  try {
    const newOverageRate = await createOverageRateService(
      carParkCode,
      rateBand,
      dailyOverageRate,
      maxGranularDuration
    );
    handleResponse(
      res,
      201,
      "Overage Rate created successfully",
      newOverageRate
    );
  } catch (error) {
    next(error);
  }
};

export const updateOverageRate = async (req, res, next) => {
  const { carParkCode, rateBand, dailyOverageRate, maxGranularDuration } =
    req.body;
  try {
    const updatedOverageRate = await updateOverageRateService(
      carParkCode,
      rateBand,
      dailyOverageRate,
      maxGranularDuration,
      req.params.id
    );
    if (!updatedOverageRate)
      return handleResponse(res, 404, "Overage Rate not found");
    handleResponse(
      res,
      200,
      "Overage Rate updated successfully",
      updatedOverageRate
    );
  } catch (error) {
    next(error);
  }
};

export const deleteOverageRate = async (req, res, next) => {
  try {
    const deletedOverageRate = await deleteOverageRateService(req.params.id);
    if (!deletedOverageRate)
      return handleResponse(res, 404, "Overage Rate not found");
    handleResponse(
      res,
      200,
      "Overage Rate deleted successfully",
      deletedOverageRate
    );
  } catch (error) {
    next(error);
  }
};
