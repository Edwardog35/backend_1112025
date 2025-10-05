import { ApiProperty } from '@nestjs/swagger';
import { randomUUID } from 'crypto';
import { Role } from '../enums/role.enum';
import CartDto from 'src/carts/dtos/cart.dto';

export class UserDto {
  @ApiProperty({ description: 'Id del usuario' })
  id: string;

  @ApiProperty({ description: 'Nombre del usuario' })
  name: string;

  @ApiProperty({ description: 'Apellido del usuario' })
  lastname: string;

  @ApiProperty({ description: 'Email del usuario' })
  email: string;

  @ApiProperty({ description: 'Password del usuario' })
  password: string;

  @ApiProperty({ description: 'Telefono del usuario' })
  phone: string;

  @ApiProperty({ description: 'Usuario activo' })
  isActive: boolean;

  @ApiProperty({ description: 'Role del usuario', enum: Role })
  role: Role;

  @ApiProperty({ description: 'Role del usuario', enum: Role })
  cart: CartDto;

  @ApiProperty({ description: 'Fecha de Registro' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de Modificacion' })
  updatedAt: Date;

  @ApiProperty({ description: 'Intento de login' })
  loginAttempts: number;

  constructor(
    name: string,
    lastname: string,
    phone: string,
    email: string,
    password: string,
    role: Role,
    cart: CartDto,
  ) {
    this.id = randomUUID();
    this.name = name.toLocaleLowerCase().trim();
    this.lastname = lastname.toLowerCase().trim();
    this.phone = phone.trim();
    this.email = email.toLocaleLowerCase().trim();
    this.password = password.trim();
    this.isActive = false;
    this.role = role;
    this.cart = cart;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this.loginAttempts = 0;
  }
}
