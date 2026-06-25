"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dataSource_1 = require("../config/dataSource");
const ReservationRepository = dataSource_1.AppDataSource.getRepository("Reservation");
exports.default = ReservationRepository;
