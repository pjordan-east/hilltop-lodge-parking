"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Bookings");

    if (!table.duration) {
      await queryInterface.addColumn("Bookings", "duration", {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 5,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Bookings");

    if (table.duration) {
      await queryInterface.removeColumn("Bookings", "duration");
    }
  },
};
