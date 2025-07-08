"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint("CarParks", {
      fields: ["carParkCode"],
      type: "unique",
      name: "unique_carParkCode_constraint",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint(
      "CarParks",
      "unique_carParkCode_constraint"
    );
  },
};
