"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.removeConstraint("Bookings", "Bookings_quoteId_key");
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.addConstraint("Bookings", {
      fields: ["quoteId"],
      type: "unique",
      name: "Bookings_quoteId_key",
    });
  },
};
