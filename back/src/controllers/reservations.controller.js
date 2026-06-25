"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReservationByUserIdController = exports.cancelReservationController = exports.createReservationController = exports.getReservationByIdController = exports.getAllReservationConstroller = void 0;
const reservations_services_1 = require("../services/reservations.services");
const getAllReservationConstroller = async (req, res) => {
    try {
        const result = await (0, reservations_services_1.getAllReservationsService)();
        return res.status(200).json(result);
    }
    catch (error) {
        return res.status(500).json({ message: error });
    }
};
exports.getAllReservationConstroller = getAllReservationConstroller;
const getReservationByIdController = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await (0, reservations_services_1.getReservationByIdService)(Number(id));
        if (result) {
            return res.status(200).json(result);
        }
        else {
            return res.status(404).json({ message: "Reservation not found" });
        }
    }
    catch (error) {
        return res.status(500).json({ message: error });
    }
};
exports.getReservationByIdController = getReservationByIdController;
const createReservationController = async (req, res) => {
    try {
        const { userId, date, time } = req.body;
        const result = await (0, reservations_services_1.scheduleReservationService)({ date, time, userId });
        return res.status(201).json(result);
    }
    catch (error) {
        console.log("ERROR CONTROLLER:", error);
        if (error instanceof Error) {
            return res.status(400).json({
                message: error.message,
            });
        }
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};
exports.createReservationController = createReservationController;
const cancelReservationController = async (req, res) => {
    try {
        const { id } = req.params;
        console.log("test");
        const result = await (0, reservations_services_1.cancelReservationService)(Number(id));
        if (result) {
            return res
                .status(200)
                .json({ message: "Reservation cancelled successfully" });
        }
        else {
            return res.status(404).json({ message: "Reservation not found" });
        }
    }
    catch (error) {
        if (error instanceof Error && error.message === "La reserva ya se encuentra cancelada") {
            return res.status(400).json({ message: error.message });
        }
        return res.status(500).json({ message: error instanceof Error ? error.message : error });
    }
};
exports.cancelReservationController = cancelReservationController;
const getReservationByUserIdController = async (req, res) => {
    try {
        const { id } = req.params;
        console.log("USER ID:", id);
        console.log("🔥 USER CONTROLLER EJECUTADO");
        const result = await (0, reservations_services_1.getReservationsByUserIdService)(Number(id));
        return res.status(200).json(result);
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: error });
    }
};
exports.getReservationByUserIdController = getReservationByUserIdController;
