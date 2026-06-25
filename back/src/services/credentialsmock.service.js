"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCredentialService = exports.credentialsService = void 0;
const credentials_mock_1 = __importDefault(require("../__mocks__/credentials.mock"));
const credentialsService = (credential) => {
    let resultado = undefined;
    const newCredential = {
        id: credentials_mock_1.default.length + 1,
        ...credential,
    };
    credentials_mock_1.default.push(newCredential);
    resultado = newCredential.id;
    // Genera un nuevo ID basado en la longitud actual del array
    return resultado;
};
exports.credentialsService = credentialsService;
const validateCredentialService = (credential) => {
    let resultado = undefined;
    const credentialFound = credentials_mock_1.default.find((c) => c.username === credential.username && c.password === credential.password);
    if (credentialFound) {
        resultado = credentialFound.id;
    }
    return resultado;
};
exports.validateCredentialService = validateCredentialService;
