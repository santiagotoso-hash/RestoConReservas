import credentialsMocks from "../__mocks__/credentials.mock";
import { Credential, CredentialDTO } from "../types/credentials.type";

export const credentialsService = (
  credential: CredentialDTO,
): number | undefined => {
  let resultado: number | undefined = undefined;

  const newCredential: Credential = {
    id: credentialsMocks.length + 1,
    ...credential,
  };

  credentialsMocks.push(newCredential);
  resultado = newCredential.id;
  // Genera un nuevo ID basado en la longitud actual del array
  return resultado;
};

export const validateCredentialService = (
  credential: CredentialDTO,
):number | undefined => {
  let resultado: number | undefined = undefined;

  const credentialFound = credentialsMocks.find(
    (c) => c.username === credential.username && c.password === credential.password
  );  
  if (credentialFound) {
    resultado = credentialFound.id;
  } 

  return resultado;
};
