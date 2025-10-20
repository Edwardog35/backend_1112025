import { Controller, Get, ParseEnumPipe, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import ProductDto from 'src/products/dtos/product.dto';
import { Category } from 'src/products/enums/category.enum';
import { Gender } from 'src/products/enums/gender.emun';
import { Outstanding } from 'src/products/enums/outstanding.enum';
import { State } from 'src/products/enums/state.enum';
import { ProductsService } from 'src/products/products.service';

@ApiTags('Documentación Home:')
@Controller('home')
export class HomeController {
  constructor(private readonly productsService: ProductsService) {}

  @ApiResponse({ status: 200, description: 'Ultimos productos' })
  @ApiOperation({
    summary: 'Ultimos productos agregados',
    description: 'Muestra los ultimos 5 productos agregados',
  })
  @ApiQuery({
    name: 'quantity',
    required: true,
    type: String,
    description: 'Cantidad de productos que deseas ver (obligatorio)',
    default: '5',
  })
  @Get('ultimos-productos-agregados')
  ultimosProductosAgregados(@Query('quantity') quantity: string): ProductDto[] {
    return this.productsService
      .getProducts()
      .slice(-Number(quantity))
      .reverse();
  }

  @ApiResponse({ status: 200, description: 'Productos destacados' })
  @ApiOperation({
    summary: 'Productos destacados',
    description: 'Muestra todos los productos destacados',
  })
  @ApiQuery({
    name: 'outstanding',
    required: true,
    type: String,
    description: 'Si es un Producto destacado no (obligatorio)',
    enum: [Outstanding.true, Outstanding.false],
  })
  @Get('productos-destacados')
  productosDestacados(@Query('outstanding', new ParseEnumPipe(Outstanding)) outstanding: string): ProductDto[] {
    const outstandingTrue = outstanding?.toLowerCase().trim() === 'true' ? true : false;
    return this.productsService
      .getProducts()
      .filter((product) => product.outstanding === outstandingTrue);
  }

  @ApiResponse({ status: 200, description: 'Productos por categoria' })
  @ApiOperation({
    summary: 'Productos por categoria',
    description: 'Muestra todos los productos de una categoria determinada',
  })
  @ApiQuery({
    name: 'category',
    required: true,
    type: String,
    description: 'Categoría del producto (obligatorio)',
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
  @Get('productos-por-categoria')
  productosPorCategoria(@Query('category', new ParseEnumPipe(Category)) category: string): ProductDto[] {
    return this.productsService
      .getProducts()
      .filter((product) => product.category === category.toLowerCase().trim());
  }

  @ApiResponse({ status: 200, description: 'Productos por estado' })
  @ApiOperation({
    summary: 'Productos por estado',
    description: 'Muestra todos los productos de un estado determinado',
  })
  @ApiQuery({
    name: 'state',
    required: true,
    type: String,
    description: 'Estado del producto (obligatorio)',
    enum: [State.withOutDetail, State.likeNew, State.lowUsage],
  })
  @Get('productos-por-estado')
  productosPorEstado(@Query('state', new ParseEnumPipe(State)) state: string): ProductDto[] {
    return this.productsService
      .getProducts()
      .filter((product) => product.state === state.toLowerCase().trim());
  }

  @ApiResponse({ status: 200, description: 'Productos por genero' })
  @ApiOperation({
    summary: 'Productos por genero',
    description: 'Muestra todos los productos de un genero determinado',
  })
  @ApiQuery({
    name: 'gender',
    required: true,
    type: String,
    description: 'Estado del producto (obligatorio)',
    enum: [Gender.male, Gender.female, Gender.unisex],
  })
  @Get('productos-por-genero')
  productosPorGenero(@Query('gender', new ParseEnumPipe(Gender)) gender: string): ProductDto[] {
    return this.productsService
      .getProducts()
      .filter((product) => product.gender === gender.toLowerCase().trim());
  }

  @ApiResponse({ status: 200, description: 'Productos mas baratos' })
  @ApiOperation({
    summary: 'Productos mas baratos',
    description:
      'Muestra los productos mas baratos dela coleccion de productos',
  })
  @ApiQuery({
    name: 'quantity',
    required: true,
    type: String,
    description: 'Cantidad de productos que deseas ver (obligatorio)',
    default: '5',
  })
  @Get('productos-mas-baratos')
  productosMasBaratos(@Query('quantity') quantity: string): ProductDto[] {
    return this.productsService
      .getProducts()
      .sort((a, b) => a.price - b.price)
      .slice(0, Number(quantity));
  }
}
