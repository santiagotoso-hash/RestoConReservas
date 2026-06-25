import { Request, Response } from "express";
import Reservation from "../entities/Reservation";
import ReservationRepository from "../repositories/ReservationRepository";
import UserRepository from "../repositories/UserRepository";
import { log } from "node:console";

//GET TODAS LAS RESERVAS
export const getAllReservationsService = async (): Promise<Reservation[]> => {
  return await ReservationRepository.find();
};

// GET RESERVA POR ID
export const getReservationByIdService = async (
  id: number,
): Promise<Reservation | null> => {
  return ReservationRepository.findOneBy({ id });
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
  const user = await UserRepository.findOneBy({
    id: userId,
  });
  if (!user) {
    throw new Error("User not found");
  }

  const existingReservation = await ReservationRepository.findOne({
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
    throw new Error(
      "This user already has a reservation for this date and time",
    );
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

// CANCELAR RESERVA

export const cancelReservationService = async (
  id: number,
): Promise<Reservation | null> => {
  const reservation = await ReservationRepository.findOneBy({ id });
  console.log("teste");

  if (!reservation) {
    return null;
  }

  if (reservation.status === "cancelled") {
    throw new Error("La reserva ya se encuentra cancelada");
  }

  reservation.status = "cancelled";
  await ReservationRepository.save(reservation);
  return reservation;
};

export const getReservationsByUserIdService = async (
  userId: number,
): Promise<Reservation[]> => {
  return await ReservationRepository.find({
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