import { Controller, Get } from '@nestjs/common';
import { EcommerceService } from './ecommerce.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import EcommerceDto from './dtos/e-commerce.dto';

@ApiTags('Documentación Ecommerce:')
@Controller('ecommerce')
export class EcommerceController {
  constructor(private readonly ecommerceService: EcommerceService) {}

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Informacion del ecommerce',
    type: EcommerceDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Informacion del ecommerce',
    description: 'Muestra toda la informacion de la ecommerce',
  })
  getEcommerce() {
    return this.ecommerceService.getEcommerce();
  }
}
