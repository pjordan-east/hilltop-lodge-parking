import {
  getAllUsersService,
  getUserByIdService,
  getUserByEmailService,
  createUserService,
  updateUserService,
  deleteUserService,
} from "../services/userService.js";

// Standardized response function
const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({ status, message, data });
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await getAllUsersService();
    if (!users) return handleResponse(res, 404, "Users not found");
    handleResponse(res, 200, "Users fetched successfully", users);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await getUserByIdService(req.params.id);
    if (!user) return handleResponse(res, 404, "User not found");
    handleResponse(res, 200, "User fetched successfully", user);
  } catch (error) {
    next(error);
  }
};

export const getUserByEmail = async (req, res, next) => {
  try {
    const user = await getUserByEmailService(req.params.email);
    if (!user) return handleResponse(res, 404, "User not found");
    handleResponse(res, 200, "User fetched successfully", user);
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  const {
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
  } = req.body;
  try {
    const newUser = await createUserService(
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
      country
    );
    handleResponse(res, 201, "User created successfully", newUser);
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  const {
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
  } = req.body;
  try {
    const updatedUser = await updateUserService(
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
      req.params.id
    );
    if (!updatedUser) return handleResponse(res, 404, "User not found");
    handleResponse(res, 200, "User updated successfully", updatedUser);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const deletedUser = await deleteUserService(req.params.id);
    if (!deletedUser) return handleResponse(res, 404, "User not found");
    handleResponse(res, 200, "User deleted successfully", deletedUser);
  } catch (error) {
    next(error);
  }
};
