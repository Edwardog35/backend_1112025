import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { UserDto } from './dtos/user.dto';
import { Role } from './enums/role.enum';
import { ChangePasswordDto } from './dtos/change-password.dto';
import { ChangeRoleDto } from './dtos/change-role.dto';
import { LoginUserDto } from './dtos/login-user.dto';
import { CartsService } from 'src/carts/carts.service';

@Injectable()
export class UsersService {
  private users: UserDto[] = [];

  constructor(private readonly cartsService: CartsService) {
    this.users.push(
      new UserDto(
        'José Pablo',
        'Lubiano',
        '+56988310042',
        'lubiano83@gmail.com',
        '123456',
        Role.developer,
        this.cartsService.createCart(),
      ),
    );
    this.users.push(
      new UserDto(
        'Gabriel',
        'Jones',
        '+56968337725',
        'jones.gabriel.a4@gmail.com',
        '123456',
        Role.developer,
        this.cartsService.createCart(),
      ),
    );
    this.users.push(
      new UserDto(
        'Eduardo',
        'Orellana',
        '+56999419236',
        'eduardoorellana@hotmail.com',
        '123456',
        Role.developer,
        this.cartsService.createCart(),
      ),
    );
  }

  getUsers = (): UserDto[] => {
    try {
      return this.users;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  getUserById = (id: string): UserDto => {
    try {
      const user = this.users.find((user: UserDto) => user.id === id);
      if (!user)
        throw new BadRequestException(
          `El usuario con id: ${id} no fue encontrado`,
        );
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  getUserByCartId = (cid: string): UserDto => {
    try {
      const user = this.users.find((user: UserDto) => user.cart.id === cid);
      if (!user)
        throw new BadRequestException(
          `El carrito con id: ${cid} no fue encontrado`,
        );
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  createUser = (createUserDto: CreateUserDto): UserDto => {
    try {
      const userExist = this.users.find(
        (user: UserDto) =>
          user.email === createUserDto.email.toLowerCase().trim(),
      );
      if (userExist)
        throw new BadRequestException(
          `Ya existe un usuario registrado con ese email..`,
        );
      const newUser = new UserDto(
        createUserDto.name,
        createUserDto.lastname,
        createUserDto.phone,
        createUserDto.email,
        createUserDto.password,
        Role.user,
        this.cartsService.createCart(),
      );
      this.users.push(newUser);
      return newUser;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  updateUser = (id: string, updateUserDto: UpdateUserDto): UserDto => {
    try {
      let user = this.getUserById(id);
      user.name = updateUserDto.name ?? user.name;
      user.lastname = updateUserDto.lastname ?? user.lastname;
      user.phone = updateUserDto.phone ?? user.phone;
      user.updatedAt = new Date();
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  loginUser = (id: string, loginUserDto: LoginUserDto): UserDto => {
    try {
      let user = this.getUserById(id);
      if (user.password !== loginUserDto.password) {
        user.loginAttempts++;
        throw new BadRequestException('Datos ingresados incorrectos..');
      }
      user.isActive = !user.isActive;
      user.loginAttempts = 0;
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  logoutUser = (id: string): UserDto => {
    try {
      let user = this.getUserById(id);
      user.isActive = false;
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  changePassword = (
    id: string,
    changePasswordDto: ChangePasswordDto,
  ): UserDto => {
    try {
      let user = this.getUserById(id);
      if (
        user.password !== changePasswordDto.oldPassword ||
        changePasswordDto.newPassword !== changePasswordDto.repeatPassword
      )
        throw new BadRequestException('Los campos no coinciden..');
      user.password = changePasswordDto.newPassword;
      user.updatedAt = new Date();
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  changeRole = (id: string, changeRoleDto: ChangeRoleDto) => {
    try {
      let user = this.getUserById(id);
      user.role = changeRoleDto.role;
      user.updatedAt = new Date();
      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };
}
