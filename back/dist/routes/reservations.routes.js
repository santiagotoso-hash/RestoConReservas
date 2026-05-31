"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const reservations_controller_1 = require("../controllers/reservations.controller");
const reservationRoutes = (0, express_1.Router)();
// GET ALL APPOINTMENTS
reservationRoutes.get("/", reservations_controller_1.getAllReservations);
// CREATE APPOINTMENT
reservationRoutes.post("/", reservations_controller_1.createReservation);
// CREATE APPOINTMENT
reservationRoutes.post("/schedule", reservations_controller_1.createReservation);
// CANCEL APPOINTMENT
reservationRoutes.put("/cancel/:id", reservations_controller_1.cancelReservation);
// GET APPOINTMENT BY ID
reservationRoutes.get("/:id", reservations_controller_1.getReservationById);
exports.default = reservationRoutes;
