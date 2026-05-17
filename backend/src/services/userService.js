const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const createError = (message, statusCode = 400, errorCode = -1) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.errorCode = errorCode;
  return error;
};

const buildUserResponse = (user) => {
  return {
    id: user._id,
    email: user.email,
    name: user.name,
    role: user.role
  };
};

const registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw createError("Name, email and password are required");
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });

  if (existingUser) {
    throw createError("Email already exists", 409, 1);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword
  });

  return buildUserResponse(user);
};

const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw createError("Email and password are required");
  }

  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    throw createError("Invalid email or password", 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw createError("Invalid email or password", 401);
  }

  const payload = buildUserResponse(user);
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d"
  });

  return {
    access_token: accessToken,
    user: {
      email: user.email,
      name: user.name,
      role: user.role
    }
  };
};

const getAllUsers = async () => {
  return User.find({}, "-password").sort({ createdAt: -1 });
};

module.exports = {
  registerUser,
  loginUser,
  getAllUsers
};
