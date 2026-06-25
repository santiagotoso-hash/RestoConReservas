"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reservationsMocks = void 0;
exports.reservationsMocks = [
    {
        id: 1,
        date: new Date("2026-06-01"),
        time: "14:00",
        userId: 1,
        status: "active",
    },
    {
        id: 2,
        date: new Date("2026-06-03"),
        time: "09:30",
        userId: 2,
        status: "cancelled",
    },
    {
        id: 3,
        date: new Date("2026-06-10"),
        time: "18:15",
        userId: 3,
        status: "active",
    },
];
exports.default = exports.reservationsMocks;
