import { Controller, Get, Param, ParseBoolPipe } from '@nestjs/common';
import { DestacadosService } from './destacados/destacados.service';
import Product from 'src/products/models/product.model';
import { ApiParam } from '@nestjs/swagger';

@Controller('home')
export class HomeController {

    constructor(private readonly destacadosService: DestacadosService) {}
    
    
    @ApiParam({name: 'outstanding', description: 'Parametro para buscar un producto destacado'})
    @Get(':outstanding')
    getOustandingProducts(@Param('outstanding', ParseBoolPipe) outsanding: boolean): Product[] {
        return this.destacadosService.getOutstandingProducts(outsanding)
    }

    

    

};
