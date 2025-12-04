import {
  Controller,
  Post,
  Get,
  Body,
  Param,
} from '@nestjs/common';
import { PurchasesService } from './purchase.service';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Purchases')
@Controller('purchases')
export class PurchasesController {
  constructor(private readonly purchasesService: PurchasesService) {}

  @Post()
  @ApiOperation({ summary: 'Registrar una nueva compra por supplier, aumenta el stock y descuenta de caja' })
  create(@Body() dto: CreatePurchaseDto) {
    return this.purchasesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las compras' })
  findAll() {
    return this.purchasesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una compra por ID' })
  findOne(@Param('id') id: string) {
    return this.purchasesService.findOne(id);
  }
}
