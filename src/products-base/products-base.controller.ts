import { Roles } from 'src/auth/decorators/roles.decorator';
import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { AuthSwagger } from 'src/auth/decorators/auth-swagger.decorator';
import { ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { CreateProductsBaseDto } from './dto/create-products-base.dto';
import { ProductsBaseService } from './products-base.service';
import { UpdateProductsBaseDto } from './dto/update-products-base.dto';

@Controller('products-base')
export class ProductsBaseController {
  constructor(private readonly productsBaseService: ProductsBaseService) {}

  // @AuthSwagger()
  //    @UseGuards(AuthGuard('jwt'), RolesGuard)
  //    @Roles('superadmin,', 'admin')
     @ApiOperation({ summary: 'Crear nuevos productos' })
   @Post()
   create(@Body() createProductsBaseDto: CreateProductsBaseDto) {
     return this.productsBaseService.create(createProductsBaseDto);
   }
 
    // @AuthSwagger()
    //  @UseGuards(AuthGuard('jwt'), RolesGuard)
    //  @Roles('superadmin', 'admin')
     @ApiOperation({ summary: 'Mostrar todos los productos' })
   @Get()
   findAll() {
     return this.productsBaseService.findAll();
   }
 
    // @AuthSwagger()
    //  @UseGuards(AuthGuard('jwt'), RolesGuard)
    //  @Roles('superadmin', 'admin')
     @ApiOperation({ summary: 'Mostrar productos por id' })
   @Get(':id')
   findOne(@Param('id', ParseUUIDPipe) id: string) {
     return this.productsBaseService.findOne(id);
   }
 
    // @AuthSwagger()
    //  @UseGuards(AuthGuard('jwt'), RolesGuard)
    //  @Roles('superadmin', 'admin')
     @ApiOperation({ summary: 'modificar productos' })
   @Patch(':id')
   update(@Param('id', ParseUUIDPipe) id: string, @Body() updateProductsBaseDto: UpdateProductsBaseDto) {
     return this.productsBaseService.update(id, updateProductsBaseDto);
   }
 
  //  @AuthSwagger()
  //  @UseGuards(AuthGuard('jwt'), RolesGuard)
  //  @Roles('superadmin')
  @ApiOperation({ summary: 'Desactivar un producto base (borrado lógico)' })
@Delete(':id')
deactivate(@Param('id', ParseUUIDPipe) id: string) {
  return this.productsBaseService.deactivate(id);
}

//endpoint para obtener variantes asociados a un productbase
@Get(':id/variants')
@ApiOperation({ summary: 'Obtener variantes de un producto base' })
findVariants(@Param('id', ParseUUIDPipe) id: string) {
  return this.productsBaseService.findVariantsByProductBase(id);
}


}
