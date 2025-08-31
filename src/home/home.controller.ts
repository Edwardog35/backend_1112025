import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UltimosProductosAgregadosService } from './ultimos-productos-agregados/ultimos-productos-agregados.service';

@ApiTags("Documentación Home:")
@Controller('home')
export class HomeController {

    constructor( private readonly ultimosProductosAgregadosService: UltimosProductosAgregadosService ){};

    @ApiResponse({ status: 200, description: "Ultimos productos" })
    @ApiOperation({ summary: "Ultimos productos agregados", description: "Muestra los ultimos 5 productos agregados" })
    @Get('ultimos-productos-agregados')
    ultimosProductosAgregados() {
        return this.ultimosProductosAgregadosService.ultimosProductosAgregados().slice(-5);
    };

};
