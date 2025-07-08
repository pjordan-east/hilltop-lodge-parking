import db from "../models/index.js";
const { DiscountCode } = db;

export const getAllDiscountCodesService = async () => {
  const discountCodes = await DiscountCode.findAll({ order: [["id", "DESC"]] });
  return discountCodes;
};

export const getDiscountCodeByIdService = async (id) => {
  const discountCode = await DiscountCode.findByPk(id);
  return discountCode;
};

export const createDiscountCodeService = async (
  code,
  description,
  discountType,
  discountValue,
  validFrom,
  validTo,
  usageLimit,
  timesUsed,
  active
) => {
  const newDiscountCode = await DiscountCode.create({
    code,
    description,
    discountType,
    discountValue,
    validFrom,
    validTo,
    usageLimit,
    timesUsed,
    active,
  });
  return newDiscountCode;
};

export const updateDiscountCodeService = async (
  code,
  description,
  discountType,
  discountValue,
  validFrom,
  validTo,
  usageLimit,
  timesUsed,
  active,
  id
) => {
  const [updatedRowsCount, [updatedDiscountCode]] = await DiscountCode.update(
    {
      code,
      description,
      discountType,
      discountValue,
      validFrom,
      validTo,
      usageLimit,
      timesUsed,
      active,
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
  return updatedDiscountCode;
};

export const deleteDiscountCodeService = async (id) => {
  const discountCode = await DiscountCode.findByPk(id);
  if (!discountCode) {
    return null;
  }
  await discountCode.destroy();
  return discountCode;
};
