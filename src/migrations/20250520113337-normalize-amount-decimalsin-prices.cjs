"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.sequelize.query(`
    UPDATE "Prices"
    SET "amount" = ROUND("amount"::numeric, 2)
  `);
  },

  async down(queryInterface, Sequelize) {
    return Promise.resolve();
  },
};
