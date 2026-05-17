const userService = require("../services/userService");

const register = async (req, res) => {
  try {
    const data = await userService.registerUser(req.body);
    return res.status(201).json({
      EC: 0,
      EM: "Register success",
      DT: data
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      EC: error.errorCode || -1,
      EM: error.message || "Server error",
      DT: null
    });
  }
};

const login = async (req, res) => {
  try {
    const data = await userService.loginUser(req.body);
    return res.status(200).json({
      EC: 0,
      EM: "Login success",
      DT: data
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      EC: error.errorCode || -1,
      EM: error.message || "Server error",
      DT: null
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    return res.status(200).json({
      EC: 0,
      EM: "Get users success",
      DT: users
    });
  } catch (error) {
    return res.status(500).json({
      EC: -1,
      EM: error.message || "Server error",
      DT: null
    });
  }
};

const getAccount = async (req, res) => {
  return res.status(200).json({
    EC: 0,
    EM: "Get account success",
    DT: {
      user: req.user
    }
  });
};

module.exports = {
  register,
  login,
  getUsers,
  getAccount
};
