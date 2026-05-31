import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  registerUser,
  loginUser,
  updateUser,
  deleteUser,
} from "../controllers/users.controller";

const userRoutes = Router();

// GET USERS
userRoutes.get("/", getAllUsers);

// REGISTRAR USER
userRoutes.post("/register", registerUser);

// LOGIN
userRoutes.post("/login", loginUser);

// GET USERS BY ID
userRoutes.get("/:id", getUserById);

userRoutes.put("/:id", updateUser);

userRoutes.delete("/:id", deleteUser);

export default userRoutes;
