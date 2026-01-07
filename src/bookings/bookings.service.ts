import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from './booking.entity';
import { User } from '../users/user.entity';
import { Concert } from '../concerts/concert.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingRepository: Repository<Booking>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Concert)
    private concertRepository: Repository<Concert>,
  ) {}

  async create(userId: number, concertId: number, seatNumber: number) {
    const concert = await this.concertRepository.findOne({ where: { id: concertId } });
    if (!concert) throw new BadRequestException('Konser bulunamadı!');

    const existing = await this.bookingRepository.findOne({
      where: { concert: { id: concertId }, seatNumber: seatNumber }
    });
    if (existing) throw new BadRequestException('Bu koltuk dolu!');

    let user = await this.userRepository.findOne({ where: { id: userId } });
    
    if (!user) {
      user = this.userRepository.create({
        id: userId,
        email: `user_${userId}@bilet.com`,
        password: '123',
        role: 'customer' as any 
      });
      await this.userRepository.save(user);
    }

    const newBooking = new Booking();
    newBooking.user = user;
    newBooking.concert = concert;
    newBooking.seatNumber = seatNumber;
    
    return await this.bookingRepository.save(newBooking);
  }

  async findByConcert(concertId: number) {
    return await this.bookingRepository.find({
      where: { concert: { id: concertId } },
      relations: ['user'], 
    });
  }

  async remove(id: number) {
    return await this.bookingRepository.delete(id);
  }
}