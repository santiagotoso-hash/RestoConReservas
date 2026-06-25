"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserService = exports.getUserByIdService = exports.getAllUserService = void 0;
const user_mock_1 = require("../__mocks__/user.mock");
const credentials_service_1 = require("./credentials.service");
const getAllUserService = () => {
    return user_mock_1.usersMocks;
};
exports.getAllUserService = getAllUserService;
const getUserByIdService = (id) => {
    const result = user_mock_1.usersMocks.find((user) => user.id === id);
    return result;
};
exports.getUserByIdService = getUserByIdService;
const createUserService = async (newUser) => {
    const { username, email, birthdate, nDni, password } = newUser;
    const isUserExist = user_mock_1.usersMocks.find((user) => user.email === email || user.nDni === nDni);
    if (isUserExist) {
        return undefined;
    }
    const newUserId = await (0, credentials_service_1.credentialsService)({
        username: email,
        password,
    });
    if (!newUserId) {
        return undefined;
    }
    const newUserCreated = {
        id: user_mock_1.usersMocks.length + 1,
        username,
        birthdate,
        email,
        nDni,
        credentialsId: newUserId,
    };
    user_mock_1.usersMocks.push(newUserCreated);
    return newUserCreated;
};
exports.createUserService = createUserService;
