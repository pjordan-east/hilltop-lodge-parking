"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Bookings");
    if (!table.obFlightNoUnknown) {
      await queryInterface.addColumn("Bookings", "obFlightNoUnknown", {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      });
    }
    if (!table.ibFlightNoUnknown) {
      await queryInterface.addColumn("Bookings", "ibFlightNoUnknown", {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Bookings");

    if (table.obFlightNoUnknown) {
      await queryInterface.removeColumn("Bookings", "obFlightNoUnknown");
    }

    if (table.ibFlightNoUnknown) {
      await queryInterface.removeColumn("Bookings", "ibFlightNoUnknown");
    }
  },
};
