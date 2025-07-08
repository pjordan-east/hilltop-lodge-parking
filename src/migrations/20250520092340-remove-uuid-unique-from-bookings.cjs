"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.removeConstraint("Bookings", "uq_bookings_uuid");
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.addConstraint("Bookings", {
      fields: ["uuid"],
      type: "unique",
      name: "uq_bookings_uuid",
    });
  },
};
