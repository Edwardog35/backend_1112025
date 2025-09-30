import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString, Length } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    description: 'nombre del usuario',
    example: 'Juan',
  })
  @IsString({ message: 'el nombre es un string' })
  @Length(3, 10, { message: 'El nombre debe contener entre 3 a 10 caracteres' })
  name: string;

  @ApiProperty({
    description: 'apellido del usuario',
    example: 'Perez',
  })
  @IsString({ message: 'el apellido es un string' })
  @Length(3, 10, {
    message: 'El apellido debe contener entre 3 a 10 caracteres',
  })
  lastname: string;

  @ApiProperty({
    description: 'email del usuario',
    example: 'ejemplo@email.com',
  })
  @IsString({ message: 'el email es un string' })
  email: string;

  @ApiProperty({
    description: 'Usuario conectado',
    example: true,
  })
  @IsBoolean({message:'El login es un boolean'})
  login: boolean;
}

