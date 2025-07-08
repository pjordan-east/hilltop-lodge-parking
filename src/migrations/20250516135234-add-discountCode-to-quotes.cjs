"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Quotes");

    if (!table.discountCode) {
      await queryInterface.addColumn("Quotes", "discountCode", {
        type: Sequelize.STRING(50),
        allowNull: false,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Quotes");

    if (table.discountCode) {
      await queryInterface.removeColumn("Quotes", "discountCode");
    }
  },
};
