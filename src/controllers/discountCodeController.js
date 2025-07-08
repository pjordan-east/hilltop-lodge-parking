import {
  getAllDiscountCodesService,
  getDiscountCodeByIdService,
  createDiscountCodeService,
  updateDiscountCodeService,
  deleteDiscountCodeService,
} from "../services/discountCodeService.js";

// Standardized response function
const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({ status, message, data });
};

export const getAllDiscountCodes = async (req, res, next) => {
  try {
    const discountCodes = await getAllDiscountCodesService();
    if (!discountCodes)
      return handleResponse(res, 404, "Discount codes not found");
    handleResponse(
      res,
      200,
      "Discount codes fetched successfully",
      discountCodes
    );
  } catch (error) {
    next(error);
  }
};

export const getDiscountCodeById = async (req, res, next) => {
  try {
    const discountCode = await getDiscountCodeByIdService(req.params.id);
    if (!discountCode)
      return handleResponse(res, 404, "Discount code not found");
    handleResponse(
      res,
      200,
      "Discount code fetched successfully",
      discountCode
    );
  } catch (error) {
    next(error);
  }
};

export const createDiscountCode = async (req, res, next) => {
  const {
    code,
    description,
    discountType,
    discountValue,
    validFrom,
    validTo,
    usageLimit,
    timesUsed,
    active,
  } = req.body;
  try {
    const newDiscountCode = await createDiscountCodeService(
      code,
      description,
      discountType,
      discountValue,
      validFrom,
      validTo,
      usageLimit,
      timesUsed,
      active
    );
    handleResponse(
      res,
      201,
      "Discount code created successfully",
      newDiscountCode
    );
  } catch (error) {
    next(error);
  }
};

export const updateDiscountCode = async (req, res, next) => {
  const {
    code,
    description,
    discountType,
    discountValue,
    validFrom,
    validTo,
    usageLimit,
    timesUsed,
    active,
  } = req.body;
  try {
    const updatedDiscountCode = await updateDiscountCodeService(
      code,
      description,
      discountType,
      discountValue,
      validFrom,
      validTo,
      usageLimit,
      timesUsed,
      active,
      req.params.id
    );
    if (!updatedDiscountCode)
      return handleResponse(res, 404, "Discount code not found");
    handleResponse(
      res,
      200,
      "Discount code updated successfully",
      updatedDiscountCode
    );
  } catch (error) {
    next(error);
  }
};

export const deleteDiscountCode = async (req, res, next) => {
  try {
    const deletedDiscountCode = await deleteDiscountCodeService(req.params.id);
    if (!deletedDiscountCode)
      return handleResponse(res, 404, "Discount code not found");
    handleResponse(
      res,
      200,
      "Discount code deleted successfully",
      deletedDiscountCode
    );
  } catch (error) {
    next(error);
  }
};
