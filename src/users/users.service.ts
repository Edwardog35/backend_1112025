import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user.dto';
import { randomUUID } from 'node:crypto';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class UsersService {
users: UserDto[] = [];

constructor() {
  this.users.push(
    new UserDto(
      randomUUID(),
      'Nombreuno',
      'Apellidouno',
      'emailuno@email.com',
      true,
    )
  );
  this.users.push(
    new UserDto(
      randomUUID(),
      'Nombredos',
      'Apellidodos',
      'emaildos@email.com',
      true,
    )
  );
  this.users.push(
    new UserDto(
      randomUUID(),
      'Nombretres',
      'Apellidotres',
      'emailtres@email.com',
      true,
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
    const newUser = new UserDto(
      randomUUID(),
      createUserDto.name,
      createUserDto.lastname,
      createUserDto.email,
      createUserDto.login,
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
      throw new BadRequestException(`El usuario con id: ${id} no fue encontrado`);
    }
    return user;
  }

  updateUser(id: string, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  loginUser(id: string, loginUserDto: LoginUserDto) {
    //const user = this.users.find((user: UserDto) => user.id === id);
    const user = this.findOneUserById(id);
    if(!user) {
      throw new BadRequestException(`El usuario con id: ${id} no fue encontrado`);
    }
    user.login = loginUserDto.login;
    return user;
  }


  removeUser(id: number) {
    return `This action removes a #${id} user`;
  }
}
