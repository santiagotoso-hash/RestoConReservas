import { UserDTO } from "../types/users.types";
import {
  // UserModel,
  AppDataSource,
} from "../config/dataSource";
import User from "../entities/User";
import { LoginDTO } from "../interfaces/IUsers";
import { log } from "console";
import UserRepository from "../repositories/UserRepository";
import CredentialRepository from "../repositories/CredentialRepository";

//TRAER USUARIOS
export const getAllUserService = async (): Promise<User[]> => {
  return await UserRepository.find({
    relations: {
      reservations: true,
      // credential: true,  //MUESTRA LA CREDENCIAL CUANDO TRAIGO LOS USUARIOS, SI LO DEJO COMENTADO NO ME MUESTRA LA CREDENCIAL, SOLO LOS DATOS DEL USUARIO
    },
  });
};

// SI NO VINCULO EL APPSOURCE AL USER EN EL DATASOURCE, LO LLAMO DIRECTO ACA
// export const getAllUserService = async () => {
//   const users = await AppDataSource.getRepository(User).find();
//   return users;
// };

//TRAER USUARIOS POR ID
export const getUserByIdService = async (id: number): Promise<User | null> => {
  const result = await UserRepository.findById(id);

  return result;
};

//TRAER USUARIOS POR NAME
export const getUserByNameService = async (
  name: string,
): Promise<User | null> => {
  const result = await UserRepository.findOneBy({ username: name });

  return result;
};

//CREAR USUARIOS
export const createUserService = async (newUser: UserDTO) => {
  const { email, birthdate, nDni, username, password, profileImage } = newUser;

  const isUserExist = await UserRepository.findOne({
    where: [{ email }, { nDni }, { username }],
  });

  if (isUserExist) {
    return undefined;
  }

  const credentialExists = await CredentialRepository.findOne({
    where: { username },
  });

  if (credentialExists) {
    throw new Error("Credential already exists");
  }

  const credential = CredentialRepository.create({
    username,
    password,
  });

  await CredentialRepository.save(credential);

  const user = UserRepository.create({
    username,
    email,
    birthdate,
    nDni,
    credential,
    profileImage,
  });

  await UserRepository.save(user);

  return user;
};

//VALIDAR USUARIOS Y PASSWORD
export const validateUserService = async (
  credential: LoginDTO,
): Promise<User | undefined> => {
  const { email, username, password } = credential;

  if (!email && !username) {
    return undefined;
  }

  const user = await UserRepository.findOne({
    where: [
      { email: email || "" },
      { username: username || "" }
    ],
    relations: {
      credential: true,
    },
  });
  // console.log("EMAIL RECIBIDO:", email);
  // console.log("PASSWORD RECIBIDO:", password);
  // console.log("USER ENCONTRADO:", user);

  if (!user) {
    return undefined;
  }
  if (user.credential.password !== password) {
    return undefined;
  }
  return user;
};

// UPDATE USUARIOS

export const updateUserService = async (
  id: number,
  updatedData: Partial<UserDTO>,
): Promise<User | undefined> => {
  const user = await UserRepository.findOneBy({ id });

  if (!user) {
    return undefined;
  }
  Object.assign(user, updatedData);

  await UserRepository.save(user);

  return user;
};

//DELETE USUARIOS
export const deleteUserService = async (id: number): Promise<boolean> => {
  try {
    const user = await UserRepository.findOne({
      where: { id },
      relations: {
        credential: true,
      },
    });
    log("USER ENCONTRADO PARA ELIMINAR:", user);
    if (!user) {
      return false;
    }

    const result = await UserRepository.delete(id);

    console.log("ELIMINANDO USER:", id);

    await CredentialRepository.delete(user.credential.id);

    console.log("ELIMINANDO CREDENTIAL:", user.credential.id);

    return result.affected !== 0;
  } catch (error) {
    console.error("Error al eliminar el usuario:", error);
    return false;
  }
};
