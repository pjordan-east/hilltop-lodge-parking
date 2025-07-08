import {
  getAllSuppliersService,
  getSupplierByIdService,
  getSupplierByEmailService,
  createSupplierService,
  updateSupplierService,
  deleteSupplierService,
} from "../services/supplierService.js";

// Standardized response function
const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({ status, message, data });
};

export const getAllSuppliers = async (req, res, next) => {
  try {
    const suppliers = await getAllSuppliersService();
    if (!suppliers) return handleResponse(res, 404, "Suppliers not found");
    handleResponse(res, 200, "Suppliers fetched successfully", suppliers);
  } catch (error) {
    next(error);
  }
};

export const getSupplierById = async (req, res, next) => {
  try {
    const supplier = await getSupplierByIdService(req.params.id);
    if (!supplier) return handleResponse(res, 404, "Supplier not found");
    handleResponse(res, 200, "Supplier fetched successfully", supplier);
  } catch (error) {
    next(error);
  }
};

export const getSupplierByEmail = async (req, res, next) => {
  try {
    const supplier = await getSupplierByEmailService(req.params.email);
    if (!supplier) return handleResponse(res, 404, "Supplier not found");
    handleResponse(res, 200, "Supplier fetched successfully", supplier);
  } catch (error) {
    next(error);
  }
};

export const createSupplier = async (req, res, next) => {
  const {
    supplierCode,
    name,
    contactName,
    email,
    telephone,
    addrLine1,
    addrLine2,
    townCity,
    region,
    postcode,
  } = req.body;
  try {
    const newSupplier = await createSupplierService(
      supplierCode,
      name,
      contactName,
      email,
      telephone,
      addrLine1,
      addrLine2,
      townCity,
      region,
      postcode
    );
    handleResponse(res, 201, "Supplier created successfully", newSupplier);
  } catch (error) {
    next(error);
  }
};

export const updateSupplier = async (req, res, next) => {
  const {
    supplierCode,
    name,
    contactName,
    email,
    telephone,
    addrLine1,
    addrLine2,
    townCity,
    region,
    postcode,
  } = req.body;
  try {
    const updatedSupplier = await updateSupplierService(
      supplierCode,
      name,
      contactName,
      email,
      telephone,
      addrLine1,
      addrLine2,
      townCity,
      region,
      postcode,
      req.params.id
    );
    if (!updatedSupplier) return handleResponse(res, 404, "Supplier not found");
    handleResponse(res, 200, "Supplier updated successfully", updatedSupplier);
  } catch (error) {
    next(error);
  }
};

export const deleteSupplier = async (req, res, next) => {
  try {
    const deletedSupplier = await deleteSupplierService(req.params.id);
    if (!deletedSupplier) return handleResponse(res, 404, "Supplier not found");
    handleResponse(res, 200, "Supplier deleted successfully", deletedSupplier);
  } catch (error) {
    next(error);
  }
};
