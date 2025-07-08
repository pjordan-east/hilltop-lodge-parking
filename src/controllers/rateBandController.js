import {
  getRateBandsByCarParkCodeService,
  getRateBandByIdService,
  createRateBandByCarParkCodeService,
  updateRateBandService,
  deleteRateBandService,
} from "../services/rateBandService.js";

// Standardized response function
const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({ status, message, data });
};

export const getRateBandsByCarParkCode = async (req, res, next) => {
  try {
    const rateBands = await getRateBandsByCarParkCodeService(
      req.params.carParkCode
    );
    if (!rateBands) return handleResponse(res, 404, "Rate Bands not found");
    handleResponse(res, 200, "Rate Bands fetched successfully", rateBands);
  } catch (error) {
    next(error);
  }
};

export const getRateBandById = async (req, res, next) => {
  try {
    const rateBand = await getRateBandByIdService(req.params.id);
    if (!rateBand) return handleResponse(res, 404, "Rate Band not found");
    handleResponse(res, 200, "Rate Band fetched successfully", rateBand);
  } catch (error) {
    next(error);
  }
};

export const createRateBandByCarParkCode = async (req, res, next) => {
  const { carParkId, carParkCode, startDate, endDate, rateBand } = req.body;
  try {
    const newRateBand = await createRateBandByCarParkCodeService(
      carParkId,
      carParkCode,
      startDate,
      endDate,
      rateBand
    );
    handleResponse(res, 201, "Rate Band created successfully", newRateBand);
  } catch (error) {
    next(error);
  }
};

export const updateRateBand = async (req, res, next) => {
  const { carParkId, carParkCode, startDate, endDate, rateBand } = req.body;
  try {
    const updatedRateBand = await updateRateBandService(
      carParkId,
      carParkCode,
      startDate,
      endDate,
      rateBand,
      req.params.id
    );
    if (!updatedRateBand)
      return handleResponse(res, 404, "Rate Band not found");
    handleResponse(res, 200, "Rate Band updated successfully", updatedRateBand);
  } catch (error) {
    next(error);
  }
};

export const deleteRateBand = async (req, res, next) => {
  try {
    const deletedRateBand = await deleteRateBandService(req.params.id);
    if (!deletedRateBand)
      return handleResponse(res, 404, "Rate Band not found");
    handleResponse(res, 200, "Rate Band deleted successfully", deletedRateBand);
  } catch (error) {
    next(error);
  }
};
