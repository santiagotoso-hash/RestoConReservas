import { Credential, CredentialDTO } from "../types/credentials.type";
import credentialsMocks from "../__mocks__/credentials.mock";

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

  return resultado;
};



