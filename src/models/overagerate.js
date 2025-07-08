"use strict";
import { Model, DataTypes } from "sequelize";

export default (sequelize) => {
  class OverageRate extends Model {
    static associate(models) {
      OverageRate.belongsTo(models.CarPark, {
        foreignKey: "carParkCode",
        targetKey: "carParkCode",
        onDelete: "CASCADE",
        as: "carPark",
      });
    }
  }
  OverageRate.init(
    {
      carParkCode: {
        type: DataTypes.STRING(20),
        allowNull: false,
        primaryKey: true,
      },
      rateBand: {
        type: DataTypes.STRING(10),
        allowNull: false,
        primaryKey: true,
      },
      dailyOverageRate: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      maxGranularDuration: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "OverageRate",
      tableName: "OverageRates",
      timestamps: true, // createdAt / updatedAt
    },
  );
  return OverageRate;
};
