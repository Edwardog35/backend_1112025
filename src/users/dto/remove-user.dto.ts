import { ApiProperty } from "@nestjs/swagger";

export class RemoveUserDto {
    @ApiProperty({description: 'Usuario eliminado exitosamente'})
    message: string = 'Usuario eliminado exitosamente';
}