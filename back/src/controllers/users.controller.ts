import { Request, Response } from "express";
import {
  getAllUserService,
  getUserByIdService,
  createUserService,
  deleteUserService,
  updateUserService,
  getUserByNameService,
  validateUserService,
} from "../services/user.services";
import { UserDTO, User, LoginDTO } from "../interfaces/IUsers";

// TRAER TODOS LOS USUARIOS
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await getAllUserService();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ error });
  }
};

// TRAER USUARIOS POR ID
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
//GET USER BY NAME
export const getUserbyName = async (req: Request, res: Response) => {
  const { username } = req.params;

  try {
    const result = await getUserByNameService(String(username));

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
  const { email, birthdate, nDni, username, password, profileImage } = req.body;
  const photoPath = req.file?.path;

  if (!username || !email || !birthdate || !nDni || !password) {
    return res.status(400).json({
      message: "Todos los campos son obligatorios: username, email, birthdate, nDni y password",
    });
  }

  try {
    const result = await createUserService({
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

// UPDATE USUARIO
export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await updateUserService(Number(id), req.body);

    if (!result) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// DELETE USUARIO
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

// LOGIN USUARIO
export const loginUserController = async (req: Request, res: Response) => {
  const { email, username, password } = req.body;

  try {
    const user = await validateUserService({ email, username, password } as LoginDTO);

    if (!user) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    return res.status(200).json({
      message: "Login successful",
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
