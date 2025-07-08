"use strict";
import { Model, DataTypes } from "sequelize";

export default (sequelize) => {
  class RateBand extends Model {
    static associate(models) {
      RateBand.belongsTo(models.CarPark, {
        foreignKey: "carParkId",
        as: "carPark",
      });
    }
  }

  RateBand.init(
    {
      carParkId: DataTypes.INTEGER,
      carParkCode: DataTypes.STRING,
      startDate: DataTypes.DATE,
      endDate: DataTypes.DATE,
      rateBand: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "RateBand",
    },
  );

  return RateBand;
};
