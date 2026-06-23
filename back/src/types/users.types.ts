import { Entity, Column } from "typeorm";

export interface UserData {
  // name: string;
  email: string;
  birthdate: Date; // ISO date string YYYY-MM-DD
  nDni: string; // número de documento
  profileImage?: string; // ruta de la imagen de perfil, opcional
}

export interface UserDTO extends UserData {
  username: string;
  password: string;
}

export interface User extends UserData {
  id: number;
  credentialsId: number;
}
