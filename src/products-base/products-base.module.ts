import { Module } from '@nestjs/common';
import { ProductsBaseService } from './products-base.service';
import { ProductsBaseController } from './products-base.controller';
import { ProductsBase } from './entities/products-base.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Brand } from 'src/brands/entities/brand.entity';
import { ProductVariant } from 'src/products-variants/entities/products-variant.entity';

@Module({
   imports: [TypeOrmModule.forFeature([ProductsBase, Brand, ProductVariant])],
  controllers: [ProductsBaseController],
  providers: [ProductsBaseService],
})
export class ProductsBaseModule {}
