import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user.dto';
import { randomUUID } from 'node:crypto';
import { LoginUserDto } from './dto/login-user.dto';
import { CartsService } from 'src/carts/carts.service';
import CartDto from 'src/carts/dtos/cart.dto';
import { LogoutUserDto } from './dto/logout-user.dto';

@Injectable()
export class UsersService {
users: UserDto[] = [];

constructor(private readonly cartsService: CartsService) {
  this.users.push(
    new UserDto(
      randomUUID(),
      'Nombreuno',
      'Apellidouno',
      'emailuno@email.com',
      false,
      true,
      'contraseña1',
      this.cartsService.carts[0],
    )
  );
  this.users.push(
    new UserDto(
      randomUUID(),
      'Nombredos',
      'Apellidodos',
      'emaildos@email.com',
      false,
      true,
      'contraseña2',
      this.cartsService.carts[1],
    )
  );
  this.users.push(
    new UserDto(
      randomUUID(),
      'Nombretres',
      'Apellidotres',
      'emailtres@email.com',
      false,
      true,
      'contraseña3',
     this.cartsService.carts[2]
    )
  );
}
  
    
  createUser(createUserDto: CreateUserDto) {
    const userExist = this.users.find(
      (user: UserDto) => user.name === createUserDto.name.toLowerCase().trim()
    && user.lastname === createUserDto.lastname.toLocaleLowerCase().trim());
    if(userExist) {
      throw new BadRequestException(`Ya existe un usuario registrado con el nombre y apellido: 
      ${createUserDto.name} ${createUserDto.lastname}`);
    }
    const newCart =  new CartDto(randomUUID());
    this.cartsService.carts.push(newCart);
    
    const newUser = new UserDto(
      randomUUID(),
      createUserDto.name,
      createUserDto.lastname,
      createUserDto.email,
      createUserDto.login,
      createUserDto.logout,
      createUserDto.password,
      newCart,
    );
    this.users.push(newUser);
     return newUser;
  }

  findAllUsers() {
    return this.users;
  }

  findOneUserById(id: string) {
    const user = this.users.find((user: UserDto) => user.id === id);
    if(!user) {
      throw new NotFoundException(`El usuario con id: ${id} no fue encontrado`);
    }
    return user;
  }

  updateUserPassword(id: string, updateUserDto: UpdateUserDto) {
    const user = this.findOneUserById(id);
    if(!user) {
      throw new NotFoundException(`El usuario con id: ${id} no fue encontrado`);
    }
    user.password = updateUserDto.password;
    return user;
  }

  loginUser(id: string, loginUserDto: LoginUserDto) {
    
    const user = this.findOneUserById(id);
    if(!user) {
      throw new NotFoundException(`El usuario con id: ${id} no fue encontrado`);
    }
    user.login = loginUserDto.login;
    user.logout = false;
    return user;
  }

  logoutUser(id: string, logoutUserDto: LogoutUserDto) {
    const user = this.findOneUserById(id);
    if(!user) {
      throw new NotFoundException(`El usuario con id: ${id} no fue encontrado`);
    }
    user.logout = logoutUserDto.logout;
    user.login = false;
    return user;
  }


  removeUser(id: string) {
    const user = this.findOneUserById(id);
    if(!user) {
      throw new NotFoundException(`El usuario con id: ${id} no fue encontrado`);
    }
    const userRemove = this.users.filter((user: UserDto) => user.id !== id);
    if(userRemove) {
      
      return `Usuario con id: ${id}, fue eliminado con exito`;
    }
  }
}
