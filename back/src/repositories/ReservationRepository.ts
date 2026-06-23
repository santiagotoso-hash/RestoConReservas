import { AppDataSource } from "../config/dataSource";
import  Reservation  from "../entities/Reservation";

const ReservationRepository = AppDataSource.getRepository<Reservation>("Reservation");

export default ReservationRepository;
