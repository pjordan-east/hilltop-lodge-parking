// src/models/booking.js
import { Model, DataTypes } from "sequelize";

export default (sequelize) => {
  class Booking extends Model {
    static associate(models) {
      Booking.belongsTo(models.Quote, { foreignKey: "quoteId", as: "quote" });
      Booking.belongsTo(models.User, { foreignKey: "userId", as: "user" });
      Booking.belongsTo(models.CarPark, {
        foreignKey: "carParkId",
        as: "carPark",
      });
      Booking.belongsTo(models.DiscountCode, {
        foreignKey: "discountCode",
        targetKey: "code",
        as: "discount",
      });
    }
  }

  Booking.init(
    {
      quoteId: DataTypes.INTEGER,
      userId: DataTypes.INTEGER,
      status: DataTypes.STRING,
      arrDate: DataTypes.DATE,
      arrTime: DataTypes.TIME,
      retDate: DataTypes.DATE,
      retTime: DataTypes.TIME,
      obTerminal: DataTypes.STRING,
      obFlightNo: DataTypes.STRING,
      ibTerminal: DataTypes.STRING,
      ibFlightNo: DataTypes.STRING,
      vRegistration: DataTypes.STRING,
      vManufacturer: DataTypes.STRING,
      vModel: DataTypes.STRING,
      vColor: DataTypes.STRING,
      paxNumber: DataTypes.STRING,
      paid: DataTypes.BOOLEAN,
      stripeTransactionId: DataTypes.STRING,
      discountCode: DataTypes.STRING,
      carParkId: DataTypes.INTEGER,
      amount: DataTypes.DECIMAL,
      uuid: DataTypes.STRING,
      duration: DataTypes.INTEGER,
      carParkCode: DataTypes.STRING,
      bookinguuid: DataTypes.STRING,
      originalAmount: DataTypes.DECIMAL,
      obFlightNoUnknown: DataTypes.BOOLEAN,
      ibFlightNoUnknown: DataTypes.BOOLEAN,
    },
    {
      sequelize,
      modelName: "Booking",
    },
  );

  return Booking;
};
