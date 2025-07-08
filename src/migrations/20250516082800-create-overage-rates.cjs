"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("OverageRates", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      carParkCode: {
        type: Sequelize.STRING(20),
        references: {
          model: "CarParks",
          key: "carParkCode",
        },
        allowNull: false,
        // onDelete RESTRICT is implied automatically
      },
      rateBand: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      dailyOverageRate: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });

    // Optional index for lookup speed
    await queryInterface.addIndex("OverageRates", ["carParkCode", "rateBand"]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("OverageRates");
  },
};
