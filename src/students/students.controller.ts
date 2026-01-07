import { Controller, Get, UseGuards } from '@nestjs/common';
import { RolesGuard } from '../users/roles.guard';
import { Role } from '../users/role.decorator';
import { UserRole } from '../users/user.entity';
@Controller('students')
@UseGuards(RolesGuard)
export class StudentsController {
  @Get()
  @Role(UserRole.ADMIN)
  findAll() {
    return { message: 'Sadece Admin görebilir.' };
  }
}