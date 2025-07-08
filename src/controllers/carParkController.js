import {
  getAllCarParksService,
  getCarParkByIdService,
  getCarParkByCarParkCodeService,
  createCarParkService,
  updateCarParkService,
  deleteCarParkService,
} from "../services/carParkService.js";

// Standardized response function
const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({ status, message, data });
};

export const getAllCarParks = async (req, res, next) => {
  try {
    const carParks = await getAllCarParksService();
    if (!carParks) return handleResponse(res, 404, "Car Parks not found");
    handleResponse(res, 200, "Car Parks fetched successfully", carParks);
  } catch (error) {
    next(error);
  }
};

export const getCarParkById = async (req, res, next) => {
  try {
    const carPark = await getCarParkByIdService(req.params.id);
    if (!carPark) return handleResponse(res, 404, "Car Park not found");
    handleResponse(res, 200, "Car Park fetched successfully", carPark);
  } catch (error) {
    next(error);
  }
};

export const getCarParkByCarParkCode = async (req, res, next) => {
  try {
    const carPark = await getCarParkByCarParkCodeService(
      req.params.carParkCode
    );
    if (!carPark) return handleResponse(res, 404, "Car Park not found");
    handleResponse(res, 200, "Car Park fetched successfully", carPark);
  } catch (error) {
    next(error);
  }
};

export const createCarPark = async (req, res, next) => {
  const {
    carParkCode,
    supplierId,
    supplierCode,
    name,
    image,
    feature1,
    feature2,
    feature3,
    feature4,
    feature5,
    feature6,
    feature7,
    feature8,
  } = req.body;
  try {
    const newUser = await createCarParkService(
      carParkCode,
      supplierId,
      supplierCode,
      name,
      image,
      feature1,
      feature2,
      feature3,
      feature4,
      feature5,
      feature6,
      feature7,
      feature8
    );
    handleResponse(res, 201, "Car Park created successfully", newUser);
  } catch (error) {
    next(error);
  }
};

export const updateCarPark = async (req, res, next) => {
  const {
    carParkCode,
    supplierId,
    supplierCode,
    name,
    image,
    feature1,
    feature2,
    feature3,
    feature4,
    feature5,
    feature6,
    feature7,
    feature8,
  } = req.body;
  try {
    const updatedCarPark = await updateCarParkService(
      carParkCode,
      supplierId,
      supplierCode,
      name,
      image,
      feature1,
      feature2,
      feature3,
      feature4,
      feature5,
      feature6,
      feature7,
      feature8,
      req.params.id
    );
    if (!updatedCarPark) return handleResponse(res, 404, "Car Park not found");
    handleResponse(res, 200, "Car Park updated successfully", updatedCarPark);
  } catch (error) {
    next(error);
  }
};

export const deleteCarPark = async (req, res, next) => {
  try {
    const deletedCarPark = await deleteCarParkService(req.params.id);
    if (!deletedCarPark) return handleResponse(res, 404, "Car Park not found");
    handleResponse(res, 200, "Car Park deleted successfully", deletedCarPark);
  } catch (error) {
    next(error);
  }
};
