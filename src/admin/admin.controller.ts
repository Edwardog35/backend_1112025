import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ProductDao } from 'src/products/dao/product.dao';
import { ProductsService } from 'src/products/products.service';
import { UsersService } from 'src/users/users.service';

@Controller('admin')
export class AdminController {
  constructor(
    private readonly usersService: UsersService,
    private readonly productDao: ProductDao
  ) {}

  @Get('users-registered')
  @ApiResponse({
    status: 200,
    description: 'Cuenta todos los usuarios registrados',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Numero de usuarios registrados',
    description: 'Muestra la cantidad todos los usuarios registrados',
  })
  userRegistered(): number {
    const users = this.usersService.getUsers();
    return users.length;
  }

  @Get('users-logged')
  @ApiResponse({
    status: 200,
    description: 'Cuenta todos los usuarios logeados',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Numero de usuarios logeados',
    description: 'Muestra la cantidad todos los usuarios logeados',
  })
  usersLogged(): number {
    const users = this.usersService.getUsers();
    const usersLogged = users.filter((user) => user.isActive === true);
    return usersLogged.length;
  }

  @Get('all-products')
  @ApiResponse({
    status: 200,
    description: 'Obtenemos todos los productos',
  })
  @ApiResponse({
    status: 500,
    description: 'Error del servidor',
  })
  @ApiOperation({
    summary: 'Muestra todos los productos',
    description:
      'Muestra todos los productos, ya sean no disponibles o con stock igual a 0',
  })
  getAllProducts() {
    return this.productDao.getProducts();
  }
}
