"use strict";
import { Model, DataTypes } from "sequelize";

export default (sequelize) => {
  class CarPark extends Model {
    static associate(models) {
      CarPark.belongsTo(models.Supplier, {
        foreignKey: "supplierId",
        as: "supplier",
      });
      CarPark.hasMany(models.RateBand, {
        foreignKey: "carParkId",
        as: "rateBands",
      });
      CarPark.hasMany(models.Booking, {
        foreignKey: "carParkId",
        as: "bookings",
      });
      CarPark.hasMany(models.Quote, { foreignKey: "carParkId", as: "quotes" });
    }
  }

  CarPark.init(
    {
      carParkCode: DataTypes.STRING,
      supplierId: DataTypes.INTEGER,
      supplierCode: DataTypes.STRING,
      name: DataTypes.STRING,
      image: DataTypes.STRING,
      feature1: DataTypes.STRING,
      feature2: DataTypes.STRING,
      feature3: DataTypes.STRING,
      feature4: DataTypes.STRING,
      feature5: DataTypes.STRING,
      feature6: DataTypes.STRING,
      feature7: DataTypes.STRING,
      feature8: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "CarPark",
    },
  );

  return CarPark;
};
