"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dataSource_1 = require("../config/dataSource");
const CredentialRepository = dataSource_1.AppDataSource.getRepository("Credential");
exports.default = CredentialRepository;
