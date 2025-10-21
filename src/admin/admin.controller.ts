import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UsersService } from 'src/users/users.service';

@Controller('admin')
export class AdminController {
  constructor(private readonly usersService: UsersService) {}

  @Get('users-registered')
  @ApiResponse({
    status: 200,
    description: 'Cuenta todos los usuarios registrados',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Numero de usuarios registrados',
    description: 'Muestra la cantidad todos los usuarios registrados',
  })
  userRegistered(): number {
    const users = this.usersService.getUsers();
    return users.length;
  }

  @Get('users-logged')
  @ApiResponse({
    status: 200,
    description: 'Cuenta todos los usuarios logeados',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Numero de usuarios logeados',
    description: 'Muestra la cantidad todos los usuarios logeados',
  })
  usersLogged(): number {
    const users = this.usersService.getUsers();
    const usersLogged = users.filter((user) => user.isActive === true);
    return usersLogged.length;
  }
}
