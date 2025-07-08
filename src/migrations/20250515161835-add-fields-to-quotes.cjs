"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Quotes");

    if (!table.duration) {
      await queryInterface.addColumn("Quotes", "duration", {
        type: Sequelize.INTEGER,
        allowNull: true,
      });
    }

    if (!table.carParkCode) {
      await queryInterface.addColumn("Quotes", "carParkCode", {
        type: Sequelize.STRING(20),
        allowNull: true,
      });
    }

    if (!table.totalPrice) {
      await queryInterface.addColumn("Quotes", "totalPrice", {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Quotes");

    if (table.duration) {
      await queryInterface.removeColumn("Quotes", "duration");
    }

    if (table.carParkCode) {
      await queryInterface.removeColumn("Quotes", "carParkCode");
    }

    if (table.totalPrice) {
      await queryInterface.removeColumn("Quotes", "totalPrice");
    }
  },
};
