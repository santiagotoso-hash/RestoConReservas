import { Request, Response } from "express";

import {
  getAllReservationsService,
  getReservationByIdService,
  scheduleReservationService,
  cancelReservationService,
  getReservationsByUserIdService
} from "../services/reservations.services";

export const getAllReservationConstroller = async (
  req: Request,
  res: Response,
) => {
  try {
    const result = await getAllReservationsService();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

export const getReservationByIdController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { id } = req.params;
    const result = await getReservationByIdService(Number(id));

    if (result) {
      return res.status(200).json(result);
    } else {
      return res.status(404).json({ message: "Reservation not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

export const createReservationController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { userId, date, time } = req.body;
    const result = await scheduleReservationService({ date, time, userId });

    return res.status(201).json(result);
  } catch (error) {
    console.log("ERROR CONTROLLER:", error);

    if (error instanceof Error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const cancelReservationController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { id } = req.params;
    console.log("test");

    const result = await cancelReservationService(Number(id));
    if (result) {
      return res
        .status(200)
        .json({ message: "Reservation cancelled successfully" });
    } else {
      return res.status(404).json({ message: "Reservation not found" });
    }
  } catch (error) {
    if (error instanceof Error && error.message === "La reserva ya se encuentra cancelada") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: error instanceof Error ? error.message : error });
  }
};

export const getReservationByUserIdController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { id } = req.params;

    console.log("USER ID:", id);
    console.log("🔥 USER CONTROLLER EJECUTADO");

    const result = await getReservationsByUserIdService(Number(id));

    return res.status(200).json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error });
  }
};