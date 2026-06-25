"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dataSource_1 = require("../config/dataSource");
const User_1 = __importDefault(require("../entities/User"));
const UserRepository = dataSource_1.AppDataSource.getRepository(User_1.default).extend({
    async findById(id) {
        console.log("🔥 UserRepository.findById called with id:", id);
        const user = await this.findOne({
            where: { id },
            relations: {
                reservations: true,
            },
        });
        console.log("🔥 User found with reservations:", user);
        return user;
    },
});
exports.default = UserRepository;
