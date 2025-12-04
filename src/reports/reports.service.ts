// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository, Between, ILike } from 'typeorm';
// import { ProductVariant } from 'src/products-variants/entities/products-variant.entity';
// import { PriceChangeHistory } from 'src/price-history/entities/price-history.entity';

// @Injectable()
// export class ReportsService {
//   constructor(
//     @InjectRepository(ProductVariant)
//     private readonly variantRepo: Repository<ProductVariant>,
//     @InjectRepository(PriceChangeHistory)
//     private readonly priceHistoryRepo: Repository<PriceChangeHistory>,
//   ) {}

//   async getPriceChanges({ from, to }: { from?: string; to?: string }) {
//     const where = from && to ? { changedAt: Between(new Date(from), new Date(to)) } : {};
//     return this.priceHistoryRepo.find({ where, order: { changedAt: 'DESC' } });
//   }

  
//   async getStockSummary(search?: string, order: 'asc' | 'desc' = 'desc') {
//   const whereClause = search && search.trim() !== ''
//     ? { productBase: { name: ILike(`%${search}%`) } }
//     : {};

//   const variants = await this.variantRepo.find({
//     relations: ['productBase'],
//     where: whereClause,
//   });

//   const summary = variants.reduce((acc, variant) => {
//     const productId = variant.productBase.id;

//     if (!acc[productId]) {
//       acc[productId] = {
//         productId,
//         productName: variant.productBase.name,
//         totalStock: 0,
//         variants: [],
//       };
//     }

//     acc[productId].variants.push({
//       variantId: variant.id,
//       name: variant.name,
//       stock: variant.stock,
//     });

//     acc[productId].totalStock += variant.stock;

//     return acc;
//   }, {} as Record<string, any>);

//   return Object.values(summary).sort((a, b) =>
//     order === 'asc'
//       ? a.totalStock - b.totalStock
//       : b.totalStock - a.totalStock,
//   );
// }

// }

