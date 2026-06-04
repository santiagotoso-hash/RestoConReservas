import { Request, Response } from "express";
import {
  getAllUserService,
  getUserByIdService,
  createUserService,
  deleteUserService,
} from "../services/user.services";

// const users = [];

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await getAllUserService();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ error });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await getUserByIdService(Number(id));

    if (!result) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      error,
    });
  }
};

// CREAR USUARIO
export const registerUser = async (req: Request, res: Response) => {
  const { email, birthdate, nDni, username, password } = req.body;
  // console.log("Controller funcionando");

  try {
    const result = await createUserService({
      // name,
      username,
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

    console.log(result);

    return res.status(201).json(result);
  } catch (error) {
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

export const loginUser = (req: Request, res: Response) => {
  res.status(200).json({ message: "Login user" });
};

export const updateUser = (req: Request, res: Response) => {
  const { id } = req.params;
  res.status(200).json({ message: `Update user ${id}` });
};

export const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await deleteUserService(Number(id));

    if (!result) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
