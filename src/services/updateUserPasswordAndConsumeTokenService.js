import db, { sequelize } from "../models/index.js";

/**
 * Sets the user’s password hash and deletes (consumes) the token in a single
 * transaction. Throws if anything fails.
 */
export const updateUserPasswordAndConsumeTokenService = async (
  userId,
  passwordHash,
  token,
) => {
  await sequelize.transaction(async (t) => {
    await db.User.update(
      { password: passwordHash },
      { where: { id: userId }, transaction: t },
    );

    await db.Token.destroy({ where: { token }, transaction: t });
  });
};
