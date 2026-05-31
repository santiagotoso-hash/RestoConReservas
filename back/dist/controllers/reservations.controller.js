"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelReservation = exports.createReservation = exports.getReservationById = exports.getAllReservations = void 0;
const reservations = [];
const getAllReservations = (req, res) => {
    res.status(200).json(reservations);
};
exports.getAllReservations = getAllReservations;
const getReservationById = (req, res) => {
    const { id } = req.params;
    res.status(200).json({ message: `Get reservation by id ${id}` });
};
exports.getReservationById = getReservationById;
const createReservation = (req, res) => {
    console.log("NEW VERSION");
    const newReservation = req.body;
    reservations.push(newReservation);
    res.status(201).json({
        message: "Reservation created",
        reservation: newReservation,
    });
};
exports.createReservation = createReservation;
const cancelReservation = (req, res) => {
    res.status(200).json({ message: "Cancelled reservation" });
};
exports.cancelReservation = cancelReservation;
