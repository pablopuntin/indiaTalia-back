// //refactor
// import { Controller, Get, Query } from '@nestjs/common';
// import { ReportsService } from './reports.service';
// import { ApiTags, ApiOperation } from '@nestjs/swagger';
// import { ApiQuery } from '@nestjs/swagger';

// @ApiTags('Reports')
// @Controller('reports')
// export class ReportsController {
//   constructor(private readonly service: ReportsService) {}


//   @Get('stock')
// @ApiOperation({ summary: 'Resumen consolidado de stock por producto' })
// @ApiQuery({
//   name: 'search',
//   required: false,
//   type: String,
// })
// @ApiQuery({
//   name: 'order',
//   required: false,
//   enum: ['asc', 'desc'],
//   default: 'desc',
// })
// getStockSummary(
//   @Query('search') search?: string,
//   @Query('order') order: 'asc' | 'desc' = 'desc',
// ) {
//   return this.service.getStockSummary(search, order);
// }


//   @Get('price-changes')
//   getPriceChanges(@Query() query) {
//     return this.service.getPriceChanges(query);
//   }
// }

//refactor
import { Controller, Get, Query } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { CashMovementType } from 'src/cash/entities/cash-movement.entity';

@ApiTags('Reports')
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  // ─────────────────────────────────────────────
  // 1. FINANCE REPORT (INGRESOS/EGRESOS/BALANCE)
  // ─────────────────────────────────────────────
  @Get('finance')
@ApiOperation({ summary: 'Resumen financiero' })
@ApiQuery({
  name: 'from',
  required: false,
  description: 'Fecha inicial (opcional, por defecto inicio del año actual)',
})
@ApiQuery({
  name: 'to',
  required: false,
  description: 'Fecha final (opcional, por defecto fin del año actual)',
})
getFinanceReport(
  @Query('from') from?: string,
  @Query('to') to?: string,
) {
  return this.reportsService.getFinanceReport(from, to);
}

  // ─────────────────────────────────────────────
  // 2. CASH MOVEMENTS (LISTADO)
  // ─────────────────────────────────────────────
  @Get('cash-movements')
  @ApiOperation({
    summary: 'Listado de movimientos de caja',
    description:
      'Permite obtener ingresos o egresos, filtrando opcionalmente por tipo y rango de fechas.',
  })
  @ApiQuery({
    name: 'type',
    required: false,
    enum: CashMovementType,
    description: 'Tipo de movimiento: INCOME o EXPENSE',
  })
  @ApiQuery({
    name: 'from',
    required: false,
    description: 'Fecha inicial del rango. (Opcional)',
  })
  @ApiQuery({
    name: 'to',
    required: false,
    description: 'Fecha final del rango. (Opcional)',
  })
  getCashMovements(
    @Query('type') type?: CashMovementType,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.reportsService.getCashMovements(type, from, to);
  }

  // ─────────────────────────────────────────────
  // 3. PROFIT REPORT (GANANCIA)
  // ─────────────────────────────────────────────
   @Get('profit')
@ApiOperation({ summary: 'Reporte de ganancia' })
@ApiQuery({
  name: 'from',
  required: false,
  description: 'Fecha inicial (opcional)',
})
@ApiQuery({
  name: 'to',
  required: false,
  description: 'Fecha final (opcional)',
})
getProfit(
  @Query('from') from?: string,
  @Query('to') to?: string,
) {
  return this.reportsService.getProfit(from, to);
}
  // ─────────────────────────────────────────────
  // 4. DAILY SUMMARY (RESUMEN DE UNA FECHA)
  // ─────────────────────────────────────────────
  @Get('daily')
@ApiOperation({ summary: 'Resumen financiero diario' })
@ApiQuery({
  name: 'date',
  required: false,
  description: 'Fecha (opcional, por defecto día actual)',
})
getDailySummary(@Query('date') date?: string) {
  return this.reportsService.getDailySummary(date);
}

  // ─────────────────────────────────────────────
  // 5. PRICE CHANGES REPORT
  // ─────────────────────────────────────────────
  @Get('price-changes')
  @ApiOperation({
    summary: 'Historial de cambios de precio',
    description:
      'Muestra los cambios de precio en un rango opcional de fechas.',
  })
  @ApiQuery({
    name: 'from',
    required: false,
    description: 'Fecha inicial del rango (opcional)',
  })
  @ApiQuery({
    name: 'to',
    required: false,
    description: 'Fecha final del rango (opcional)',
  })
  getPriceChanges(
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.reportsService.getPriceChanges({ from, to });
  }

  // ─────────────────────────────────────────────
  // 6. STOCK SUMMARY
  // ─────────────────────────────────────────────
  @Get('stock')
  @ApiOperation({
    summary: 'Resumen consolidado de stock',
    description:
      'Agrupa el stock por producto y muestra variantes, filtrando opcionalmente por nombre y ordenando por cantidad.',
  })
  @ApiQuery({
    name: 'search',
    required: false,
    description: 'Buscar por nombre del producto',
  })
  @ApiQuery({
    name: 'order',
    required: false,
    enum: ['asc', 'desc'],
    description: 'Ordenar por total de stock',
    example: 'desc',
  })
  getStockSummary(
    @Query('search') search?: string,
    @Query('order') order: 'asc' | 'desc' = 'desc',
  ) {
    return this.reportsService.getStockSummary(search, order);
  }
}
