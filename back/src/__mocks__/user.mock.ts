import { UserData, UserDTO, User } from "../types/users.types";

export const usersMocks: User[] = [
  {
    id: 1,
    username: "Santiago Toso",
    email: "santiago.toso@example.com",
    birthdate: new Date("1990-04-15"),
    nDni: "24356789",
    credentialsId: 101,
  },
  {
    id: 2,
    username: "María Pérez",
    email: "maria.perez@example.com",
    birthdate: new Date("1985-11-03"),
    nDni: "30511222",
    credentialsId: 102,
  },
  {
    id: 3,
    username: "Carlos Gómez",
    email: "carlos.gomez@example.com",
    birthdate: new Date("1998-07-21"),
    nDni: "40199877",
    credentialsId: 103,
  },
];

export default usersMocks;
