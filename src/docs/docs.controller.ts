import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Category } from 'src/products/enums/category.enum';
import { Gender } from 'src/products/enums/gender.emun';
import { Outstanding } from 'src/products/enums/outstanding.enum';
import { State } from 'src/products/enums/state.enum';
import { Role } from 'src/users/enums/role.enum';

@Controller('docs')
export class DocsController {
  @Get('products-categories')
  @ApiResponse({ status: 200, description: 'Todos las categorias' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Muestra las Categorias',
    description:
      'Muestra todas las categorias de los productos utilizadas para filtrar',
  })
  getCategoriesFromProducts(): Category[] {
    return Object.values(Category);
  }

  @Get('products-genders')
  @ApiResponse({ status: 200, description: 'Todos los generos' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Muestra los Generos',
    description:
      'Muestra todos las generos de los productos utilizadas para filtrar',
  })
  getGenderFromProducts(): Gender[] {
    return Object.values(Gender);
  }

  @Get('products-outstanding')
  @ApiResponse({ status: 200, description: 'Todos los destacados' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Muestra los Destacados',
    description:
      'Muestra todos las destacados de los productos utilizadas para filtrar',
  })
  getOutstandingFromProducts(): Outstanding[] {
    return Object.values(Outstanding);
  }

  @Get('products-states')
  @ApiResponse({ status: 200, description: 'Todos los estados' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Muestra los Estados',
    description:
      'Muestra todos los estados de los productos utilizadas para filtrar',
  })
  getStateFromProducts(): State[] {
    return Object.values(State);
  }

  @Get('users-role')
  @ApiResponse({ status: 200, description: 'Todos los roles' })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Muestra los roles',
    description: 'Muestra todos los roles de los usuarios',
  })
  getRoleFromUsers(): Role[] {
    return Object.values(Role);
  }
}
