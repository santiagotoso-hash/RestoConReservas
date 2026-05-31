"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_routes_1 = __importDefault(require("./user.routes"));
const credentials_routes_1 = __importDefault(require("./credentials.routes"));
const reservations_routes_1 = __importDefault(require("./reservations.routes"));
const router = (0, express_1.Router)();
router.use(user_routes_1.default);
router.use(credentials_routes_1.default);
router.use(reservations_routes_1.default);
exports.default = router;
