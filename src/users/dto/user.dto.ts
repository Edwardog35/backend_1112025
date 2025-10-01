import { ApiProperty } from "@nestjs/swagger";

export class UserDto {
  @ApiProperty({description: 'Id del usuario'})
  id: string;
  
  @ApiProperty({description: 'Nombre del usuario'})
   name: string;

   @ApiProperty({description: 'Apellido del usuario'})
   lastname: string;

   @ApiProperty({description: 'Email del usuario'})
   email: string;

   @ApiProperty({description: 'Usuario'})
   login: boolean;

   constructor(id: string, name: string, lastname: string, email: string, login: boolean) {
    this.id = id;
    this.name = name.toLocaleLowerCase().trim();
    this.lastname = lastname.toLocaleLowerCase().trim();
    this.email = email.toLocaleLowerCase().trim();
    this.login = login;
   }


}
