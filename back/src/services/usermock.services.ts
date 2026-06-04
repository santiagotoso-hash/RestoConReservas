import { usersMocks } from "../__mocks__/user.mock";
import { User, UserDTO } from "../types/users.types";
import { credentialsService } from "./credentials.service";

export const getAllUserService = () => {
  return usersMocks;
};

export const getUserByIdService = (id: number): User | undefined => {
  const result = usersMocks.find((user) => user.id === id);

  return result;
};

export const createUserService = (newUser: UserDTO): User | undefined => {
  const { name, email, birthdate, nDni, password } = newUser;

  const isUserExist = usersMocks.find(
    (user) => user.email === email || user.nDni === nDni,
  );

  if (isUserExist) {
    return undefined;
  }

  const newUserId = credentialsService({
    username: email,
    password,
  });

  if (!newUserId) {
    return undefined;
  }

  const newUserCreated: User = {
    id: usersMocks.length + 1,
    name,
    birthdate,
    email,
    nDni,
    credentialsId: newUserId,
  };

  usersMocks.push(newUserCreated);

  return newUserCreated;
};
