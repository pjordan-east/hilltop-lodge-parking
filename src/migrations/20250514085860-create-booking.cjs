"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Bookings", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      quoteId: {
        type: Sequelize.INTEGER,
        references: {
          model: "Quotes",
          key: "id",
        },
        allowNull: false,
        unique: true,
        // onDelete RESTRICT is implied automatically
      },
      userId: {
        type: Sequelize.INTEGER,
        references: {
          model: "Users",
          key: "id",
        },
        allowNull: false,
        // onDelete RESTRICT is implied automatically
      },
      status: {
        type: Sequelize.ENUM("pending", "confirmed", "cancelled"),
        allowNull: false,
        defaultValue: "pending",
      },
      arrDate: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      arrTime: {
        type: Sequelize.TIME,
        allowNull: false,
      },
      retDate: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      retTime: {
        type: Sequelize.TIME,
        allowNull: false,
      },
      obTerminal: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      obFlightNo: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      ibTerminal: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      ibFlightNo: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      vRegistraton: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      vManufacturer: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      vModel: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      vColor: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      paxNumber: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      paid: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
      },
      stripeCustomerId: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      stripeTransactionId: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      discCode: {
        type: Sequelize.STRING(50),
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
    await queryInterface.dropTable("Bookings");
  },
};
