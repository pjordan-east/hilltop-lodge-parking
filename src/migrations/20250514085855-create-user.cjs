"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Users", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      firstName: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      lastName: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING(150),
        allowNull: false,
        unique: true,
      },
      telephone: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      addrLine1: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      addrLine2: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },
      addrLine3: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },
      townCity: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      region: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      postcode: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Users");
  },
};
