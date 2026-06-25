"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCredential = exports.validateCredentialService = exports.credentialsService = void 0;
const CredentialRepository_1 = __importDefault(require("../repositories/CredentialRepository"));
const credentialsService = async (credential) => {
    const newCredential = CredentialRepository_1.default.create(credential);
    await CredentialRepository_1.default.save(newCredential);
    return newCredential.id;
};
exports.credentialsService = credentialsService;
const validateCredentialService = async (credential) => {
    let resultado = undefined;
    return resultado;
};
exports.validateCredentialService = validateCredentialService;
const validateCredential = async (credential) => {
    const credentialFound = await CredentialRepository_1.default.findOne({
        where: {
            username: credential.username,
            password: credential.password,
        },
    });
    return credentialFound;
};
exports.validateCredential = validateCredential;
