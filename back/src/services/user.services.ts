import { UserDTO } from "../types/users.types";
import { UserModel, CredentialModel } from "../config/dataSource";
import User from "../entities/User";

//TRAER USUARIOS
export const getAllUserService = async (): Promise<User[]> => {
  return await UserModel.find();
};

//TRAER USUARIOS POR ID
export const getUserByIdService = async (id: number): Promise<User | null> => {
  const result = await UserModel.findOneBy({ id });

  return result;
};

//CREAR USUARIOS
export const createUserService = async (newUser: UserDTO) => {
  const { email, birthdate, nDni, username, password } = newUser;

  // console.log("Service funcionando");

  const isUserExist = await UserModel.findOne({
    where: [{ email }, { nDni }, { username }],
  });

  if (isUserExist) {
    return undefined;
  }

  // 👇 AQUI É O LUGAR CERTO

  const credentialExists = await CredentialModel.findOne({
    where: { username },
  });

  if (credentialExists) {
    throw new Error("Credential already exists");
  }

  const credential = CredentialModel.create({
    username,
    password,
  });

  await CredentialModel.save(credential);

  const user = UserModel.create({
    username,
    email,
    birthdate,
    nDni,
    credential,
  });

  await UserModel.save(user);

  return user;
};

export const validateUserService = async (
  credential: UserDTO,
): Promise<User | undefined> => {
  const { email } = credential;

  const user = await UserModel.findOne({
    where: {
      email,
    },
    relations: {
      credential: true,
    },
  });

  return user || undefined;
};

export const deleteUserService = async (id: number): Promise<boolean> => {
  const result = await UserModel.delete(id);

  return result.affected !== 0;
};
