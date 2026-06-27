"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DB_PORT =
  exports.DB_HOST =
  exports.DB_PASSWORD =
  exports.DB_USER =
  exports.DB_NAME =
  exports.PORT =
    void 0;
require("dotenv/config");
exports.PORT = process.env.PORT || 3100;
//POSTGRESQL
exports.DB_NAME = process.env.DB_NAME || "henry_food";
exports.DB_USER = process.env.DB_USER || "postgres";
exports.DB_PASSWORD = process.env.DB_PASSWORD;
exports.DB_HOST = process.env.DB_HOST || "localhost";
exports.DB_PORT = Number(process.env.DB_PORT) | 5432;

// "Valen3004@";
