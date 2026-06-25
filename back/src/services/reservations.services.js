"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReservationsByUserIdService = exports.cancelReservationService = exports.scheduleReservationService = exports.getReservationByIdService = exports.getAllReservationsService = void 0;
const ReservationRepository_1 = __importDefault(require("../repositories/ReservationRepository"));
const UserRepository_1 = __importDefault(require("../repositories/UserRepository"));
//GET TODAS LAS RESERVAS
const getAllReservationsService = async () => {
    return await ReservationRepository_1.default.find();
};
exports.getAllReservationsService = getAllReservationsService;
// GET RESERVA POR ID
const getReservationByIdService = async (id) => {
    return ReservationRepository_1.default.findOneBy({ id });
};
exports.getReservationByIdService = getReservationByIdService;
// AGENDAR RESERVA
const scheduleReservationService = async ({ date, time, userId, }) => {
    const user = await UserRepository_1.default.findOneBy({
        id: userId,
    });
    if (!user) {
        throw new Error("User not found");
    }
    const existingReservation = await ReservationRepository_1.default.findOne({
        where: {
            date,
            time,
            user: {
                id: userId,
            },
        },
        relations: {
            user: true,
        },
    });
    if (existingReservation) {
        throw new Error("This user already has a reservation for this date and time");
    }
    const reservation = ReservationRepository_1.default.create({
        date,
        time,
        status: "active",
        user,
    });
    await ReservationRepository_1.default.save(reservation);
    return reservation;
};
exports.scheduleReservationService = scheduleReservationService;
// CANCELAR RESERVA
const cancelReservationService = async (id) => {
    const reservation = await ReservationRepository_1.default.findOneBy({ id });
    console.log("teste");
    if (!reservation) {
        return null;
    }
    if (reservation.status === "cancelled") {
        throw new Error("La reserva ya se encuentra cancelada");
    }
    reservation.status = "cancelled";
    await ReservationRepository_1.default.save(reservation);
    return reservation;
};
exports.cancelReservationService = cancelReservationService;
const getReservationsByUserIdService = async (userId) => {
    return await ReservationRepository_1.default.find({
        where: {
            user: {
                id: userId,
            },
        },
        relations: {
            user: true,
        },
    });
    console.log("🔥 USER SERVICE EJECUTADO", userId);
};
exports.getReservationsByUserIdService = getReservationsByUserIdService;
