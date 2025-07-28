"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("CarParks");

    if (!table.feature9) {
      await queryInterface.addColumn("CarParks", "feature9", {
        type: Sequelize.STRING,
        allowNull: true,
      });
    }
    if (!table.feature10) {
      await queryInterface.addColumn("CarParks", "feature10", {
        type: Sequelize.STRING,
        allowNull: true,
      });
    }
    if (!table.feature11) {
      await queryInterface.addColumn("CarParks", "feature11", {
        type: Sequelize.STRING,
        allowNull: true,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("CarParks");

    if (table.feature9) {
      await queryInterface.removeColumn("CarParks", "feature9");
    }
    if (table.feature10) {
      await queryInterface.removeColumn("CarParks", "feature10");
    }
    if (table.feature11) {
      await queryInterface.removeColumn("CarParks", "feature11");
    }
  },
};
