import { PORT } from "./config/envs";
import server from "./server";
import { AppDataSource } from "./config/dataSource";
import "reflect-metadata";

//INICIALIZA BASE DE DATOS Y SERVIDOR
AppDataSource.initialize().then((res) => {
  console.log("Database connected");

  // const app = server.listen(PORT, () => {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
