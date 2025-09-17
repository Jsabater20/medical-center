import { DataSource } from "typeorm"
import { DB_HOST, DB_PORT,DB_NAME,DB_PASSWORD,DB_USER } from "./envs.js";
import { User } from "../entities/UserEntity.js";
import { Credential } from "../entities/CredentialEntity.js";
import { Appointment } from "../entities/AppointmentEntity.js";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: DB_HOST,
    port: Number(DB_PORT),
    username: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    entities: [User, Credential, Appointment],
    dropSchema: true, //pasar a false luego
    synchronize: true,
    logging: false,
})
