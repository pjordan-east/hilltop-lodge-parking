import db from "../models/index.js";

/**
 * Fetch a single user (including hashed password) by email.
 * @param {string} email
 * @returns {Promise<db.User | null>}
 */
export const getUserByEmailService = async (email) => {
  return db.User.findOne({ where: { email } });
};
