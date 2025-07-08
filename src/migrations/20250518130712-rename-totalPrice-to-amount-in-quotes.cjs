"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn("Quotes", "totalPrice", "amount");
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn("Quotes", "amount", "totalPrice");
  },
};
