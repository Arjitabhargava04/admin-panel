import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from "typeorm";
import { Address } from "./address.entity";

export enum UserStatus {
  ACTIVE = "Active",
  INACTIVE = "Inactive",
}

@Entity("users") // user table name h
export class User {
  // ✅ Let TypeORM generate UUID
  @PrimaryGeneratedColumn("uuid") // primary key h aur uuid generate karega automatically
  id: string;

  @Column({ type: "varchar", length: 255 })
  firstName: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  middleName: string | null;

  @Column({ type: "varchar", length: 255 })
  lastName: string;

  @Column({ type: "varchar", length: 255, unique: true })
  email: string;

  @Column({ type: "varchar", length: 20 })
  phoneNumber: string;

  @Column({ type: "varchar", length: 20 })
  gender: string;

  @Column({ type: "varchar", length: 50, nullable: true })
  specialization: string | null;

  @Column({ type: "varchar", length: 255 })
  practitionerType: string;

  @Column({
    type: "varchar",
    length: 20,
    default: UserStatus.ACTIVE,
  })
  status: UserStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // entity boh hoti h jo table create kar rhe h database m , stucture yahi se handle kiya jata h 
  @Column({ type: "varchar", length: 255 })
  password: string;

  @OneToMany(() => Address, (address) => address.user)
  addresses: Address[];

  @Column({ type: "varchar", nullable: true })
  resetPasswordToken: string | null;

  @Column({ type: "timestamp", nullable: true })
  resetPasswordExpires: Date | null;

  @Column({ type: "uuid", nullable: true })
  tenantId: string | null;
}
