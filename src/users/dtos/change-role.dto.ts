import { IsEnum, IsString } from 'class-validator';
import { Role } from '../enums/role.enum';
import { ApiProperty } from '@nestjs/swagger';

export class ChangeRoleDto {
  @ApiProperty({
    description: 'Role del usuario',
    enum: Role,
    example: Role.admin,
  })
  @IsString({ message: 'el role es un string' })
  @IsEnum(Role, {
    message: 'El rol debe ser uno de los valores válidos del enum Role',
  })
  role: Role;
}
