import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseEnumPipe,
  Patch,
  Post,
  Query,
  UseFilters,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import CreateProductDto from './dtos/createProduct.dto';
import UpdateProductDto from './dtos/updateProduct.dto';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Category } from './enums/category.enum';
import { State } from './enums/state.enum';
import ProductDto from './dtos/product.dto';
import { Gender } from './enums/gender.emun';
import { ExceptionErrorFilter } from 'src/filter/exception-error.filter';

@UseFilters(new ExceptionErrorFilter())
@ApiTags('Documentación Productos:')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @ApiResponse({
    status: 200,
    description: 'Todos los productos',
    type: ProductDto,
  })
  @ApiQuery({
    name: 'category',
    required: false,
    type: String,
    description: 'Categoría del producto (opcional)',
    enum: [
      Category.category1,
      Category.category2,
      Category.category3,
      Category.category4,
      Category.category5,
      Category.category6,
      Category.category7,
      Category.category8,
      Category.category9,
    ],
  })
  @ApiQuery({
    name: 'state',
    required: false,
    type: String,
    description: 'Estado del producto (opcional)',
    enum: [State.withOutDetail, State.likeNew, State.lowUsage],
  })
  @ApiQuery({
    name: 'gender',
    required: false,
    type: String,
    description: 'Producto por genero (opcional)',
    enum: [Gender.male, Gender.female, Gender.unisex],
  })
  @ApiOperation({
    summary: 'Muestra los productos',
    description: 'Muestra los productos pudiendo filtrar por la categoria',
  })
  @Get()
  getProducts(
    @Query('category', new ParseEnumPipe(Category, { optional: true })) category?: string,
    @Query('state', new ParseEnumPipe(State, { optional: true })) state?: string,
    @Query('gender', new ParseEnumPipe(State, { optional: true })) gender?: string,
  ): ProductDto[] {
    return this.productsService.getProducts(category, state, gender);
  }

  @ApiResponse({
    status: 200,
    description: 'Producto obtenido por el id',
    type: ProductDto,
  })
  @ApiResponse({ status: 404, description: 'Ese producto no existe' })
  @ApiParam({ name: 'id', description: 'id del producto' })
  @ApiOperation({
    summary: 'Muestra un producto',
    description: 'Muestra el detalle de un producto por el id',
  })
  @Get(':id')
  getProductById(@Param('id') id: string): ProductDto {
    return this.productsService.getProductById(id);
  }

  @ApiResponse({
    status: 200,
    description: 'Producto creado con exito',
    type: ProductDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Ese producto con ese nombre ya existe',
  })
  @ApiBody({ type: CreateProductDto })
  @ApiOperation({
    summary: 'Crea un producto',
    description: 'Permite crear un producto ingresando los datos en el body',
  })
  @Post()
  createProduct(@Body() createProductDto: CreateProductDto): ProductDto {
    return this.productsService.createProduct(createProductDto);
  }

  @ApiResponse({
    status: 200,
    description: 'Producto modificado por el id',
    type: ProductDto,
  })
  @ApiResponse({ status: 404, description: 'Ese producto no existe' })
  @ApiParam({ name: 'id', description: 'id del producto' })
  @ApiBody({ type: UpdateProductDto })
  @ApiOperation({
    summary: 'Modifica un producto',
    description:
      'Permite modificar un producto ingresando los datos en el body y el id en el param',
  })
  @Patch(':id')
  updateProduct(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): ProductDto {
    return this.productsService.updateProduct(id, updateProductDto);
  }

  @ApiResponse({
    status: 200,
    description: 'Producto modificado por el id',
    type: ProductDto,
  })
  @ApiResponse({ status: 404, description: 'Ese producto no existe' })
  @ApiParam({ name: 'id', description: 'id del producto' })
  @ApiOperation({
    summary: 'Modifica un producto',
    description: 'Permite colocar un producto como destacado o no destacado',
  })
  @Patch('outstanding/:id')
  changeOutstanding(@Param('id') id: string): ProductDto {
    return this.productsService.changeOutstanding(id);
  }

  @ApiResponse({
    status: 200,
    description: 'Producto eliminado por el id',
    type: ProductDto,
  })
  @ApiResponse({ status: 404, description: 'Ese producto no existe' })
  @ApiParam({ name: 'id', description: 'id del producto' })
  @ApiOperation({
    summary: 'Elimina un producto',
    description: 'Permite Eliminar un producto por el id',
  })
  @Delete(':id')
  deleteProduct(@Param('id') id: string): ProductDto {
    return this.productsService.deleteProduct(id);
  }
}
