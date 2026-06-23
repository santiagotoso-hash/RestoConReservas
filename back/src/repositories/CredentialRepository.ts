import { AppDataSource } from "../config/dataSource";
import  Credential  from "../entities/Credential";

const CredentialRepository = AppDataSource.getRepository<Credential>("Credential");

export default CredentialRepository;