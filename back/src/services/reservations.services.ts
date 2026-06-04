import { Request, Response } from "express";
import { ReservationModel, UserModel } from "../config/dataSource";
import Reservation from "../entities/Reservation";

//GET TODAS LAS RESERVAS
export const getAllReservationsService = async (): Promise<Reservation[]> => {
  return await ReservationModel.find();
};

// GET RESERVA POR ID
export const getReservationByIdService = async (
  id: number,
): Promise<Reservation | null> => {
  return ReservationModel.findOneBy({ id });
};

// AGENDAR RESERVA
export const scheduleReservationService = async ({
  date,
  time,
  userId,
}: {
  date: Date;
  time: string;
  userId: number;
}): Promise<Reservation | null> => {
  const user = await UserModel.findOneBy({
    id: userId,
  });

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

// CANCELAR RESERVA

export const cancelReservationService = async (
  id: number,
): Promise<Reservation | null> => {
  const reservation = await ReservationModel.findOneBy({ id });

  if (!reservation || reservation.status === "cancelled") {
    return null;
  }

  reservation.status = "cancelled";
  await ReservationModel.save(reservation);
  return reservation;
};
