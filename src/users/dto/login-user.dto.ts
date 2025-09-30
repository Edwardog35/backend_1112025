import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean } from "class-validator";

export class LoginUserDto {
    @IsBoolean({message: 'El login es de tipo boolean'})
    @ApiProperty({description: 'Usuario conectado', example: false})
    login: boolean;
}