import { Request, Response } from "express";

import {
  getAllReservationsService,
  getReservationByIdService,
  scheduleReservationService,
  cancelReservationService,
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

    if (result) {
      return res.status(201).json(result);
    } else {
      return res.status(409).json({ message: "Reservation already scheduled" });
    }
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

export const cancelReservationController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { id } = req.params;
    const result = await cancelReservationService(Number(id));
    if (result) {
      return res
        .status(200)
        .json({ message: "Reservation cancelled successfully" });
    } else {
      return res.status(404).json({ message: "Reservation not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};
