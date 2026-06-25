import { CredentialDTO } from "../types/credentials.type";
import CredentialRepository from "../repositories/CredentialRepository";
import Credential from "../entities/Credential";

export const credentialsService = async (
  credential: CredentialDTO,
): Promise<number | undefined> => {

  const newCredential: Credential = CredentialRepository.create({
    username: credential.username,
    password: credential.password,
  });
  
  await CredentialRepository.save(newCredential);

  return newCredential.id;

  };


