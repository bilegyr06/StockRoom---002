import { v4 as uuidv4 } from "uuid"

export type DashboardMetric = {
  id: number,
  label: string,
  icon: string,
  value: number,
}

export const dashboardMetrics: DashboardMetric[] = [
  {
    id: 1,
    label: "Total Products",
    icon: "cube-icon",
    value: 4,
  },
  {
    id: 2,
    label: "Total Revenue",
    icon: "wallet-icon",
    value: 185000,
  },
  {
    id: 3,
    label: "Gross Profit",
    icon: "upwards-trend-icon",
    value: 52000,
  },
  {
    id: 4,
    label: "Low Stock Products",
    icon: "caution-icon",
    value: 2,
  },
]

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
