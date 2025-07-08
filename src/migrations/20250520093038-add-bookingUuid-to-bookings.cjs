"use strict";
const { v4: uuidv4 } = require("uuid");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Step 1: Add the bookinguuid column (nullable at first)
    await queryInterface.addColumn("Bookings", "bookinguuid", {
      type: Sequelize.UUID,
      allowNull: true,
    });

    // Step 2: Populate existing rows with UUIDs
    const [results] = await queryInterface.sequelize.query(
      'SELECT id FROM "Bookings"'
    );
    for (const row of results) {
      await queryInterface.sequelize.query(
        `UPDATE "Bookings" SET bookinguuid = :bookinguuid WHERE id = :id`,
        {
          replacements: { bookinguuid: uuidv4(), id: row.id },
        }
      );
    }

    // Step 3: Make the column NOT NULL
    await queryInterface.changeColumn("Bookings", "bookinguuid", {
      type: Sequelize.UUID,
      allowNull: false,
    });

    // Step 4: Add unique constraint
    await queryInterface.addConstraint("Bookings", {
      fields: ["bookinguuid"],
      type: "unique",
      name: "uq_bookings_bookinguuid",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint(
      "Bookings",
      "uq_bookings_bookinguuid"
    );
    await queryInterface.removeColumn("Bookings", "bookinguuid");
  },
};
