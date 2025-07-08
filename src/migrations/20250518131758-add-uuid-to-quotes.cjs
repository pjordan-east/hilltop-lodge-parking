"use strict";
const { v4: uuidv4 } = require("uuid");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Step 1: Add the UUID column (nullable at first)
    await queryInterface.addColumn("Quotes", "uuid", {
      type: Sequelize.UUID,
      allowNull: true,
    });

    // Step 2: Populate existing rows with UUIDs
    const [results] = await queryInterface.sequelize.query(
      'SELECT id FROM "Quotes"'
    );
    for (const row of results) {
      await queryInterface.sequelize.query(
        `UPDATE "Quotes" SET uuid = :uuid WHERE id = :id`,
        {
          replacements: { uuid: uuidv4(), id: row.id },
        }
      );
    }

    // Step 3: Make the column NOT NULL
    await queryInterface.changeColumn("Quotes", "uuid", {
      type: Sequelize.UUID,
      allowNull: false,
    });

    // Step 4: Add unique constraint
    await queryInterface.addConstraint("Quotes", {
      fields: ["uuid"],
      type: "unique",
      name: "uq_quotes_uuid",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint("Quotes", "uq_quotes_uuid");
    await queryInterface.removeColumn("Quotes", "uuid");
  },
};
