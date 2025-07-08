"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Bookings");

    if (table.stripeCustomerId) {
      await queryInterface.removeColumn("Bookings", "stripeCustomerId");
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Bookings");

    if (!table.stripeCustomerId) {
      await queryInterface.addColumn("Bookings", "stripeCustomerId", {
        type: Sequelize.STRING(100),
        allowNull: true,
      });
    }
  },
};
