"use strict";
import { Model, DataTypes } from "sequelize";

export default (sequelize) => {
  class Supplier extends Model {
    static associate(models) {
      Supplier.hasMany(models.CarPark, {
        foreignKey: "supplierId",
        as: "carParks",
      });
    }
  }

  Supplier.init(
    {
      supplierCode: DataTypes.STRING,
      name: DataTypes.STRING,
      contactName: DataTypes.STRING,
      email: DataTypes.STRING,
      telephone: DataTypes.STRING,
      addrLine1: DataTypes.STRING,
      addrLine2: DataTypes.STRING,
      townCity: DataTypes.STRING,
      region: DataTypes.STRING,
      postcode: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Supplier",
    },
  );

  return Supplier;
};
