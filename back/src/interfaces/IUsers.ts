export interface UserData {
  name: string;
  email: string;
  birthdate: Date; // ISO date string YYYY-MM-DD
  nDni: string; // número de documento
}

export interface UserDTO extends UserData {
  password: string;
}

export interface User extends UserData {
  id: number;
  credential: Credential;
}
