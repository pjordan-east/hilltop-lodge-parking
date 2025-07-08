"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn("Bookings", "arrDate", {
      type: Sequelize.DATEONLY,
      allowNull: false,
    });

    await queryInterface.changeColumn("Bookings", "retDate", {
      type: Sequelize.DATEONLY,
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn("Bookings", "arrDate", {
      type: Sequelize.DATE,
      allowNull: false,
    });

    await queryInterface.changeColumn("Bookings", "retDate", {
      type: Sequelize.DATE,
      allowNull: false,
    });
  },
};
