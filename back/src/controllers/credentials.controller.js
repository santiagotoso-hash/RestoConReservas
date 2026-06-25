"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.credentialsService = void 0;
const CredentialRepository_1 = __importDefault(require("../repositories/CredentialRepository"));
const credentialsService = async (credential) => {
    const newCredential = CredentialRepository_1.default.create({
        username: credential.username,
        password: credential.password,
    });
    await CredentialRepository_1.default.save(newCredential);
    return newCredential.id;
};
exports.credentialsService = credentialsService;
