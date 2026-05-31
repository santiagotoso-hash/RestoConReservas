export interface CredentialDTO {
  username: string;
  password: string;
}

export interface Credential extends CredentialDTO {
  id: number;
}


export default Credential;
