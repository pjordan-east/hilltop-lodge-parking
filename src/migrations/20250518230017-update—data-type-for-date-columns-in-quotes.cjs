"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn("Quotes", "arrDate", {
      type: Sequelize.DATEONLY,
      allowNull: false,
    });

    await queryInterface.changeColumn("Quotes", "retDate", {
      type: Sequelize.DATEONLY,
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn("Quotes", "arrDate", {
      type: Sequelize.DATE,
      allowNull: false,
    });

    await queryInterface.changeColumn("Quotes", "retDate", {
      type: Sequelize.DATE,
      allowNull: false,
    });
  },
};
