"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("CarParks", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      carParkCode: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      supplierId: {
        type: Sequelize.INTEGER,
        references: {
          model: "Suppliers",
          key: "id",
        },
        allowNull: false,
        // onDelete RESTRICT is implied automatically
      },
      supplierCode: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      image: {
        type: Sequelize.STRING(250),
        allowNull: false,
      },
      feature1: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      feature2: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      feature3: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },
      feature4: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },
      feature5: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },
      feature6: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },
      feature7: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },
      feature8: {
        type: Sequelize.STRING(150),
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
    await queryInterface.dropTable("CarParks");
  },
};