//refactor
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { CashMovement, CashMovementType } from 'src/cash/entities/cash-movement.entity';
import { CashRegister } from 'src/cash/entities/cash-register.entity';
import { ProductVariant } from 'src/products-variants/entities/products-variant.entity';
import { PriceChangeHistory } from 'src/price-history/entities/price-history.entity';
import { ILike } from 'typeorm';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(CashMovement)
    private readonly movementRepo: Repository<CashMovement>,

    @InjectRepository(CashRegister)
    private readonly registerRepo: Repository<CashRegister>,

    @InjectRepository(ProductVariant)
    private readonly variantRepo: Repository<ProductVariant>,

    @InjectRepository(PriceChangeHistory)
    private readonly priceHistoryRepo: Repository<PriceChangeHistory>,
  ) {}

  // ─────────────────────────────────────────────────────────────
  //  📈 1. REPORTE DE INGRESOS / EGRESOS / BALANCE
  // ─────────────────────────────────────────────────────────────
  // async getFinanceReport(from: string, to: string) {
  //   const fromDate = new Date(from);
  //   const toDate = new Date(to);

  //   const income = await this.movementRepo
  //     .createQueryBuilder('m')
  //     .where('m.type = :type', { type: CashMovementType.INCOME })
  //     .andWhere('m.createdAt BETWEEN :from AND :to', { from: fromDate, to: toDate })
  //     .select('SUM(m.amount)', 'total')
  //     .getRawOne();

  //   const expense = await this.movementRepo
  //     .createQueryBuilder('m')
  //     .where('m.type = :type', { type: CashMovementType.EXPENSE })
  //     .andWhere('m.createdAt BETWEEN :from AND :to', { from: fromDate, to: toDate })
  //     .select('SUM(m.amount)', 'total')
  //     .getRawOne();

  //   const totalIncome = Number(income?.total || 0);
  //   const totalExpense = Number(expense?.total || 0);
  //   const balance = totalIncome - totalExpense; // Puede ser negativo 👍

  //   return {
  //     from,
  //     to,
  //     totalIncome,
  //     totalExpense,
  //     balance,
  //   };
  // }

  //refactor con año default
  async getFinanceReport(from?: string, to?: string) {
  // Defaults al año actual
  const currentYear = new Date().getFullYear();

  const fromDate = from ? new Date(from) : new Date(`${currentYear}-01-01`);
  const toDate = to ? new Date(to) : new Date(`${currentYear}-12-31`);

  const income = await this.movementRepo
    .createQueryBuilder('m')
    .where('m.type = :type', { type: CashMovementType.INCOME })
    .andWhere('m.createdAt BETWEEN :from AND :to', { from: fromDate, to: toDate })
    .select('SUM(m.amount)', 'total')
    .getRawOne();

  const expense = await this.movementRepo
    .createQueryBuilder('m')
    .where('m.type = :type', { type: CashMovementType.EXPENSE })
    .andWhere('m.createdAt BETWEEN :from AND :to', { from: fromDate, to: toDate })
    .select('SUM(m.amount)', 'total')
    .getRawOne();

  const totalIncome = Number(income?.total || 0);
  const totalExpense = Number(expense?.total || 0);
  const balance = totalIncome - totalExpense;

  return {
    from: fromDate,
    to: toDate,
    totalIncome,
    totalExpense,
    balance,
  };
}


  // ─────────────────────────────────────────────────────────────
  //  📜 2. DETALLES DE LOS MOVIMIENTOS (INGRESOS/EGRESOS)
  // ─────────────────────────────────────────────────────────────
  async getCashMovements(type?: CashMovementType, from?: string, to?: string) {
    const where: any = {};

    if (type) where.type = type;
    if (from && to) where.createdAt = Between(new Date(from), new Date(to));

    return this.movementRepo.find({
      where,
      relations: ['register'],
      order: { createdAt: 'DESC' },
    });
  }

  // ─────────────────────────────────────────────────────────────
  //  🧮 3. RESUMEN DE RENTABILIDAD (VENTAS - COMPRAS)
  // ─────────────────────────────────────────────────────────────
  // async getProfit(from: string, to: string) {
  //   const finance = await this.getFinanceReport(from, to);
  //   return {
  //     from,
  //     to,
  //     profit: finance.totalIncome - finance.totalExpense,
  //   };
  // }

  //con default
  async getProfit(from?: string, to?: string) {
  return this.getFinanceReport(from, to); // mismo default
}


  // ─────────────────────────────────────────────────────────────
  //  🗓 4. RESUMEN DIARIO DE CAJA
  // ─────────────────────────────────────────────────────────────
  // async getDailySummary(date: string) {
  //   const start = new Date(date);
  //   const end = new Date(date);
  //   end.setHours(23, 59, 59, 999);

  //   return this.getFinanceReport(start.toISOString(), end.toISOString());
  // }

  //con dia actual defaul
  async getDailySummary(date?: string) {
  const target = date ? new Date(date) : new Date();

  const start = new Date(target);
  start.setHours(0, 0, 0, 0);

  const end = new Date(target);
  end.setHours(23, 59, 59, 999);

  return this.getFinanceReport(start.toISOString(), end.toISOString());
}

  // ─────────────────────────────────────────────────────────────
  //  🔍 5. REPORTE DE CAMBIOS DE PRECIO (ya lo tenías)
  // ─────────────────────────────────────────────────────────────
  async getPriceChanges({ from, to }: { from?: string; to?: string }) {
    const where = from && to ? { changedAt: Between(new Date(from), new Date(to)) } : {};
    return this.priceHistoryRepo.find({ where, order: { changedAt: 'DESC' } });
  }

  // ─────────────────────────────────────────────────────────────
  //  📦 6. REPORTE DE STOCK (ya mejorado)
  // ─────────────────────────────────────────────────────────────
  async getStockSummary(search?: string, order: 'asc' | 'desc' = 'desc') {
  const whereClause = search
    ? { productBase: { name: ILike(`%${search}%`) } }
    : {};

  const variants = await this.variantRepo.find({
    relations: ['productBase'],
    where: whereClause,
  });

  const summary = variants.reduce((acc, variant) => {
    const productId = variant.productBase.id;

    if (!acc[productId]) {
      acc[productId] = {
        productId,
        productName: variant.productBase.name,
        totalStock: 0,
        variants: [],
      };
    }

    acc[productId].variants.push({
      variantId: variant.id,
      name: variant.name,
      stock: variant.stock,
    });

    acc[productId].totalStock += variant.stock;

    return acc;
  }, {} as Record<string, any>);

  return Object.values(summary).sort((a, b) =>
    order === 'asc'
      ? a.totalStock - b.totalStock
      : b.totalStock - a.totalStock,
  );
}

}
