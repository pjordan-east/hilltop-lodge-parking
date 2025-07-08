// src/services/getValidTokenWithUserService.js

import db from "../models/index.js";
import { Op } from "sequelize";

/**
 * Retrieves a valid token with associated user for a given token string and purpose.
 * @param {string} token - The token string.
 * @param {string} purpose - The purpose of the token (e.g. "create-account").
 * @returns {object|null} Token instance with associated User, or null if invalid/expired.
 */
export const getValidTokenWithUserService = async (
  token,
  purpose = "create-account",
) => {
  if (!token) return null;

  const tokenRecord = await db.Token.findOne({
    where: {
      token,
      purpose,
      expiresAt: {
        [Op.gt]: new Date(),
      },
    },
    include: [
      {
        model: db.User,
        as: "user",
      },
    ],
  });

  return tokenRecord;
};
