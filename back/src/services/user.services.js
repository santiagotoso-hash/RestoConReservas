"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUserService = exports.updateUserService = exports.validateUserService = exports.createUserService = exports.getUserByNameService = exports.getUserByIdService = exports.getAllUserService = void 0;
const console_1 = require("console");
const UserRepository_1 = __importDefault(require("../repositories/UserRepository"));
const CredentialRepository_1 = __importDefault(require("../repositories/CredentialRepository"));
//TRAER USUARIOS
const getAllUserService = async () => {
    return await UserRepository_1.default.find({
        relations: {
            reservations: true,
            // credential: true,  //MUESTRA LA CREDENCIAL CUANDO TRAIGO LOS USUARIOS, SI LO DEJO COMENTADO NO ME MUESTRA LA CREDENCIAL, SOLO LOS DATOS DEL USUARIO
        },
    });
};
exports.getAllUserService = getAllUserService;
// SI NO VINCULO EL APPSOURCE AL USER EN EL DATASOURCE, LO LLAMO DIRECTO ACA
// export const getAllUserService = async () => {
//   const users = await AppDataSource.getRepository(User).find();
//   return users;
// };
//TRAER USUARIOS POR ID
const getUserByIdService = async (id) => {
    const result = await UserRepository_1.default.findById(id);
    return result;
};
exports.getUserByIdService = getUserByIdService;
//TRAER USUARIOS POR NAME
const getUserByNameService = async (name) => {
    const result = await UserRepository_1.default.findOneBy({ username: name });
    return result;
};
exports.getUserByNameService = getUserByNameService;
//CREAR USUARIOS
const createUserService = async (newUser) => {
    const { email, birthdate, nDni, username, password, profileImage } = newUser;
    const isUserExist = await UserRepository_1.default.findOne({
        where: [{ email }, { nDni }, { username }],
    });
    if (isUserExist) {
        return undefined;
    }
    const credentialExists = await CredentialRepository_1.default.findOne({
        where: { username },
    });
    if (credentialExists) {
        throw new Error("Credential already exists");
    }
    const credential = CredentialRepository_1.default.create({
        username,
        password,
    });
    await CredentialRepository_1.default.save(credential);
    const user = UserRepository_1.default.create({
        username,
        email,
        birthdate,
        nDni,
        credential,
        profileImage,
    });
    await UserRepository_1.default.save(user);
    return user;
};
exports.createUserService = createUserService;
//VALIDAR USUARIOS Y PASSWORD
const validateUserService = async (credential) => {
    const { email, username, password } = credential;
    if (!email && !username) {
        return undefined;
    }
    const user = await UserRepository_1.default.findOne({
        where: [
            { email: email || "" },
            { username: username || "" }
        ],
        relations: {
            credential: true,
        },
    });
    // console.log("EMAIL RECIBIDO:", email);
    // console.log("PASSWORD RECIBIDO:", password);
    // console.log("USER ENCONTRADO:", user);
    if (!user) {
        return undefined;
    }
    if (user.credential.password !== password) {
        return undefined;
    }
    return user;
};
exports.validateUserService = validateUserService;
// UPDATE USUARIOS
const updateUserService = async (id, updatedData) => {
    const user = await UserRepository_1.default.findOneBy({ id });
    if (!user) {
        return undefined;
    }
    Object.assign(user, updatedData);
    await UserRepository_1.default.save(user);
    return user;
};
exports.updateUserService = updateUserService;
//DELETE USUARIOS
const deleteUserService = async (id) => {
    try {
        const user = await UserRepository_1.default.findOne({
            where: { id },
            relations: {
                credential: true,
            },
        });
        (0, console_1.log)("USER ENCONTRADO PARA ELIMINAR:", user);
        if (!user) {
            return false;
        }
        const result = await UserRepository_1.default.delete(id);
        console.log("ELIMINANDO USER:", id);
        await CredentialRepository_1.default.delete(user.credential.id);
        console.log("ELIMINANDO CREDENTIAL:", user.credential.id);
        return result.affected !== 0;
    }
    catch (error) {
        console.error("Error al eliminar el usuario:", error);
        return false;
    }
};
exports.deleteUserService = deleteUserService;
