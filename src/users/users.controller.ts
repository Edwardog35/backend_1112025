import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { LogoutUserDto } from './dto/logout-user.dto';
import { ApiBody, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { UserDto } from './dto/user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiResponse({
    status: 201,
    description: 'Usuario creado con exito',
    type: UserDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Este usuario ya fue registrado',
  })
  @ApiBody({ type: CreateUserDto})
  @ApiOperation({
    summary: 'Crea un usuario',
    description: 'Permite crear usuario ingresando los datos en el body',
  })
  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createUser(createUserDto);
  }
  @ApiResponse({
    status: 200,
    description: 'Todos los usuarios',
    type: UserDto,
  })
  @ApiOperation({
    summary: 'Muestra los usuarios',
    description: 'Muestra todos los usuarios existentes'
  })
  @Get()
  findAllUsers() {
    return this.usersService.findAllUsers();
  }

  @ApiResponse({
    status: 200,
    description: 'Usuario encontrado por el id',
    type: UserDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Usuario no encontrado',
  })
  @ApiOperation({
    summary: 'Muestra un usuario',
    description: 'Muestra la información de un usario por su id',
  })
  @Get(':id')
  findOneUserById(@Param('id') id: string) {
    return this.usersService.findOneUserById(id);
  }
  @ApiResponse({
    status: 200,
    description: 'Contraseña del usuario modificada por el id',
    type: UserDto,
  })
  @ApiResponse({status: 404, description: ' Usuario no encontrado'})
  @ApiParam({name: 'id', description: 'id del usuario'})
  @ApiBody({ type: UpdateUserDto})
  @ApiOperation({
    summary: 'Modifica la contraseña del usuario',
    description: 'Permite modificar la contraseña del usuario ingresando la nueva contraseña en el body y el id en el param'
  })
  @Patch(':id')
  updateUserPassword(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.updateUserPassword(id, updateUserDto);
  }
  @ApiResponse({
    status: 200,
    description: 'Login del usuario modificado por el id',
    type: UserDto,
  })
  @ApiResponse({status: 404, description: ' Usuario no encontrado'})
  @ApiParam({name: 'id', description: 'id del usuario'})
  @ApiBody({ type: LoginUserDto})
  @ApiOperation({
    summary: 'Login del usuario',
    description: 'Permite modificar el login del usuario a true ingresando los datos en el body y el id en el param'
  })
  @Patch(':id/login')
  loginUser(@Param('id') id: string, @Body() loginUserDto: LoginUserDto) {
    return this.usersService.loginUser(id, loginUserDto);
  }

  @ApiResponse({
    status: 200,
    description: 'Logout del usuario modificado por el id',
    type: UserDto,
  })
  @ApiResponse({status: 404, description: ' Usuario no encontrado'})
  @ApiParam({name: 'id', description: 'id del usuario'})
  @ApiBody({ type: LogoutUserDto})
  @ApiOperation({
    summary: 'Logout del usuario',
    description: 'Permite modificar el logout del usuario  a true ingresando los datos en el body y el id en el param'
  })
  @Patch(':id/logout')
  logoutUser(@Param('id') id: string, @Body() logoutUserDto: LogoutUserDto) {
    return this.usersService.logoutUser(id, logoutUserDto);
  }
  @ApiResponse({
    status: 200,
    description: 'Usuario eliminado por el id',
    type: String,
  })
  
  @ApiResponse({status: 404, description: ' Usuario no encontrado'})
  @ApiParam({name: 'id', description: 'id del usuario'})
  @ApiOperation({
    summary: 'Eliminar un usuario',
    description: 'Permite eliminar un usuario ingresando el id '
  })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.removeUser(id);
  }
}
