import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { UserRole } from '../users/user.entity'; 

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Body() body: { userId: number; concertId: number; seatNumber: number }) {
    return this.bookingsService.create(body.userId, body.concertId, body.seatNumber);
  }

  @Get('concert/:id')
  findAllByConcert(@Param('id') id: string) {
    return this.bookingsService.findByConcert(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.bookingsService.remove(+id);
  }
}