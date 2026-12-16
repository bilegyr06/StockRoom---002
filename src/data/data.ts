import { v4 as uuidv4 } from "uuid"

export type DashboardMetric = {
  id: number,
  label: string,
  icon: string,
  value: number,
}

export type Status = "In Stock" | "Out of Stock" | "Low Stock"

export type InventoryItem = {
    id: string,
    name: string,
    category: string,
    manufacturer: string,
    stock: number,
    costPrice: number,
    sellingPrice: number,
    status: Status
}

export type SaleItem = {
    id: string,
    productId: string,
    productName: string,
    quantity: number,
    date: string,
    unitPrice: number,
    revenue: number,
    grossProfit: number
}


export function determineStatus(stock: number): Status {
  return stock === 0 ? "Out of Stock" : stock < 5 ? "Low Stock" : "In Stock"
}

export const initialInventoryItems: InventoryItem[] = [
  {
    id: uuidv4(),
    name: "Electrical Drill",
    category: "Utilities",
    manufacturer: "Coleman",
    stock: 10,
    costPrice: 10000,
    sellingPrice: 12000,
    status: determineStatus(10)
  }
]
