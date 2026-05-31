import { Reservation } from "../types/reservations.type";

export interface ReservationMock {
  id: number;
  date: Date; // ISO date string YYYY-MM-DD
  time: string; // HH:mm format
  userId: number;
  status: "active" | "cancelled";
}

export const reservationsMocks: ReservationMock[] = [
  {
    id: 1,
    date: new Date("2026-06-01"),
    time: "14:00",
    userId: 1,
    status: "active",
  },
  {
    id: 2,
    date: new Date ("2026-06-03"),
    time: "09:30",
    userId: 2,
    status: "cancelled",
  },
  {
    id: 3,
    date: new Date ("2026-06-10"),
    time: "18:15",
    userId: 3,
    status: "active",
  },
];

export default reservationsMocks;
