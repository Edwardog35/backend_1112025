import { ApiProperty } from "@nestjs/swagger";

export default class UpdateProductDto {

   @ApiProperty({ default: "Zapatillas Deportivas" })
    name?: string;

    @ApiProperty({ default: "Zapatillas para niños de 6 a 8 años, ideales para correr" })
    descripction?: string;

    @ApiProperty({ default: "Zapatillas" })
    category?: string;

    @ApiProperty({ default: 15 })
    quantity?: number;

    @ApiProperty({ default: 35000 })
    price?: number;

};