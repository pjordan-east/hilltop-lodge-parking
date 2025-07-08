"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("CarParks");

    if (!table.active) {
      await queryInterface.addColumn("CarParks", "active", {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("CarParks");

    if (table.active) {
      await queryInterface.removeColumn("CarParks", "active");
    }
  },
};
