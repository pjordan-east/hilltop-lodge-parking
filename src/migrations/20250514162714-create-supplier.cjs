"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Suppliers", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      supplierCode: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      contactName: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      email: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      telephone: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      addrLine1: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },
      addrLine2: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },
      townCity: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      region: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      postcode: {
        type: Sequelize.STRING(20),
        allowNull: true,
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
    await queryInterface.dropTable("Suppliers");
  },
};
