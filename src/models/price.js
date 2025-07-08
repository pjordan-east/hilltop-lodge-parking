"use strict";
import { Model, DataTypes } from "sequelize";

export default (sequelize) => {
  class Price extends Model {
    static associate(models) {
      // define association here
    }
  }

  Price.init(
    {
      carParkId: DataTypes.INTEGER,
      carParkCode: DataTypes.STRING,
      rateBand: DataTypes.STRING,
      duration: DataTypes.INTEGER,
      amount: DataTypes.DECIMAL,
      active: DataTypes.BOOLEAN,
    },
    {
      sequelize,
      modelName: "Price",
    }
  );

  return Price;
};
