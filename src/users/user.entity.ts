import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
// Booking yoluna dikkat (eğer src/bookings/booking.entity.ts ise)
import { Booking } from '../bookings/booking.entity';

export enum UserRole {
  ADMIN = 'admin',
  CUSTOMER = 'customer',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({
    type: 'simple-enum',
    enum: UserRole,
    default: UserRole.CUSTOMER
  })
  role: UserRole;

  @OneToMany(() => Booking, (booking) => booking.user)
  bookings: Booking[];
}