"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Bookings");

    if (!table.amount) {
      await queryInterface.addColumn("Bookings", "amount", {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Bookings");

    if (table.amount) {
      await queryInterface.removeColumn("Bookings", "amount");
    }
  },
};
