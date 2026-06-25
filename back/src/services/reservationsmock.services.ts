import Reservation from "../entities/Reservation";
import ReservationRepository from "../repositories/ReservationRepository";
import UserRepository from "../repositories/UserRepository";

// TRAER TODAS LAS RESERVAS
export const getAllReservationsService = async (): Promise<Reservation[]> => {
  return await ReservationRepository.find({
    relations: {
      user: true,
    },
  });
};

// TRAER RESERVA POR ID
export const getReservationByIdService = async (
  id: number
): Promise<Reservation | null> => {
  return await ReservationRepository.findOne({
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
  const user = await UserRepository.findOneBy({ id: userId });

  if (!user) {
    return null;
  }

  const reservation = ReservationRepository.create({
    date,
    time,
    status: "active",
    user,
  });

  await ReservationRepository.save(reservation);

  return reservation;
};

// CANCELAR TURNO
export const cancelReservationService = async (
  id: number
): Promise<number | null> => {
  const reservation = await ReservationRepository.findOneBy({ id });

  if (!reservation || reservation.status === "cancelled") {
    return null;
  }

  reservation.status = "cancelled";

  await ReservationRepository.save(reservation);

  return reservation.id;
};