import { ApiProperty } from "@nestjs/swagger";
import { State } from "../enums/state.enum";
import { Category } from "../enums/category.enum";

export default class UpdateProductDto {

   @ApiProperty({ description: "nombre del producto", example: "Zapatillas Deportivas" })
    name?: string;

    @ApiProperty({ description: "descripcion del producto", example: "Zapatillas para niños de 6 a 8 años, ideales para correr" })
    descripction?: string;

    @ApiProperty({ description: "categoria del producto", example: Category.category3 })
    category?: Category;

    @ApiProperty({ description: "cantidad del producto", example: 15, minimum: 1 })
    quantity?: number;

    @ApiProperty({ description: "precio del producto", example: 35000, minimum: 1 })
    price?: number;

    @ApiProperty({ description: "estado del producto", example: State.likeNew })
    state?: State;

};