import db from "../models/index.js";
const { CarPark } = db;

export const getAllCarParksService = async () => {
  const carParks = await CarPark.findAll({ order: [["id", "DESC"]] });
  return carParks;
};

export const getCarParkByIdService = async (id) => {
  const carPark = await CarPark.findByPk(id);
  return carPark;
};

export const getCarParkByCarParkCodeService = async (carParkCode) => {
  const carPark = await CarPark.findOne({
    where: { carParkCode: carParkCode },
  });
  return carPark;
};

export const createCarParkService = async (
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
) => {
  const newCarPark = await CarPark.create({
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
  });
  return newCarPark;
};

export const updateCarParkService = async (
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
  id
) => {
  const [updatedRowsCount, [updatedCarPark]] = await CarPark.update(
    {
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
  return updatedCarPark;
};

export const deleteCarParkService = async (id) => {
  const carPark = await CarPark.findByPk(id);
  if (!carPark) {
    return null;
  }
  await carPark.destroy();
  return carPark;
};
