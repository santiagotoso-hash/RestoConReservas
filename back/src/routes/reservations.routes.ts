import { Router } from "express";

import {
  getAllReservationConstroller,
  getReservationByIdController,
  createReservationController,
  cancelReservationController,
  getReservationByUserIdController,
  // cancelReservation,
} from "../controllers/reservations.controller";

const reservationRoutes = Router();

// GET ALL APPOINTMENTS
reservationRoutes.get("/", getAllReservationConstroller);

// GET APPOINTMENTS by UserId
reservationRoutes.get("/user/:id", getReservationByUserIdController);
// // GET APPOINTMENTS by ID
// reservationRoutes.get("/:id", getReservationByIdController);

// CREATE APPOINTMENT
reservationRoutes.post("/schedule", createReservationController);

// CANCEL APPOINTMENT
reservationRoutes.put("/cancel/:id", cancelReservationController);
console.log("RESERVATION ROUTES LOADED");

export default reservationRoutes;
