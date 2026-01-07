import { SetMetadata } from '@nestjs/common';
import { UserRole } from './user.entity';
export const Role = (...roles: UserRole[]) => SetMetadata('roles', roles);