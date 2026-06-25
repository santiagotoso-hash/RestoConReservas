export interface UserData {
  name: string;
  email: string;
  birthdate: Date; // ISO date string YYYY-MM-DD
  nDni: string; // número de documento
  profileImage?: string // ruta de la imagen de perfil, puede ser null
}

export interface UserDTO extends UserData {
  password: string;
}

export interface User extends UserData {
  id: number;
  credential: Credential;
}

export interface LoginDTO {
  email?: string;
  username?: string;
  password: string;
}
