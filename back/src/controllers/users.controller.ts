import { Request, Response } from "express";
import {
  getAllUserService,
  getUserByIdService,
  createUserService,
} from "../services/user.services";

const users = [];

export const getAllUsers = (req: Request, res: Response) => {
  try {
    const result = getAllUserService();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ getAllUserService: error });
  }
};

export const getUserById = (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = getUserByIdService(Number(id));
    if (result) {
      res.status(200).json(result);
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

export const registerUser = (req: Request, res: Response) => {
  const { name, email, birthdate, nDni, password } = req.body;
  try {
    const result = createUserService({
      name,
      email,
      birthdate,
      nDni,
      password,
    });
    if (!result) {
      return res.status(400).json({
        message: "User ya existe",
      });
    }
    console.log("Controller funcionando");
    console.log(result);
    return res.status(201).json(result);
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const loginUser = (req: Request, res: Response) => {
  res.status(200).json({ message: "Login user" });
};

export const updateUser = (req: Request, res: Response) => {
  const { id } = req.params;
  res.status(200).json({ message: `Update user ${id}` });
};

export const deleteUser = (req: Request, res: Response) => {
  const { id } = req.params;
  res.status(200).json({ message: `Delete user ${id}` });
};
