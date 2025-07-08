"use strict";
import { Model, DataTypes } from "sequelize";

export default (sequelize) => {
  class User extends Model {
    static associate(models) {
      User.hasMany(models.Booking, { foreignKey: "userId", as: "bookings" });
    }
  }

  User.init(
    {
      title: DataTypes.STRING,
      firstName: DataTypes.STRING,
      lastName: DataTypes.STRING,
      email: DataTypes.STRING,
      telephone: DataTypes.STRING,
      addrLine1: DataTypes.STRING,
      addrLine2: DataTypes.STRING,
      addrLine3: DataTypes.STRING,
      townCity: DataTypes.STRING,
      region: DataTypes.STRING,
      postcode: DataTypes.STRING,
      password: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "User",
    },
  );

  return User;
};
