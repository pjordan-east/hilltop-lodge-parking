import db from "../models/index.js";
import { Op } from "sequelize";
import crypto from "crypto";

/**
 * Creates or reuses an account creation token for a user.
 * @param {number} userId - The user ID to associate the token with.
 * @param {string} purpose - The purpose of the token.
 * @returns {object} An object with the token string and expiry datetime.
 */
export const createAccountTokenService = async (
  userId,
  purpose = "create-account",
) => {
  const existingToken = await db.Token.findOne({
    where: {
      userId,
      purpose,
      expiresAt: {
        [Op.gt]: new Date(),
      },
    },
  });

  if (existingToken) {
    return {
      token: existingToken.token,
      expiresAt: existingToken.expiresAt,
    };
  }

  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  const newToken = await db.Token.create({
    userId,
    token,
    purpose,
    expiresAt,
  });

  return {
    token: newToken.token,
    expiresAt: newToken.expiresAt,
  };
};
