// import { Roles } from 'src/auth/decorators/roles.decorator';
// import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseUUIDPipe } from '@nestjs/common';
// import { CreateBrandDto } from './dto/create-brand.dto';
// import { UpdateBrandDto } from './dto/update-brand.dto';
// import { AuthSwagger } from 'src/auth/decorators/auth-swagger.decorator';
// import { ApiOperation } from '@nestjs/swagger';
// import { AuthGuard } from '@nestjs/passport';
// import { RolesGuard } from 'src/auth/guards/roles.guard';
// import { BrandsService } from './brands.service';
// import { CategoriesService } from 'src/categories/categories.service';

// @Controller('brands')
// export class BrandsController {
//   constructor(private readonly brandsService: BrandsService  ) {}

//   @AuthSwagger()
//      @UseGuards(AuthGuard('jwt'), RolesGuard)
//      @Roles('superadmin,', 'admin')
//      @ApiOperation({ summary: 'Crear nuevas marcas' })
//    @Post()
//    createBrand(@Body() createBrandDto: CreateBrandDto) {
//      return this.brandsService.createBrand(createBrandDto);
//    }
 
//     @AuthSwagger()
//      @UseGuards(AuthGuard('jwt'), RolesGuard)
//      @Roles('superadmin', 'admin')
//      @ApiOperation({ summary: 'Mostrar todas las marcas' })
//    @Get()
//    findAllBrand() {
//      return this.brandsService.findAllBrand();
//    }
 
//     @AuthSwagger()
//      @UseGuards(AuthGuard('jwt'), RolesGuard)
//      @Roles('superadmin', 'admin')
//      @ApiOperation({ summary: 'Mostrar marcas por id' })
//    @Get(':id')
//    findOne(@Param('id', ParseUUIDPipe) id: string) {
//      return this.brandsService.findOne(id);
//    }
 
//     @AuthSwagger()
//      @UseGuards(AuthGuard('jwt'), RolesGuard)
//      @Roles('superadmin', 'admin')
//      @ApiOperation({ summary: 'modificar marca' })
//    @Patch(':id')
//    update(@Param('id', ParseUUIDPipe) id: string, @Body() updateBrandDto: UpdateBrandDto) {
//      return this.brandsService.update(id, updateBrandDto);
//    }
 
//   //  @AuthSwagger()
//   //  @UseGuards(AuthGuard('jwt'), RolesGuard)
//   //  @Roles('superadmin')
//    @ApiOperation({ summary: 'eliminar marcas' })
//    @Delete(':id')
//    remove(@Param('id', ParseUUIDPipe) id: string) {
//      return this.brandsService.remove(id);
//    }

//    @ApiOperation({ summary: 'Obtener productos base asociados a una marca' })
// @Get(':id/products-base')
// findProductsBaseByBrand(@Param('id', ParseUUIDPipe) id: string) {
//   return this.brandsService.findProductsBaseByBrand(id);
// }
 
// }

//refactor
import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';
import { BrandsService } from './brands.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';

@ApiTags('Brands')
@Controller('brands')
export class BrandsController {
  constructor(private readonly brandsService: BrandsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una marca' })
  @ApiBody({ type: CreateBrandDto })
  create(@Body() dto: CreateBrandDto) {
    return this.brandsService.createBrand(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una marca por ID' })
  @ApiParam({ name: 'id', description: 'UUID de la marca' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.brandsService.findOne(id);
  }
}
