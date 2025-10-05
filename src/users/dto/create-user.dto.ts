import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsPhoneNumber,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ description: 'Nombre del usuario', example: 'nombre-nuevo' })
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  name: string;

  @ApiProperty({
    description: 'Apellido del usuario',
    example: 'apellido-nuevo',
  })
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  lastname: string;

  @ApiProperty({ description: 'Telefono del usuario', example: '+56988310042' })
  @IsString()
  @IsPhoneNumber('CL', {
    message: 'El número debe ser un teléfono chileno válido',
  })
  phone: string;

  @ApiProperty({ description: 'Email del usuario', example: 'nuevo@email.cl' })
  @IsString()
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Password del usuario', example: '123456' })
  @IsString()
  @MinLength(6)
  @MaxLength(10)
  password: string;
}
