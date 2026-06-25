"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const users_controller_1 = require("../controllers/users.controller");
const upload_1 = require("../middlewares/upload");
const userRoutes = (0, express_1.Router)();
// GET USERS
userRoutes.get("/", users_controller_1.getAllUsers);
// REGISTRAR USER
userRoutes.post("/register", upload_1.upload.single("photo"), users_controller_1.registerUser);
// LOGIN
userRoutes.post("/login", users_controller_1.loginUserController);
// GET USER BY NAME
userRoutes.get("/name/:username", users_controller_1.getUserbyName);
// GET USERS BY ID
userRoutes.get("/:id", users_controller_1.getUserById);
userRoutes.put("/:id", users_controller_1.updateUser);
userRoutes.delete("/:id", users_controller_1.deleteUser);
exports.default = userRoutes;
