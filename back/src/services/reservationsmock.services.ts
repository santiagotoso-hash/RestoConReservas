import Reservation from "../entities/Reservation";
import { ReservationModel, UserModel } from "../config/dataSource";

// TRAER TODAS LAS RESERVAS
export const getAllReservationsService = async (): Promise<Reservation[]> => {
  return await ReservationModel.find({
    relations: {
      user: true,
    },
  });
};

// TRAER RESERVA POR ID
export const getReservationByIdService = async (
  id: number
): Promise<Reservation | null> => {
  return await ReservationModel.findOne({
    where: { id },
    relations: {
      user: true,
    },
  });
};

// AGENDAR TURNO
export const scheduleAppointmentService = async ({
  date,
  time,
  userId,
}: {
  date: Date;
  time: string;
  userId: number;
}): Promise<Reservation | null> => {
  const user = await UserModel.findOneBy({ id: userId });

  if (!user) {
    return null;
  }

  const reservation = ReservationModel.create({
    date,
    time,
    status: "active",
    user,
  });

  await ReservationModel.save(reservation);

  return reservation;
};

// CANCELAR TURNO
export const cancelReservationService = async (
  id: number
): Promise<number | null> => {
  const reservation = await ReservationModel.findOneBy({ id });

  if (!reservation || reservation.status === "cancelled") {
    return null;
  }

  reservation.status = "cancelled";

  await ReservationModel.save(reservation);

  return reservation.id;
};