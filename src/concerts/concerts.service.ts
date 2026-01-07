import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Concert } from './concert.entity';

@Injectable()
export class ConcertsService {
  constructor(
    @InjectRepository(Concert)
    private concertRepository: Repository<Concert>,
  ) {}

  create(concert: Partial<Concert>) {
    return this.concertRepository.save(this.concertRepository.create(concert));
  }

  findAll() {
    return this.concertRepository.find();
  }

  findOne(id: number) {
    return this.concertRepository.findOne({ where: { id } });
  }

  async remove(id: number) {
    await this.concertRepository.delete(id);
  }
}