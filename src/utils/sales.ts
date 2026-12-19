import type { SaleItem } from "../types/types"

export function calculateSaleFinancials(sale: Pick<SaleItem, "quantity" | "unitPrice" | "unitCostAtSale">) {
  return {
    revenue: sale.quantity * sale.unitPrice,
    grossProfit: sale.quantity * (sale.unitPrice - sale.unitCostAtSale),
  }
}
