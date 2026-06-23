import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";


@Entity({ name: "pruebas" })
class Pruebas {  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  date: Date; // YYYY-MM-DD
  @Column()
  time: string; // HH:mm
  @Column({ default: "active" })
  status: string;
}


export default Pruebas;