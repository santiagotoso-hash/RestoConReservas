import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import User from "./User";

@Entity({ name: "reservations" })
class Reservation {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  date: Date; // YYYY-MM-DD
  @Column()
  time: string; // HH:mm
  @Column({ default: "active" })
  status: string;
  @ManyToOne(() => User, (user) => user.reservations)
  user: User;
}

export default Reservation;
