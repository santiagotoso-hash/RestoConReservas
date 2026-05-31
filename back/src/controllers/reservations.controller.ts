import { Request, Response } from "express";
import reservationsMocks from "../__mocks__/reservations.mock";
import {
  getAllReservationsService,
  getReservationByIdService,
  scheduleAppointmentService,
  cancelReservationService,
} from "../services/reservations.services";

const reservations: any[] = [];

export const getAllReservationConstroller = (req: Request, res: Response) => {
  try {
    const result = getAllReservationsService();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

export const getReservationByIdController = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = getReservationByIdService(Number(id));

    if (result) {
      res.status(200).json(result);
    } else {
      res.status(404).json({ message: "Reservation not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

export const createReservationController = (req: Request, res: Response) => {
  try {
    const { userId, date, time } = req.body;
    const result = scheduleAppointmentService({ date, time, userId });

    if (result) {
      res.status(201).json(result);
    } else {
      res.status(409).json({ message: "Reservation already scheduled" });
    }
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

export const cancelReservationController = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = cancelReservationService(Number(id));
    if (result) {
      res.status(200).json(result);
    } else {
      res.status(404).json({ message: "Reservation not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error });
  }
};
