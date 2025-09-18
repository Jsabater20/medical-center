import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany } from "typeorm";
import { Credential } from "./CredentialEntity.js";
import { Appointment } from "./AppointmentEntity.js";

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column({ type: 'date', nullable: true })
  birthdate?: string;

  @Column({ length: 20, nullable: true })
  nroDni!: string;

  @Column({ length: 20, nullable: true })
  telefono!: string;

  @Column({ length: 50, nullable: true })
  obraSocial!: string;

  @Column({ length: 50, nullable: true })
  especialidad!: string;

  @Column({ nullable: true })
  sesiones!: number;

  @OneToOne(() => Credential)
  @JoinColumn({ name: 'credentials_Id' })
  credential!: Credential;

  @OneToMany(() => Appointment, (appointment) => appointment.user)
  @JoinColumn({ name: 'userId' })
  appointments!: Appointment[];

  @Column({ nullable: true })
  confirmationToken?: string;


  @Column({ default: false })
  isConfirmed!: boolean;
}