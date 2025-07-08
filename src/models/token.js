"use strict";
import { Model, DataTypes } from "sequelize";

export default (sequelize) => {
  class Token extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Token.belongsTo(models.User, {
        foreignKey: "userId",
        onDelete: "CASCADE",
        as: "user",
      });
    }
  }
  Token.init(
    {
      userId: DataTypes.INTEGER,
      token: DataTypes.STRING,
      purpose: DataTypes.STRING,
      expiresAt: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "Token",
    },
  );
  return Token;
};
