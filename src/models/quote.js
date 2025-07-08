"use strict";
import { Model, DataTypes } from "sequelize";

export default (sequelize) => {
  class Quote extends Model {
    static associate(models) {
      Quote.hasOne(models.Booking, { foreignKey: "quoteId", as: "booking" });
      Quote.belongsTo(models.CarPark, {
        foreignKey: "carParkId",
        as: "carPark",
      });
    }
  }

  Quote.init(
    {
      arrDate: DataTypes.DATE,
      arrTime: DataTypes.TIME,
      retDate: DataTypes.DATE,
      retTime: DataTypes.TIME,
      duration: DataTypes.INTEGER,
      carParkCode: DataTypes.STRING,
      amount: DataTypes.DECIMAL,
      discountCode: DataTypes.STRING,
      numResults: DataTypes.INTEGER,
      uuid: DataTypes.STRING,
      carParkId: DataTypes.INTEGER,
      originalAmount: DataTypes.DECIMAL,
    },
    {
      sequelize,
      modelName: "Quote",
    },
  );

  return Quote;
};
