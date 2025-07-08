"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
     */
    await queryInterface.bulkInsert(
      "Users",
      [
        {
          firstName: "Phil",
          lastName: "Jordan",
          email: "phil@shffl.com",
          telephone: "07875167879",
          addrLine1: "East Lodge",
          addrLine2: "Patteson Court",
          addrLine3: "Nutfield Road",
          townCity: "Redhill",
          region: "Surrey",
          postcode: "RH1 4ED",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  },
};
