import { CredentialDTO } from "../types/credentials.type";
import Credential from "../entities/Credential";
import CredentialRepository from "../repositories/CredentialRepository";

export const credentialsService = async (
  credential: CredentialDTO,
): Promise<number> => {
  const newCredential = CredentialRepository.create(credential);

  await CredentialRepository.save(newCredential);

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
  const credentialFound = await CredentialRepository.findOne({
    where: {
      username: credential.username,
      password: credential.password,
    },
  });

  return credentialFound;
};
