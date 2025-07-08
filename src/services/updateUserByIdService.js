import db from "../models/index.js";

export const updateUserByIdService = async (userId, updatedFields) => {
  const user = await db.User.findByPk(userId);

  if (!user) {
    throw new Error("User not found");
  }

  await user.update(updatedFields);

  return user;
};
