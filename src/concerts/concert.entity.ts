import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne } from 'typeorm';
import { Booking } from '../bookings/booking.entity';
import { Venue } from '../venues/venue.entity';

@Entity()
export class Concert {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  date: Date;

  @Column()
  price: number;

  @Column()
  capacity: number;

  @Column()
  venue: string; 
  
  @Column()
  city: string;

  @OneToMany(() => Booking, (booking) => booking.concert)
  bookings: Booking[];

  @ManyToOne(() => Venue, (venue) => venue.concerts, { nullable: true })
  venueRelation: Venue;
}