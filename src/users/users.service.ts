import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './user.entity'; 

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async register(email: string, pass: string, role: UserRole): Promise<User> {
    const newUser = this.usersRepository.create({
      email: email,
      password: pass,
      role: role || UserRole.CUSTOMER, 
    });
    
    return this.usersRepository.save(newUser);
  }

  async findOne(email: string): Promise<User | undefined> {
    const user = await this.usersRepository.findOne({ where: { email } });
    return user || undefined;
  }
}