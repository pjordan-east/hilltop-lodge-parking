import db from "../models/index.js";
const { Price } = db;

export const getPricesByCarParkCodeService = async (carParkCode) => {
  const prices = await Price.findAll({
    where: { carParkCode },
  });
  return prices;
};

export const getPricesByCarParkCodeAndRateBandService = async (
  carParkCode,
  rateBand
) => {
  const prices = await Price.findAll({
    where: { carParkCode, rateBand },
  });
  return prices;
};

export const getPriceByIdService = async (id) => {
  const price = await Price.findByPk(id);
  return price;
};

export const createPriceByCarParkCodeService = async (
  carParkId,
  carParkCode,
  rateBand,
  duration,
  amount,
  active
) => {
  const newPrice = await Price.create({
    carParkId,
    carParkCode,
    rateBand,
    duration,
    amount,
    active,
  });
  return newPrice;
};

export const updatePriceService = async (
  carParkId,
  carParkCode,
  rateBand,
  duration,
  amount,
  active,
  id
) => {
  const [updatedRowsCount, [updatedPrice]] = await Price.update(
    {
      carParkId,
      carParkCode,
      rateBand,
      duration,
      amount,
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
  return updatedPrice;
};

export const deletePriceService = async (id) => {
  const price = await Price.findByPk(id);
  if (!price) {
    return null;
  }
  await price.destroy();
  return price;
};
