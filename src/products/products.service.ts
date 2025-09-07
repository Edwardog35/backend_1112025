import { BadRequestException, HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import ProductDto from './dtos/product.dto';
import CreateProductDto from './dtos/createProduct.dto';
import UpdateProductDto from './dtos/updateProduct.dto';
import { State } from './enums/state.enum';
import { Category } from './enums/category.enum';

@Injectable()
export class ProductsService {

  private products: ProductDto[] = [];

  constructor() {
    this.products.push(new ProductDto(
      this.generarId(),
      "chaqueta invierno niño",
      "Chaqueta térmica impermeable para niños de 5 a 7 años, con forro polar interior y capucha desmontable.",
      Category.category1,
      4,
      35000,
      State.likeNew
      )
    );

    this.products.push(new ProductDto(
      this.generarId(),
        "pantalón jeans niña",
        "Jeans elasticados para niñas de 6 a 8 años, corte slim fit, color azul oscuro.",
        Category.category2,
        6,
        22000,
        State.lowUsage
      )
    );

    this.products.push(
      new ProductDto(
        this.generarId(),
        "zapatillas deportivas unisex",
        "Zapatillas deportivas livianas, con suela antideslizante y ventilación, tallas 28 a 33.",
        Category.category3,
        10,
        28000,
        State.withOutDetail
      )
    );

    this.products.push(
      new ProductDto(
        this.generarId(),
        "polerón niño",
        "Polerón de algodón con cierre frontal y bolsillos, ideal para días fríos de otoño e invierno.",
        Category.category4,
        5,
        18000,
        State.likeNew
      )
    );

    this.products.push(
      new ProductDto(
        this.generarId(),
        "vestido niña verano",
        "Vestido de algodón fresco, estampado floral, ideal para niñas de 3 a 5 años en días soleados.",
        Category.category5,
        3,
        25000,
        State.lowUsage
      )
    );

    this.products.push(
      new ProductDto(
        this.generarId(),
        "camisa manga larga niño",
        "Camisa de algodón 100%, color celeste, con botones al frente y bolsillo lateral.",
        Category.category6,
        7,
        21000,
        State.withOutDetail
      )
    );

    this.products.push(
      new ProductDto(
        this.generarId(),
        "falda plisada niña",
        "Falda plisada en tela ligera, color rosado pastel, con elástico ajustable en la cintura.",
        Category.category7,
        4,
        19000,
        State.likeNew
      )
    );

    this.products.push(
      new ProductDto(
        this.generarId(),
        "buzo deportivo unisex",
        "Conjunto deportivo de dos piezas (chaqueta + pantalón), material respirable, ideal para actividad física.",
        Category.category8,
        8,
        30000,
        State.lowUsage
      )
    );

    this.products.push(
      new ProductDto(
        this.generarId(),
        "chaqueta jeans niña",
        "Chaqueta de mezclilla clásica, resistente y con bolsillos frontales, tallas 6 a 10 años.",
        Category.category1,
        5,
        27000,
        State.withOutDetail
      )
    );

    this.products.push(
      new ProductDto(
        this.generarId(),
        "sandalias verano unisex",
        "Sandalias cómodas con ajuste de velcro, suela antideslizante, disponibles en tallas 25 a 30.",
        Category.category9,
        12,
        15000,
        State.likeNew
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

  getProducts = (category?: string, outstanding?: string, state?: string): ProductDto[] => {
    try {
      const outstandingTrue = outstanding?.toLowerCase().trim() === "true" ? true : false;
      const products = (category && outstanding && state) ? this.products.filter(product => product.category === category.toLowerCase().trim() && product.outstanding === outstandingTrue && product.state === state.toLowerCase().trim())
      : ( category && outstanding ) ? this.products.filter(product => product.category === category.toLowerCase().trim() && product.outstanding === outstandingTrue)
      : ( category && state ) ? this.products.filter(product => product.category === category.toLowerCase().trim() && product.state === state.toLowerCase().trim())
      : ( outstanding && state ) ? this.products.filter(product => product.outstanding === outstandingTrue && product.state === state.toLowerCase().trim())
      : category ? this.products.filter(product => product.category === category.toLowerCase().trim())
      : outstanding ? this.products.filter(product => product.outstanding === outstandingTrue)
      : state ? this.products.filter(product => product.state === state.toLowerCase().trim())
      : this.products;
      return products.sort((a, b) => Number(b.outstanding) - Number(a.outstanding));
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  }

  getProductById = (id?: number): ProductDto => {
    try {
      const product = this.products.find(product => product.id === id);
      if(!product) throw new NotFoundException("Ese producto no existe..");
      return product;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  }

  createProduct = (createProductDto: CreateProductDto): ProductDto => {
    try {
      if(!createProductDto.name || !createProductDto.descripction || !createProductDto.category || !createProductDto.quantity || !createProductDto.price || !createProductDto.state) throw new BadRequestException("Todos los campos son requeridos..");
      const productExist = this.products.find(product => product.name === createProductDto.name.toLowerCase().trim());
      if(productExist) throw new BadRequestException("Ese producto con ese nombre ya existe..");
      const newProduct = new ProductDto(
        this.generarId(),
        createProductDto.name,
        createProductDto.descripction,
        createProductDto.category,
        createProductDto.quantity,
        createProductDto.price,
        createProductDto.state
      );
      this.products.push(newProduct);
      return newProduct;
    } catch (error) {
      if(error instanceof HttpException) throw error;
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  updateProduct = (id: number, updateProductDto: UpdateProductDto): ProductDto => {
    try {
      let product = this.getProductById(id);
      product.name = updateProductDto.name ?? product.name;
      product.descripction = updateProductDto.descripction ?? product.descripction;
      product.category = updateProductDto.category ?? product.category;
      product.quantity = updateProductDto.quantity ?? product.quantity;
      product.price = updateProductDto.price ?? product.price;
      product.state = updateProductDto.state ?? product.state;
      return product;
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  changeOutstanding = (id: number): ProductDto => {
    try {
      let product = this.getProductById(id);
      product.outstanding = !product.outstanding
      return product;
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

  deleteProduct = (id: number): ProductDto => {
    try {
      const product = this.getProductById(id);
      const productDeleted = this.products.filter(product => product.id !== id);
      this.products = productDeleted;
      return product;
    } catch (error) {
      throw new InternalServerErrorException("Hubo un error en el backend..");
    }
  };

}
