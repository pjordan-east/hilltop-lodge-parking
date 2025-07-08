"use strict";
import { Model, DataTypes } from "sequelize";

export default (sequelize) => {
  class DiscountCode extends Model {
    static associate(models) {
      DiscountCode.hasMany(models.Booking, {
        foreignKey: "discountCode",
        sourceKey: "code",
        as: "bookings",
      });
    }
  }
  DiscountCode.init(
    {
      code: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      description: DataTypes.STRING,
      discountType: {
        type: DataTypes.ENUM("percentage", "fixed"),
        allowNull: false,
      },
      discountValue: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      validFrom: DataTypes.DATE,
      validTo: DataTypes.DATE,
      usageLimit: DataTypes.INTEGER,
      timesUsed: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: "DiscountCode",
    },
  );
  return DiscountCode;
};
