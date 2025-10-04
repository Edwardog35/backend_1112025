import { ApiProperty } from "@nestjs/swagger";
import { IsString, MaxLength, MinLength } from "class-validator";

export class LoginUserDto {
    @ApiProperty({ description: "Password del usuario", example: "123456" })
    @IsString()
    @MinLength(6)
    @MaxLength(10)
    password: string;
};
