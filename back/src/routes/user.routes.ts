import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  registerUser,
  loginUserController,
  updateUser,
  deleteUser,
  getUserbyName,
} from "../controllers/users.controller";
import { upload } from "../middlewares/upload";

const userRoutes = Router();

// GET USERS
userRoutes.get("/", getAllUsers);

// REGISTRAR USER
userRoutes.post("/register", upload.single("photo"), registerUser);

// LOGIN
userRoutes.post("/login", loginUserController);

// GET USER BY NAME
userRoutes.get("/name/:username", getUserbyName);

// GET USERS BY ID
userRoutes.get("/:id", getUserById);


userRoutes.put("/:id", updateUser);

userRoutes.delete("/:id", deleteUser);

export default userRoutes;
