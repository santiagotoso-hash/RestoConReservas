"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelReservationService = exports.scheduleAppointmentService = exports.getReservationByIdService = exports.getAllReservationsService = void 0;
const ReservationRepository_1 = __importDefault(require("../repositories/ReservationRepository"));
const UserRepository_1 = __importDefault(require("../repositories/UserRepository"));
// TRAER TODAS LAS RESERVAS
const getAllReservationsService = async () => {
    return await ReservationRepository_1.default.find({
        relations: {
            user: true,
        },
    });
};
exports.getAllReservationsService = getAllReservationsService;
// TRAER RESERVA POR ID
const getReservationByIdService = async (id) => {
    return await ReservationRepository_1.default.findOne({
        where: { id },
        relations: {
            user: true,
        },
    });
};
exports.getReservationByIdService = getReservationByIdService;
// AGENDAR TURNO
const scheduleAppointmentService = async ({ date, time, userId, }) => {
    const user = await UserRepository_1.default.findOneBy({ id: userId });
    if (!user) {
        return null;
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
exports.scheduleAppointmentService = scheduleAppointmentService;
// CANCELAR TURNO
const cancelReservationService = async (id) => {
    const reservation = await ReservationRepository_1.default.findOneBy({ id });
    if (!reservation || reservation.status === "cancelled") {
        return null;
    }
    reservation.status = "cancelled";
    await ReservationRepository_1.default.save(reservation);
    return reservation.id;
};
exports.cancelReservationService = cancelReservationService;
