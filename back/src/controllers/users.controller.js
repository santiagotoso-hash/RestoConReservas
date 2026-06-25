"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUserController = exports.deleteUser = exports.updateUser = exports.registerUser = exports.getUserbyName = exports.getUserById = exports.getAllUsers = void 0;
const user_services_1 = require("../services/user.services");
// TRAER TODOS LOS USUARIOS
const getAllUsers = async (req, res) => {
    try {
        const result = await (0, user_services_1.getAllUserService)();
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(500).json({ error });
    }
};
exports.getAllUsers = getAllUsers;
// TRAER USUARIOS POR ID
const getUserById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await (0, user_services_1.getUserByIdService)(Number(id));
        if (!result) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(500).json({
            error,
        });
    }
};
exports.getUserById = getUserById;
//GET USER BY NAME
const getUserbyName = async (req, res) => {
    const { username } = req.params;
    try {
        const result = await (0, user_services_1.getUserByNameService)(String(username));
        if (!result) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(500).json({
            error,
        });
    }
};
exports.getUserbyName = getUserbyName;
// CREAR USUARIO
const registerUser = async (req, res) => {
    const { email, birthdate, nDni, username, password, profileImage } = req.body;
    const photoPath = req.file?.path;
    if (!username || !email || !birthdate || !nDni || !password) {
        return res.status(400).json({
            message: "Todos los campos son obligatorios: username, email, birthdate, nDni y password",
        });
    }
    try {
        const result = await (0, user_services_1.createUserService)({
            // name,
            username,
            email,
            birthdate,
            nDni,
            password,
            profileImage,
        });
        if (!result) {
            return res.status(400).json({
                message: "User ya existe",
            });
        }
        console.log(result);
        return res.status(201).json(result);
    }
    catch (error) {
        console.error("REGISTER ERROR:", error);
        if (error instanceof Error) {
            return res.status(400).json({
                message: error.message,
            });
        }
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};
exports.registerUser = registerUser;
// UPDATE USUARIO
const updateUser = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await (0, user_services_1.updateUserService)(Number(id), req.body);
        if (!result) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};
exports.updateUser = updateUser;
// DELETE USUARIO
const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await (0, user_services_1.deleteUserService)(Number(id));
        if (!result) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        return res.status(200).json({
            message: "User deleted successfully",
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};
exports.deleteUser = deleteUser;
// LOGIN USUARIO
const loginUserController = async (req, res) => {
    const { email, username, password } = req.body;
    try {
        const user = await (0, user_services_1.validateUserService)({ email, username, password });
        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials",
            });
        }
        return res.status(200).json({
            message: "Login successful",
            user,
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};
exports.loginUserController = loginUserController;
