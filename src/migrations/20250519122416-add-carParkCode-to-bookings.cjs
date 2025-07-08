"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Bookings");

    if (!table.carParkCode) {
      await queryInterface.addColumn("Bookings", "carParkCode", {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: "ISL1",
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Bookings");

    if (table.carParkCode) {
      await queryInterface.removeColumn("Bookings", "carParkCode");
    }
  },
};
