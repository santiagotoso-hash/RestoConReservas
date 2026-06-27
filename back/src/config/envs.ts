import "dotenv/config";

export const PORT = process.env.PORT || 3100;

//POSTGRESQL
export const DB_NAME = process.env.DB_NAME || "henry_food";
export const DB_USER = process.env.DB_USER || "postgres";
export const DB_PASSWORD = process.env.DB_PASSWORD 
export const DB_HOST = process.env.DB_HOST || "localhost";
export const DB_PORT = Number(process.env.DB_PORT) || 5432;

// "Valen3004@";