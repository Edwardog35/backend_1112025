import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean } from "class-validator";

export class LoginUserDto {
    @ApiProperty({description: 'Usuario conectado', example: true})
    @IsBoolean({message: 'El login es de tipo boolean'})
    login: boolean;
}