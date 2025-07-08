import db from "../models/index.js";
const { User } = db;

export const getAllUsersService = async () => {
  const users = await User.findAll({ order: [["id", "DESC"]] });
  return users;
};

export const getUserByIdService = async (id) => {
  const user = await User.findByPk(id);
  return user;
};

export const getUserByEmailService = async (email) => {
  const user = await User.findOne({ where: { email } });
  return user;
};

export const createUserService = async (
  firstName,
  lastName,
  email,
  telephone,
  addrLine1,
  addrLine2,
  addrLine3,
  townCity,
  region,
  postcode,
  country,
) => {
  const newUser = await User.create({
    firstName,
    lastName,
    email,
    telephone,
    addrLine1,
    addrLine2,
    addrLine3,
    townCity,
    region,
    postcode,
    country,
  });
  return newUser;
};

export const updateUserService = async (
  firstName,
  lastName,
  email,
  telephone,
  addrLine1,
  addrLine2,
  townCity,
  region,
  postcode,
  country,
  id,
) => {
  const [updatedRowsCount, [updatedUser]] = await User.update(
    {
      firstName,
      lastName,
      email,
      telephone,
      addrLine1,
      addrLine2,
      townCity,
      region,
      postcode,
      country,
    },
    {
      where: { id },
      returning: true,
      individualHooks: true,
    },
  );
  if (updatedRowsCount === 0) {
    return null;
  }
  return updatedUser;
};

export const deleteUserService = async (id) => {
  const user = await User.findByPk(id);
  if (!user) {
    return null;
  }
  await user.destroy();
  return user;
};
