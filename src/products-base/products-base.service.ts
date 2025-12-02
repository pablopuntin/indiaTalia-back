import { CreateProductsBaseDto } from './dto/create-products-base.dto';
import { UpdateProductsBaseDto } from './dto/update-products-base.dto';
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductsBase } from './entities/products-base.entity';
import { Brand } from 'src/brands/entities/brand.entity';
import { ProductVariant } from 'src/products-variants/entities/products-variant.entity';

@Injectable()
export class ProductsBaseService {
  constructor(
    @InjectRepository(ProductsBase)
    private readonly productsBaseRepository: Repository<ProductsBase>,

    @InjectRepository(Brand)
    private readonly brandsRepository: Repository<Brand>,

    @InjectRepository(ProductVariant)
    private readonly variantsRepository: Repository<ProductVariant>,
  ) {}

  // ---------------------------------------------------------------------------
  // CREATE
  // ---------------------------------------------------------------------------
  // async create(dto: any) {
  //   const { name, description, brandId } = dto;

  //   const brand = await this.brandsRepository.findOne({
  //     where: { id: brandId, isActive: true },
  //   });

  //   if (!brand) {
  //     throw new BadRequestException('Brand not found or inactive');
  //   }

  //   const productBase = this.productsBaseRepository.create({
  //     name,
  //     description,
  //     brand,
  //   });

  //   return await this.productsBaseRepository.save(productBase);
  // }
  //refactor
  async create(dto: CreateProductsBaseDto) {
  const brand = await this.brandsRepository.findOne({ where: { id: dto.brandId } });

  if (!brand) {
    throw new NotFoundException(`Brand with ID ${dto.brandId} not found`);
  }

  const productBase = this.productsBaseRepository.create({
    name: dto.name,
    description: dto.description,
    //imgURL: dto.imgURL,
    brand
  });

  return await this.productsBaseRepository.save(productBase);
}


  // ---------------------------------------------------------------------------
  // FIND ALL
  // ---------------------------------------------------------------------------
  async findAll(includeInactive = false) {
    return await this.productsBaseRepository.find({
      where: includeInactive ? {} : { isActive: true },
      relations: ['brand', 'variants'],
    });
  }

  // ---------------------------------------------------------------------------
  // FIND ONE
  // ---------------------------------------------------------------------------
  async findOne(id: string, includeInactive = false) {
    const product = await this.productsBaseRepository.findOne({
      where: includeInactive ? { id } : { id, isActive: true },
      relations: ['brand', 'variants'],
    });

    if (!product) {
      throw new NotFoundException('Product base not found');
    }

    return product;
  }

  // ---------------------------------------------------------------------------
  // UPDATE
  // ---------------------------------------------------------------------------
  async update(id: string, dto: any) {
    const productBase = await this.productsBaseRepository.findOne({
      where: { id },
      relations: ['brand'],
    });

    if (!productBase) {
      throw new NotFoundException('Product base not found');
    }

    const { name, description, brandId } = dto;

    if (brandId) {
      const brand = await this.brandsRepository.findOne({
        where: { id: brandId, isActive: true },
      });

      if (!brand) {
        throw new BadRequestException('Brand not found or inactive');
      }

      productBase.brand = brand;
    }

    if (name !== undefined) productBase.name = name;
    if (description !== undefined) productBase.description = description;

    return await this.productsBaseRepository.save(productBase);
  }

  // ---------------------------------------------------------------------------
  // LOGICAL DELETE
  // ---------------------------------------------------------------------------
  async deactivate(id: string) {
    const productBase = await this.productsBaseRepository.findOne({
      where: { id, isActive: true },
      relations: ['variants'],
    });

    if (!productBase) {
      throw new NotFoundException('Product base not found or already inactive');
    }

    // 🔥 1. Desactivar el producto base
    productBase.isActive = false;
    await this.productsBaseRepository.save(productBase);

    // 🔥 2. Desactivar también todas sus variantes
    await this.variantsRepository.update(
      { productBase: { id } },
      { isActive: false },
    );

    return { message: 'Product base and variants deactivated', id };
  }

  //metodo para obtener una variante asociado a un productbase
  async findVariantsByProductBase(productBaseId: string) {
  const productBase = await this.productsBaseRepository.findOne({
    where: { id: productBaseId, isActive: true },
    relations: ['variants'],
  });

  if (!productBase) {
    throw new NotFoundException('Producto base no encontrado');
  }

  return productBase.variants.filter(v => v.isActive);
}

}
