"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const reservations_controller_1 = require("../controllers/reservations.controller");
const reservationRoutes = (0, express_1.Router)();
// GET ALL APPOINTMENTS
reservationRoutes.get("/", reservations_controller_1.getAllReservationConstroller);
// GET APPOINTMENTS by UserId
reservationRoutes.get("/user/:id", reservations_controller_1.getReservationByUserIdController);
// GET APPOINTMENTS by ID
reservationRoutes.get("/:id", reservations_controller_1.getReservationByIdController);
// CREATE APPOINTMENT
reservationRoutes.post("/schedule", reservations_controller_1.createReservationController);
// CANCEL APPOINTMENT
reservationRoutes.put("/cancel/:id", reservations_controller_1.cancelReservationController);
console.log("RESERVATION ROUTES LOADED");
exports.default = reservationRoutes;
//
