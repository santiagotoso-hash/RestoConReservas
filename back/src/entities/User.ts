import {
  Entity,
  Column,
  PrimaryColumn,
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { JoinAttribute } from "typeorm/query-builder/JoinAttribute.js";
import Credential from "./Credential";
import Reservation from "./Reservation";

@Entity({ name: "users" })
class User {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  username: string;
  @Column()
  email: string;
  @Column()
  birthdate: Date;
  @Column()
  nDni: string;
  @OneToOne(() => Credential)
  @JoinColumn()
  credential: Credential;
  @OneToMany(() => Reservation, (reservation) => reservation.user)
  reservations: Reservation[];
}


export default User;
