import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity('credentials')
export class Credential {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true, length: 100 })
  username!: string;

  @Column({ length: 100 })
  password!: string;
}
