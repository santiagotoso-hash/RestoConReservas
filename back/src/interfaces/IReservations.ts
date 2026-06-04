export type ReservationStatus = "active" | "cancelled";

export interface Reservation {
  id: number;
  date: Date; // YYYY-MM-DD
  time: string; // HH:mm
  userId: number;
  status: ReservationStatus;
}
