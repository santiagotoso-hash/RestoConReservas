"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.loginUser = exports.registerUser = exports.getUserById = exports.getAllUsers = void 0;
const users = [];
const getAllUsers = (req, res) => {
    res.status(200).json({ message: "Get all users" });
};
exports.getAllUsers = getAllUsers;
const getUserById = (req, res) => {
    const { id } = req.params;
    res.status(200).json({ message: `Get user by id ${id}` });
};
exports.getUserById = getUserById;
const registerUser = (req, res) => {
    res.status(201).json({ message: "Create user" });
};
exports.registerUser = registerUser;
const loginUser = (req, res) => {
    res.status(200).json({ message: "Login user" });
};
exports.loginUser = loginUser;
const updateUser = (req, res) => {
    const { id } = req.params;
    res.status(200).json({ message: `Update user ${id}` });
};
exports.updateUser = updateUser;
const deleteUser = (req, res) => {
    const { id } = req.params;
    res.status(200).json({ message: `Delete user ${id}` });
};
exports.deleteUser = deleteUser;
