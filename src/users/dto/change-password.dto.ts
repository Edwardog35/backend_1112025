import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength } from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({
    description: 'Contraseña actual del usuario',
    example: '123456',
  })
  @IsString()
  oldPassword: string;

  @ApiProperty({
    description: 'Contraseña nueva del usuario',
    example: '654321',
  })
  @IsString()
  @MinLength(6)
  @MaxLength(10)
  newPassword: string;

  @ApiProperty({
    description: 'Repetir contraseña nueva del usuario',
    example: '654321',
  })
  @IsString()
  @MinLength(6)
  @MaxLength(10)
  repeatPassword: string;
}
