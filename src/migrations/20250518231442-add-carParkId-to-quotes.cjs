"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Quotes");

    if (!table.carParkId) {
      await queryInterface.addColumn("Quotes", "carParkId", {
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
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Quotes");

    if (table.numResults) {
      await queryInterface.removeColumn("Quotes", "carParkId");
    }
  },
};
