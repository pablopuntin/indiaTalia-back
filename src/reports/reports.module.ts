import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';
import { ProductVariant } from 'src/products-variants/entities/products-variant.entity';
import { PriceChangeHistory } from 'src/price-history/entities/price-history.entity';
import { CashMovement } from 'src/cash/entities/cash-movement.entity';
import { CashRegister } from 'src/cash/entities/cash-register.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProductVariant, PriceChangeHistory, CashMovement, CashRegister])],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
