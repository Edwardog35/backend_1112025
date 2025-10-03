import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';


export class UpdateUserDto {
    @ApiProperty({
      description: 'Nueva contraseña del usuario',
      example: 'Contraseña456'
    })
    @IsString({message: 'La nueva contraseña es un string'})
    @Length(5, 15, {message: 'La nueva contraseña debe contener entre 5 y 15 caracteres'})
    password: string;
    
}
