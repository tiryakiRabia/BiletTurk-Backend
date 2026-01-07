import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { UserRole } from './user.entity';

@Controller('auth')
export class AuthController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  async register(@Body() body: { email: string; password: string; role?: string }) { 
 
    const role: UserRole = (body.role as UserRole) || UserRole.CUSTOMER;
    
    return this.usersService.register(body.email, body.password, role);
  }
}