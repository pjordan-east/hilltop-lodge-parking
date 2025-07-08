import db from "../models/index.js";
const { RateBand } = db;

export const getRateBandsByCarParkCodeService = async (carParkCode) => {
  const rateBand = await RateBand.findAll({
    where: { carParkCode: carParkCode },
  });
  return rateBand;
};

export const getRateBandByIdService = async (id) => {
  const rateBand = await RateBand.findByPk(id);
  return rateBand;
};

export const createRateBandByCarParkCodeService = async (
  carParkId,
  carParkCode,
  startDate,
  endDate,
  rateBand
) => {
  const newCarPark = await RateBand.create({
    carParkId,
    carParkCode,
    startDate,
    endDate,
    rateBand,
  });
  return newCarPark;
};

export const updateRateBandService = async (
  carParkId,
  carParkCode,
  startDate,
  endDate,
  rateBand,
  id
) => {
  const [updatedRowsCount, [updatedRateBand]] = await RateBand.update(
    {
      carParkId,
      carParkCode,
      startDate,
      endDate,
      rateBand,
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
  return updatedRateBand;
};

export const deleteRateBandService = async (id) => {
  const rateBand = await RateBand.findByPk(id);
  if (!rateBand) {
    return null;
  }
  await rateBand.destroy();
  return rateBand;
};
