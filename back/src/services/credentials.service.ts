import { CredentialModel } from "../config/dataSource";
import { CredentialDTO } from "../types/credentials.type";
import Credential from "../entities/Credential";

export const credentialsService = async (
  credential: CredentialDTO,
): Promise<number> => {
  const newCredential = CredentialModel.create(credential);

  await CredentialModel.save(newCredential);

  return newCredential.id;
};

export const validateCredentialService = async (
  credential: CredentialDTO,
): Promise<number | undefined> => {
  let resultado: number | undefined = undefined;
  return resultado;
};

export const validateCredential = async (
  credential: CredentialDTO,
): Promise<Credential | null> => {
  const credentialFound = await CredentialModel.findOne({
    where: {
      username: credential.username,
      password: credential.password,
    },
  });

  return credentialFound;
};
