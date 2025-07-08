"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Quotes");

    if (!table.numResults) {
      await queryInterface.addColumn("Quotes", "numResults", {
        type: Sequelize.INTEGER,
        allowNull: true,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Quotes");

    if (table.numResults) {
      await queryInterface.removeColumn("Quotes", "numResults");
    }
  },
};
