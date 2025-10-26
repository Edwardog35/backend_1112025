import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import ProductDto from './dtos/product.dto';
import CreateProductDto from './dtos/createProduct.dto';
import UpdateProductDto from './dtos/updateProduct.dto';
import { State } from './enums/state.enum';
import { Category } from './enums/category.enum';
import { randomUUID } from 'crypto';
import { Gender } from './enums/gender.emun';

@Injectable()
export class ProductsService {
  products: ProductDto[] = [];

  constructor() {
    this.products.push(
      new ProductDto(
        randomUUID(),
        'chaqueta invierno niño',
        'Chaqueta térmica impermeable para niños de 5 a 7 años, con forro polar interior y capucha desmontable.',
        Category.category1,
        4,
        35000,
        State.likeNew,
        Gender.male,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'pantalón jeans niña',
        'Jeans elasticados para niñas de 6 a 8 años, corte slim fit, color azul oscuro.',
        Category.category2,
        6,
        22000,
        State.lowUsage,
        Gender.female,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'zapatillas deportivas unisex',
        'Zapatillas deportivas livianas, con suela antideslizante y ventilación, tallas 28 a 33.',
        Category.category3,
        10,
        28000,
        State.withOutDetail,
        Gender.unisex,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'polerón niño',
        'Polerón de algodón con cierre frontal y bolsillos, ideal para días fríos de otoño e invierno.',
        Category.category4,
        5,
        18000,
        State.likeNew,
        Gender.male,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'vestido niña verano',
        'Vestido de algodón fresco, estampado floral, ideal para niñas de 3 a 5 años en días soleados.',
        Category.category5,
        3,
        25000,
        State.lowUsage,
        Gender.female,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'camisa manga larga niño',
        'Camisa de algodón 100%, color celeste, con botones al frente y bolsillo lateral.',
        Category.category6,
        7,
        21000,
        State.withOutDetail,
        Gender.male,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'falda plisada niña',
        'Falda plisada en tela ligera, color rosado pastel, con elástico ajustable en la cintura.',
        Category.category7,
        4,
        19000,
        State.likeNew,
        Gender.female,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'buzo deportivo unisex',
        'Conjunto deportivo de dos piezas (chaqueta + pantalón), material respirable, ideal para actividad física.',
        Category.category8,
        8,
        30000,
        State.lowUsage,
        Gender.unisex,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'chaqueta jeans niña',
        'Chaqueta de mezclilla clásica, resistente y con bolsillos frontales, tallas 6 a 10 años.',
        Category.category1,
        5,
        27000,
        State.withOutDetail,
        Gender.female,
      ),
    );

    this.products.push(
      new ProductDto(
        randomUUID(),
        'sandalias verano unisex',
        'Sandalias cómodas con ajuste de velcro, suela antideslizante, disponibles en tallas 25 a 30.',
        Category.category9,
        12,
        15000,
        State.likeNew,
        Gender.unisex,
      ),
    );
  }

  getProducts = (
    category?: string,
    state?: string,
    gender?: string,
  ): ProductDto[] => {
    try {
      const products =
        category && state && gender
          ? this.products.filter(
              (product) =>
                product.category === category.toLowerCase().trim() &&
                product.state === state.toLowerCase().trim() &&
                product.gender === gender.toLowerCase().trim(),
            )
          : category && state
            ? this.products.filter(
                (product) =>
                  product.category === category.toLowerCase().trim() &&
                  product.state === state.toLowerCase().trim(),
              )
            : category && gender
              ? this.products.filter(
                  (product) =>
                    product.category === category.toLowerCase().trim() &&
                    product.gender === gender.toLowerCase().trim(),
                )
              : state && gender
                ? this.products.filter(
                    (product) =>
                      product.state === state.toLowerCase().trim() &&
                      product.gender === gender.toLowerCase().trim(),
                  )
                : category
                  ? this.products.filter(
                      (product) =>
                        product.category === category.toLowerCase().trim(),
                    )
                  : state
                    ? this.products.filter(
                        (product) =>
                          product.state === state.toLowerCase().trim(),
                      )
                    : gender
                      ? this.products.filter(
                          (product) =>
                            product.gender === gender.toLowerCase().trim(),
                        )
                      : this.products;
      return products
        .sort((a, b) => Number(b.outstanding) - Number(a.outstanding))
        .filter((product) => product.available === true);
    } catch (error) {
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  getProductById = (id?: string): ProductDto => {
    try {
      const product = this.products.find((product) => product.id === id);
      if (!product) throw new NotFoundException('Ese producto no existe..');
      return product;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  createProduct = (createProductDto: CreateProductDto): ProductDto => {
    try {
      const productExist = this.products.find(
        (product) =>
          product.name === createProductDto.name.toLowerCase().trim(),
      );

      console.log('existe:', productExist);
      if (productExist)
        throw new BadRequestException(
          'Ese producto con ese nombre ya existe..',
        );
      const newProduct = new ProductDto(
        randomUUID(),
        createProductDto.name,
        createProductDto.descripction,
        createProductDto.category,
        createProductDto.quantity,
        createProductDto.price,
        createProductDto.state,
        createProductDto.gender,
      );
      this.products.push(newProduct);
      return newProduct;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  updateProduct = (
    id: string,
    updateProductDto: UpdateProductDto,
  ): ProductDto => {
    try {
      let product = this.getProductById(id);
      const productExist = this.products.find(
        (product) =>
          product.name === updateProductDto?.name?.toLowerCase().trim() &&
          product.id !== id,
      );
      if (productExist)
        throw new BadRequestException(
          'Ese producto con ese nombre ya existe..',
        );
      product.name = updateProductDto.name ?? product.name;
      product.descripction =
        updateProductDto.descripction ?? product.descripction;
      product.category = updateProductDto.category ?? product.category;
      product.quantity = updateProductDto.quantity ?? product.quantity;
      product.price = updateProductDto.price ?? product.price;
      product.state = updateProductDto.state ?? product.state;
      product.gender = updateProductDto.gender ?? product.gender;
      return product;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  changeOutstanding = (id: string): ProductDto => {
    try {
      let product = this.getProductById(id);
      product.outstanding = !product.outstanding;
      return product;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  deleteProduct = (id: string): ProductDto => {
    try {
      const product = this.getProductById(id);
      const productDeleted = this.products.filter(
        (product) => product.id !== id,
      );
      this.products = productDeleted;
      return product;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };

  changeAvailable = (id: string): ProductDto => {
    try {
      let product = this.getProductById(id);
      product.available = !product.available;
      return product;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Hubo un error en el backend..');
    }
  };
}
