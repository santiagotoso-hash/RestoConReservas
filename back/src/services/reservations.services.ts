import { Request, Response } from "express";
import reservationsMocks from "../__mocks__/reservations.mock";
import { Reservation } from "../types/reservations.type";

export const getAllReservationsService = (): Reservation[] => {
  let result: Reservation[] = [];
  result = reservationsMocks;
  return result;
};

export const getReservationByIdService = (
  id: number,
): Reservation | undefined => {
  const result: Reservation | undefined = reservationsMocks.find(
    (reservation) => reservation.id === id,
  );
  return result;
};

// COMO LO HICE YO
// export const getAllReservationsService = (req: Request, res: Response) => {
//   try {
// const result = reservationsMocks;
// res.status(200).json(result);
//   } catch (error) {
// res.status(500).json({ message: error });
//   };
// };
//

export const scheduleAppointmentService = ({
  date,
  time,
  userId,
}: {
  date: Date;
  time: string;
  userId: number;
}) => {
  let result = null;

  const newReservation: Reservation = {
    date,
    time,
    id: reservationsMocks.length + 1,
    userId,
    status: "active",
  };
  reservationsMocks.push(newReservation);
  result = newReservation;
  return result;
};

export const cancelReservationService = (id: number) => {
  let result = null;
  const reservationIndex = reservationsMocks.findIndex(
    (reservation) => reservation.id === id,
  );

  if (
    reservationIndex !== -1 &&
    reservationsMocks[reservationIndex].status === "active"
  ) {
    reservationsMocks[reservationIndex].status = "cancelled";
    result = reservationsMocks[reservationIndex].id;
  }

  return result;
};
