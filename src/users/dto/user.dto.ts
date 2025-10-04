import { ApiProperty } from "@nestjs/swagger";
import CartDto from "src/carts/dtos/cart.dto";

export class UserDto {
  @ApiProperty({description: 'Id del usuario'})
  id: string;
  
  @ApiProperty({description: 'Nombre del usuario'})
   name: string;

   @ApiProperty({description: 'Apellido del usuario'})
   lastname: string;

   @ApiProperty({description: 'Email del usuario'})
   email: string;

   @ApiProperty({description: 'Usuario conectado'})
   login: boolean;

   @ApiProperty({ description: 'Usuario desconectado'})
   logout: boolean;

   @ApiProperty({description: 'Contraseña del usuario'})
   password: string;

   @ApiProperty({description: 'Carrito del usuario'})
   cart: CartDto;

   constructor(
    id: string,
    name: string,
    lastname: string, 
    email: string, 
    login: boolean,
    logout: boolean,
    password: string, 
    cart: CartDto) {
    
    this.id = id;
    this.name = name.toLowerCase().trim();
    this.lastname = lastname.toLowerCase().trim();
    this.email = email.toLowerCase().trim();
    this.login = login;
    this.logout = logout;
    this.password = password;
    this.cart = cart;
   }


}
