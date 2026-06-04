import { DataSource } from "typeorm";
import { PORT, DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT } from "./envs";
import User from "../entities/User";
import Credential from "../entities/Credential";
import Reservation from "../entities/Reservation";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: DB_HOST,
  port: DB_PORT,
  username: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  synchronize: true,
  logging: false,
  entities: [User, Credential, Reservation],
  subscribers: [],
  migrations: [],
});

export const CredentialModel = AppDataSource.getRepository(Credential);
export const UserModel = AppDataSource.getRepository(User);
export const ReservationModel = AppDataSource.getRepository(Reservation);
