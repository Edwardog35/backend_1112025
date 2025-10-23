import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({
    description: 'Contraseña actual del usuario',
    example: '123456',
  })
  @IsString({ message: 'la contraseña es un string' })
  oldPassword: string;

  @ApiProperty({
    description: 'Contraseña nueva del usuario',
    example: '654321',
  })
  @IsString({ message: 'la contraseña es un string' })
  @Length(6, 10, {
    message: 'la contraseña debe contener entre 6 a 10 caracteres',
  })
  newPassword: string;

  @ApiProperty({
    description: 'Repetir contraseña nueva del usuario',
    example: '654321',
  })
  @IsString({ message: 'la contraseña es un string' })
  @Length(6, 10, {
    message: 'la contraseña debe contener entre 6 a 10 caracteres',
  })
  repeatPassword: string;
}
