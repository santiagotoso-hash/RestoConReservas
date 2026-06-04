import { CredentialDTO } from "../types/credentials.type";
import { CredentialModel } from "../config/dataSource";
import Credential from "../entities/Credential";

export const credentialsService = async (
  credential: CredentialDTO,
): Promise<number | undefined> => {

  const newCredential: Credential = CredentialModel.create({
    username: credential.username,
    password: credential.password,
  });
  
  await CredentialModel.save(newCredential);

  return newCredential.id;

  };


