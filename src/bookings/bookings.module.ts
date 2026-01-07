import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { Booking } from './booking.entity';
import { User } from '../users/user.entity';
import { Concert } from '../concerts/concert.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Booking, User, Concert])],
  controllers: [BookingsController],
  providers: [BookingsService],
})
export class BookingsModule {}