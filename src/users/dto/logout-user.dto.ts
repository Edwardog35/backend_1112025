import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean } from "class-validator";

export class LogoutUserDto {
    @ApiProperty({description: 'Usuario desconectado', example: true})
    @IsBoolean({message: 'El logout es de tipo boolean'})
    logout: boolean;
}