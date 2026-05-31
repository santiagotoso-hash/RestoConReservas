type reservationStatus = "active" | "cancelled";

export interface Reservation {
  id: number;
  date: Date; // YYYY-MM-DD
  time: string; // HH:mm
  userId: number;
  status: reservationStatus;
}

export default Reservation;
