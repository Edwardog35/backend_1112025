import { BadRequestException, HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import Product from './models/product.model';
import CreateProductDto from './dtos/createProduct.dto';
import UpdateProductDto from './dtos/updateProduct.dto';

@Injectable()
export class ProductsService {

  products: Product[] = [];

  constructor() {
    this.products.push(new Product(
      this.generarId(),
      "chaqueta invierno niño",
      "Chaqueta térmica impermeable para niños de 5 a 7 años, con forro polar interior y capucha desmontable.",
      "chaquetas",
      4,
      35000,
      true
      )
    );

    this.products.push(new Product(
      this.generarId(),
        "pantalón jeans niña",
        "Jeans elasticados para niñas de 6 a 8 años, corte slim fit, color azul oscuro.",
        "pantalones",
        6,
        22000,
        true
      )
    );

    this.products.push(
      new Product(
        this.generarId(),
        "zapatillas deportivas unisex",
        "Zapatillas deportivas livianas, con suela antideslizante y ventilación, tallas 28 a 33.",
        "zapatillas",
        10,
        28000,
        true
      )
    );

    this.products.push(
      new Product(
        this.generarId(),
        "polerón niño",
        "Polerón de algodón con cierre frontal y bolsillos, ideal para días fríos de otoño e invierno.",
        "polerones",
        5,
        18000,
        false
      )
    );

    this.products.push(
      new Product(
        this.generarId(),
        "vestido niña verano",
        "Vestido de algodón fresco, estampado floral, ideal para niñas de 3 a 5 años en días soleados.",
        "vestidos",
        3,
        25000,
        false
      )
    );

    this.products.push(
      new Product(
        this.generarId(),
        "camisa manga larga niño",
        "Camisa de algodón 100%, color celeste, con botones al frente y bolsillo lateral.",
        "camisas",
        7,
        21000,
        false
      )
    );

    this.products.push(
      new Product(
        this.generarId(),
        "falda plisada niña",
        "Falda plisada en tela ligera, color rosado pastel, con elástico ajustable en la cintura.",
        "faldas",
        4,
        19000,
        false
      )
    );

    this.products.push(
      new Product(
        this.generarId(),
        "buzo deportivo unisex",
        "Conjunto deportivo de dos piezas (chaqueta + pantalón), material respirable, ideal para actividad física.",
        "buzos",
        8,
        30000,
        false
      )
    );

    this.products.push(
      new Product(
        this.generarId(),
        "chaqueta jeans niña",
        "Chaqueta de mezclilla clásica, resistente y con bolsillos frontales, tallas 6 a 10 años.",
        "chaquetas",
        5,
        27000,
        false
      )
    );

    this.products.push(
      new Product(
        this.generarId(),
        "sandalias verano unisex",
        "Sandalias cómodas con ajuste de velcro, suela antideslizante, disponibles en tallas 25 a 30.",
        "sandalias",
        12,
        15000,
        false
      )
    );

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
        createProductDto.price,
        createProductDto.outstanding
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

  changeOutstanding = (id: number): Product => {
    try {
      let product = this.getProductById(id);
      if(!product) throw new NotFoundException("Ese producto no existe..");
      product.outstanding = !product.outstanding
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

}
