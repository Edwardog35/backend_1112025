import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length } from 'class-validator';

export class LoginUserDto {

  @ApiProperty({ description: 'Email del usuario', example: 'lubiano83@gmail.com' })
  @IsString({ message: 'el email es un string' })
  @IsEmail({}, { message: 'Debe ingresar un email válido' })
  email: string;

  @ApiProperty({ description: 'Password del usuario', example: '123456' })
  @IsString({ message: 'la contraseña es un string' })
  @Length(6, 10, {
    message: 'la contraseña debe contener entre 6 a 10 caracteres',
  })
  password: string;
}
