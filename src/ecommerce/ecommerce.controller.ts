import { Controller, Get } from '@nestjs/common';
import { EcommerceService } from './ecommerce.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags("Documentación Ecommerce:")
@Controller('ecommerce')
export class EcommerceController {

    constructor( private readonly ecommerceService: EcommerceService ) {};

    @ApiResponse({ status: 200, description: "Informacion del ecommerce" })
    @ApiOperation({ summary: "Informacion del ecommerce", description: "Muestra toda la informacion de la ecommerce" })
    @Get()
    getEcommerce() {
        return this.ecommerceService.getEcommerce();
    };

};
