"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Users");

    if (!table.title) {
      await queryInterface.addColumn("Users", "title", {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: "Mr",
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("Users");

    if (table.title) {
      await queryInterface.removeColumn("Users", "title");
    }
  },
};
