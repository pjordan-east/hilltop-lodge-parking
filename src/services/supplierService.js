import db from "../models/index.js";
const { Supplier } = db;

export const getAllSuppliersService = async () => {
  const suppliers = await Supplier.findAll({ order: [["id", "DESC"]] });
  return suppliers;
};

export const getSupplierByIdService = async (id) => {
  const supplier = await Supplier.findByPk(id);
  return supplier;
};

export const getSupplierByEmailService = async (email) => {
  const supplier = await Supplier.findOne({ where: { email } });
  return supplier;
};

export const createSupplierService = async (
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
) => {
  const newSupplier = await Supplier.create({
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
  });
  return newSupplier;
};

export const updateSupplierService = async (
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
  id
) => {
  const [updatedRowsCount, [updatedSupplier]] = await Supplier.update(
    {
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
    },
    {
      where: { id },
      returning: true,
      individualHooks: true,
    }
  );
  if (updatedRowsCount === 0) {
    return null;
  }
  return updatedSupplier;
};

export const deleteSupplierService = async (id) => {
  const supplier = await Supplier.findByPk(id);
  if (!supplier) {
    return null;
  }
  await supplier.destroy();
  return supplier;
};
