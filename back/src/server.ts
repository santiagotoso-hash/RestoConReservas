import "dotenv/config";

import cors from "cors";
import express from "express";
import morgan from "morgan";
import router from "./routes/routes"; // ← aquí arriba

const server = express();

server.use((req, res, next) => {
  // console.log("REQUEST LLEGÓ:", req.method, req.url);
  next();
});

server.use(cors());
server.use(morgan("dev"));
server.use(express.json());
server.use("/uploads", express.static("uploads")); // Sirve archivos estáticos desde la carpeta "uploads"

server.use(router);

export default server;
