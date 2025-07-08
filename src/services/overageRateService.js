import db from "../models/index.js";
const { OverageRate } = db;

export const getOverageRateByIdService = async (id) => {
  const overageRate = await OverageRate.findAll({ where: { id: id } });
  return overageRate;
};

export const getOverageRateByCarParkCodeService = async (carParkCode) => {
  const overageRate = await OverageRate.findAll({
    where: { carParkCode: carParkCode },
  });
  return overageRate;
};

export const createOverageRateService = async (
  carParkCode,
  rateBand,
  dailyOverageRate,
  maxGranularDuration
) => {
  const newOverageRate = await OverageRate.create({
    carParkCode,
    rateBand,
    dailyOverageRate,
    maxGranularDuration,
  });
  return newOverageRate;
};

export const updateOverageRateService = async (
  carParkCode,
  rateBand,
  dailyOverageRate,
  maxGranularDuration,
  id
) => {
  const [updatedRowsCount, [updatedOverageRate]] = await OverageRate.update(
    {
      carParkCode,
      rateBand,
      dailyOverageRate,
      maxGranularDuration,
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
  return updatedOverageRate;
};

export const deleteOverageRateService = async (id) => {
  const overageRate = await OverageRate.findByPk(id);
  if (!overageRate) {
    return null;
  }
  await overageRate.destroy();
  return overageRate;
};
