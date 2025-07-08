"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("OverageRates");

    if (!table.maxGranularDuration) {
      await queryInterface.addColumn("OverageRates", "maxGranularDuration", {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 15,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("OverageRates");

    if (table.maxGranularDuration) {
      await queryInterface.removeColumn("OverageRates", "maxGranularDuration");
    }
  },
};
