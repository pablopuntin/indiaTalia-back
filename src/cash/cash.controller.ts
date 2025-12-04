import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CashService } from './cash.service';
import { CreateCashMovementDto } from './dto/create-cash-movement.dto';
import { AuthSwagger } from 'src/auth/decorators/auth-swagger.decorator';
import { UseGuards } from '@nestjs/common';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { AuthGuard } from '@nestjs/passport';


@ApiTags('Cash Register')
@Controller('cash')
export class CashController {
  constructor(private readonly cashService: CashService) {}

   @AuthSwagger()
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('superadmin', 'admin')
  @Post('open')
  @ApiOperation({ summary: 'Abrir una nueva caja' })
  open() {
    return this.cashService.openRegister(0);
  }

   @AuthSwagger()
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('superadmin', 'admin')
  @Post('close/:id')
  @ApiOperation({ summary: 'Cerrar caja actual' })
  close(@Param('id') id: string) {
    return this.cashService.closeRegister(id);
  }

   @AuthSwagger()
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('superadmin', 'admin')
  @Post('movement')
  @ApiOperation({ summary: 'Registrar un movimiento de caja' })
  createMovement(@Body() dto: CreateCashMovementDto) {
    return this.cashService.createMovement(dto);
  }

   @AuthSwagger()
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('superadmin', 'admin')
  @Get('current')
  @ApiOperation({ summary: 'Obtener caja abierta actual' })
  getCurrent() {
    return this.cashService.getCurrentRegister();
  }
}
