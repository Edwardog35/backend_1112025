import { ApiProperty } from '@nestjs/swagger';
import { IsPhoneNumber, IsString, Length } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({
    description: 'Nombre del usuario',
    example: 'nombre-modificado',
  })
  @IsString({ message: 'el nombre es un string' })
  @Length(3, 20, { message: 'el nombre debe contener entre 3 a 20 caracteres' })
  name?: string;

  @ApiProperty({
    description: 'Apellido del usuario',
    example: 'apellido-modificado',
  })
  @Length(3, 20, {
    message: 'el apellido debe contener entre 3 a 20 caracteres',
  })
  @IsString({ message: 'el apellido es un string' })
  lastname?: string;

  @ApiProperty({ description: 'Telefono del usuario', example: '+56988310042' })
  @IsString({ message: 'el telefono es un string' })
  @IsPhoneNumber('CL', {
    message: 'El número debe ser un teléfono chileno válido',
  })
  phone?: string;
}
