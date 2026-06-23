import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { JoinAttribute } from "typeorm/query-builder/JoinAttribute.js";
import Credential from "./Credential";
import Reservation from "./Reservation";

@Entity({ name: "users" }) // Nombre de la tabla en la base de datos
class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  birthdate: Date;

  @Column()
  nDni: string;

  @Column({  nullable: true})
profileImage: string;

  @OneToOne(() => Credential)
  @JoinColumn()
  credential: Credential;
  @OneToMany(() => Reservation, (reservation) => reservation.user)
  reservations: Reservation[];
  static credential: any;
}

export default User;

