import { BadRequestException, HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import Product from './models/product.model';
import CreateProductDto from './dtos/createProduct.dto';
import UpdateProductDto from './dtos/updateProduct.dto';

@Injectable()
export class ProductsService {

  private products: Product[] = [];

  constructor() {
    this.products.push(new Product(this.generarId(), "polera niño", "polera de verano especial para niños de 4 años", "poleras", 2, 10000)),
    this.products.push(new Product(this.generarId(), "falda niña", "falda de primavera especial para niñas de 3 años", "faldas", 1, 15000)),
    this.products.push(new Product(this.generarId(), "buzo niño/a", "buzo especial para niños de 3-5 años, toda temporada", "buzos", 3, 20000))
  };

  private generarId = (): number => {
    let idMayor = 0;
    this.products.forEach(item => {
        if (item.id > idMayor) {
          idMayor = item.id;
        }
    });
    return idMayor + 1;
  };

  getProducts = (category?: string): Product[] => {
    try {
      if (!category || category === null) return this.products;
      const productosFiltrados = this.products.filter(product => product.category === category.toLowerCase().trim());
      if(productosFiltrados.length === 0) throw new NotFoundException("Esa categoria no existe..");
      return productosFiltrados;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  }

  getProductById = (id?: number): Product => {
    try {
      const product = this.products.find(product => product.id === id);
      if(!product) throw new NotFoundException("Ese producto no existe..");
      return product;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  }

  createProduct = (createProductDto: CreateProductDto): Product => {
    try {
      if(!createProductDto.name || !createProductDto.descripction || !createProductDto.category || !createProductDto.quantity || !createProductDto.price) throw new BadRequestException("Todos los campos son requeridos..");
      const productExist = this.products.find(product => product.name === createProductDto.name.toLowerCase().trim());
      if(productExist) throw new BadRequestException("Ese producto con ese nombre ya existe..");
      const newProduct = new Product(
        this.generarId(),
        createProductDto.name,
        createProductDto.descripction,
        createProductDto.category,
        createProductDto.quantity,
        createProductDto.price
      );
      this.products.push(newProduct);
      return newProduct;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  updateProduct = (id: number, updateProductDto: UpdateProductDto): Product => {
    try {
      let product = this.getProductById(id);
      if(!product) throw new NotFoundException("Ese producto no existe..");
      product.name = updateProductDto.name ?? product.name;
      product.descripction = updateProductDto.descripction ?? product.descripction;
      product.category = updateProductDto.category ?? product.category;
      product.quantity = updateProductDto.quantity ?? product.quantity;
      product.price = updateProductDto.price ?? product.price;
      return product;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  deleteProduct = (id: number): Product => {
    try {
      const product = this.getProductById(id);
      if(!product) throw new NotFoundException("Ese producto no existe..");
      const productDeleted = this.products.filter(product => product.id !== id);
      this.products = productDeleted;
      return product;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  addProductToCart = (id: number) => {
    try {
      return `Producto con id: ${id} fue agregado al carrito`;
    } catch (error) {
      console.log(error.message);
    }
  }
  
}
