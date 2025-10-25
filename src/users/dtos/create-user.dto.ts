import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsPhoneNumber, IsString, Length } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ description: 'Nombre del usuario', example: 'nombre-nuevo' })
  @IsString({ message: 'el nombre es un string' })
  @Length(3, 20, { message: 'el nombre debe contener entre 3 a 20 caracteres' })
  name: string;

  @ApiProperty({
    description: 'Apellido del usuario',
    example: 'apellido-nuevo',
  })
  @IsString({ message: 'el apellido es un string' })
  @Length(3, 20, {
    message: 'el apellido debe contener entre 3 a 20 caracteres',
  })
  lastname: string;

  @ApiProperty({ description: 'Telefono del usuario', example: '+56988310042' })
  @IsString({ message: 'el telefono es un string' })
  @IsPhoneNumber('CL', {
    message: 'El número debe ser un teléfono chileno válido',
  })
  phone: string;

  @ApiProperty({ description: 'Email del usuario', example: 'nuevo@email.cl' })
  @IsString({ message: 'el email es un string' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Password del usuario', example: '123456' })
  @IsString({ message: 'la contraseña es un string' })
  @Length(6, 10, {
    message: 'la contraseña debe contener entre 6 a 10 caracteres',
  })
  password: string;
}
