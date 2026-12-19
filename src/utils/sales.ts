import type { SaleItem } from "../types/types"

export function calculateSaleFinancials(sale: Pick<SaleItem, "quantity" | "unitPrice" | "unitCostAtSale">) {
  return {
    revenue: sale.quantity * sale.unitPrice,
    grossProfit: sale.quantity * (sale.unitPrice - sale.unitCostAtSale),
  }
}

export function calculateSalesTotals(sales: SaleItem[]) {
  return sales.reduce(
    (totals, sale) => {
      const { revenue, grossProfit } = calculateSaleFinancials(sale)

      return {
        revenue: totals.revenue + revenue,
        grossProfit: totals.grossProfit + grossProfit,
        unitsSold: totals.unitsSold + sale.quantity,
      }
    },
    { revenue: 0, grossProfit: 0, unitsSold: 0 }
  )
}
