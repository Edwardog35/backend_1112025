import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UltimosProductosAgregadosService } from './ultimos-productos-agregados/ultimos-productos-agregados.service';

@ApiTags("Documentación Home:")
@Controller('home')
export class HomeController {

    constructor( 
        private readonly ultimosProductosAgregadosService: UltimosProductosAgregadosService,
        
    ){};

    @Get()
    ultimosProductosAgregados() {
        return this.ultimosProductosAgregadosService.ultimosProductosAgregados().slice(-5);
    };

    

};
