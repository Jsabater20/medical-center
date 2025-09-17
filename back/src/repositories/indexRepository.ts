import { AppDataSource } from "../config/data-sources.js";
import { User } from "../entities/UserEntity.js";
import { Credential } from "../entities/CredentialEntity.js";
import { Appointment } from "../entities/AppointmentEntity.js";

export const userRepository = AppDataSource.getRepository(User);
export const credentialRepository = AppDataSource.getRepository(Credential);
export const appointmentRepository = AppDataSource.getRepository(Appointment);
