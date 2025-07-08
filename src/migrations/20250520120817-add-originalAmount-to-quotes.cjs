"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Quotes");
    if (!table.originalAmount) {
      await queryInterface.addColumn("Quotes", "originalAmount", {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Quotes");
    if (table.originalAmount) {
      await queryInterface.removeColumn("Quotes", "originalAmount");
    }
  },
};
