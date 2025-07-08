"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn("Quotes", "carParkId", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "CarParks",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn("Quotes", "carParkId", {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 2,
      references: {
        model: "CarParks",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    });
  },
};
