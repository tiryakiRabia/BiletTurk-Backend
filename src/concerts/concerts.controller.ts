import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { ConcertsService } from './concerts.service';
import { Concert } from './concert.entity';
import { UserRole } from '../users/user.entity'; 

@Controller('concerts')
export class ConcertsController {
  constructor(private readonly concertsService: ConcertsService) {}

  @Get()
  findAll() { return this.concertsService.findAll(); }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.concertsService.findOne(+id); }

  @Post()
  create(@Body() concert: Concert) {
    return this.concertsService.create(concert);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.concertsService.remove(+id);
  }
}