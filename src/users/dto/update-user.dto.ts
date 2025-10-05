import { ApiProperty } from '@nestjs/swagger';
import { IsPhoneNumber, IsString, MaxLength, MinLength } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({
    description: 'Nombre del usuario',
    example: 'nombre-modificado',
  })
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  name?: string;

  @ApiProperty({
    description: 'Apellido del usuario',
    example: 'apellido-modificado',
  })
  @MinLength(3)
  @MaxLength(20)
  @IsString()
  lastname?: string;

  @ApiProperty({ description: 'Telefono del usuario', example: '+56988310042' })
  @IsString()
  @IsPhoneNumber('CL', {
    message: 'El número debe ser un teléfono chileno válido',
  })
  phone?: string;
}
