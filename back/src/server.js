"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const morgan_1 = __importDefault(require("morgan"));
const routes_1 = __importDefault(require("./routes/routes")); // ← aquí arriba
const server = (0, express_1.default)();
server.use((req, res, next) => {
    // console.log("REQUEST LLEGÓ:", req.method, req.url);
    next();
});
server.use((0, cors_1.default)());
server.use((0, morgan_1.default)("dev"));
server.use(express_1.default.json());
server.use("/uploads", express_1.default.static("uploads")); // Sirve archivos estáticos desde la carpeta "uploads"
server.use(routes_1.default);
exports.default = server;
