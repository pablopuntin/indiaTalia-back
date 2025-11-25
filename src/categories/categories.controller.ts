// import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseUUIDPipe } from '@nestjs/common';
// import { CategoriesService } from './categories.service';
// import { CreateCategoryDto } from './dto/create-category.dto';
// import { UpdateCategoryDto } from './dto/update-category.dto';
// import { AuthGuard } from '@nestjs/passport';
// import { AuthSwagger } from 'src/auth/decorators/auth-swagger.decorator';
// import { ApiOperation } from '@nestjs/swagger';
// import { Roles } from 'src/auth/decorators/roles.decorator';
// import { RolesGuard } from 'src/auth/guards/roles.guard';

// @Controller('categories')
// export class CategoriesController {
//   constructor(private readonly categoriesService: CategoriesService) {}

// // Crear categoría
// @AuthSwagger()
// @UseGuards(AuthGuard('jwt'), RolesGuard)
// @Roles('superadmin', 'admin')
//   @ApiOperation({ summary: 'Crear nuevas categorias' })
//   @Post()
//   create(@Body() createCategoryDto: CreateCategoryDto) {
//     return this.categoriesService.create(createCategoryDto);
//   }

// // Listar categorías activas
// @AuthSwagger()
// @UseGuards(AuthGuard('jwt'), RolesGuard)
// @Roles('superadmin', 'admin')
//   @ApiOperation({ summary: 'Mostrar todas las categorias activas' })
//   @Get()
//   findAll() {
//     return this.categoriesService.findAll();
//   }

//   // Listar categorías inactivas
//    // @AuthSwagger()
//  // @UseGuards(AuthGuard('jwt'), RolesGuard)
//  // @Roles('superadmin')
//   @ApiOperation({ summary: 'Mostrar todas las categorias inactivas' })
//   @Get('inactive')
//   findInactive() {
//     return this.categoriesService.findInactive();
//   }

//   // Obtener categoría por id
//    // @AuthSwagger()
//  // @UseGuards(AuthGuard('jwt'), RolesGuard)
//  // @Roles('superadmin')
//   @ApiOperation({ summary: 'Mostrar categoria por id' })
//   @Get(':id')
//   findOne(@Param('id', ParseUUIDPipe) id: string) {
//     return this.categoriesService.findOne(id);
//   }

//   // Actualizar categoría
//    // @AuthSwagger()
//  // @UseGuards(AuthGuard('jwt'), RolesGuard)
//  // @Roles('superadmin')
//   @ApiOperation({ summary: 'Modificar categoria' })
//   @Patch(':id')
//   update(@Param('id', ParseUUIDPipe) id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
//     return this.categoriesService.update(id, updateCategoryDto);
//   }

//   // Eliminar (desactivar) categoría
//    // @AuthSwagger()
//  // @UseGuards(AuthGuard('jwt'), RolesGuard)
//  // @Roles('superadmin')
//   @ApiOperation({ summary: 'Eliminar (desactivar) categoria' })
//   @Delete(':id')
//   remove(@Param('id', ParseUUIDPipe) id: string) {
//     return this.categoriesService.remove(id);
//   }

//   // Restaurar categoría inactiva
//  // @AuthSwagger()
//  // @UseGuards(AuthGuard('jwt'), RolesGuard)
//  // @Roles('superadmin')
//   @ApiOperation({ summary: 'Restaurar categoria inactiva' })
//   @Patch(':id/restore')
//   restore(@Param('id', ParseUUIDPipe) id: string) {
//     return this.categoriesService.restore(id);
//   }

// // @AuthSwagger()
//  // @UseGuards(AuthGuard('jwt'), RolesGuard)
//  // @Roles('superadmin')  
//   @ApiOperation({ summary: 'Obtener marcas asociadas a una categoría' })
// @Get(':id/brands')
// findBrandsByCategory(@Param('id', ParseUUIDPipe) id: string) {
//   return this.categoriesService.findBrandsWithProducts(id);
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
  Delete,
  Patch,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una categoría' })
  @ApiBody({ type: CreateCategoryDto })
  create(@Body() dto: CreateCategoryDto) {
    return this.categoriesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las categorías activas' })
  findAll() {
    return this.categoriesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener categoría por ID' })
  @ApiParam({ name: 'id', description: 'UUID de la categoría' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.categoriesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una categoría' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateCategoryDto,
  ) {
    return this.categoriesService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Desactivar una categoría' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.categoriesService.remove(id);
  }

  @Get(':id/brands')
  @ApiOperation({ summary: 'Obtener marcas + productos de una categoría' })
  findBrands(@Param('id', ParseUUIDPipe) id: string) {
    return this.categoriesService.findBrandsWithProducts(id);
  }
}
