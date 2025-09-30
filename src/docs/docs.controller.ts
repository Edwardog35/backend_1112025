import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Category, categoryArray } from 'src/products/enums/category.enum';
import { Gender, genderArray } from 'src/products/enums/gender.emun';
import { Outstanding, outstandingArray } from 'src/products/enums/outstanding.enum';
import { State, stateArray } from 'src/products/enums/state.enum';

@Controller('docs')
export class DocsController {

    @Get('products/categories')
    @ApiResponse({ status: 200, description: 'Todos las categorias' })
    @ApiOperation({
        summary: 'Muestra las Categorias',
        description:
        'Muestra todas las categorias de los productos utilizadas para filtrar',
    })
    getCategoriesFromProducts(): Category[] {
        return categoryArray;
    };

    @Get('products/genders')
    @ApiResponse({ status: 200, description: 'Todos los generos' })
    @ApiOperation({
        summary: 'Muestra los Generos',
        description:
        'Muestra todos las generos de los productos utilizadas para filtrar',
    })
    getGenderFromProducts(): Gender[] {
        return genderArray;
    };

    @Get('products/outstandings')
    @ApiResponse({ status: 200, description: 'Todos los destacados' })
    @ApiOperation({
        summary: 'Muestra los Destacados',
        description:
        'Muestra todos las destacados de los productos utilizadas para filtrar',
    })
    getOutstandingFromProducts(): Outstanding[] {
        return outstandingArray;
    };

    @Get('products/states')
    @ApiResponse({ status: 200, description: 'Todos los estados' })
    @ApiOperation({
        summary: 'Muestra los Estados',
        description:
        'Muestra todos los estados de los productos utilizadas para filtrar',
    })
    getStateFromProducts(): State[] {
        return stateArray;
    };

};
