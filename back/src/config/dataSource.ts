import { DataSource } from "typeorm";
import { DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT } from "./envs";
import User from "../entities/User";
import Credential from "../entities/Credential";
import Reservation from "../entities/Reservation";
import Pruebas from "../entities/Pruebas";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: DB_HOST,
  port: DB_PORT,
  username: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  synchronize: true,
  // dropSchema: true, //SE BORRAN LOS DATOS CADA VEZ QUE REINICIO LA APP, SOLO PARA DESARROLLO, NUNCA EN PRODUCCIÓN
  logging: false,
  entities: [User, Credential, Reservation, Pruebas],
  subscribers: [],
  migrations: [],
});
