import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";

@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  userId!: number;

  @Column({ type: 'date' })
  date!: string;

  @Column({ type: 'time' })
  time!: string;


  @Column({ length: 50, nullable: true })
  especialidad?: string;

  @Column({ length: 100, nullable: true })
  profesional?: string;

  @Column({ length: 20, nullable: true })
  status?: string;

  @ManyToOne('User', 'appointments')
  user!: any;
}
