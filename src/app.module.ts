import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { BookingsModule } from './bookings/bookings.module';
import { ConcertsModule } from './concerts/concerts.module';

import { User } from './users/user.entity';
import { Booking } from './bookings/booking.entity';
import { Concert } from './concerts/concert.entity';

import { Venue } from './venues/venue.entity'; 

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [User, Booking, Concert, Venue], 
      synchronize: true,
    }),
    UsersModule,
    BookingsModule,
    ConcertsModule,
  ],
})
export class AppModule {}