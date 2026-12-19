import { v4 as uuidv4 } from "uuid"
import type { DashboardMetric, InventoryItem, Status } from "../types/types"

export function determineStatus(stock: number): Status {
  return stock === 0 ? "Out of Stock" : stock < 5 ? "Low Stock" : "In Stock"
}

export const metricGlyphs: Record<string, string> = {
  "cube-icon": "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
  "wallet-icon": "M20 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-2M3 8h17v8h-6v-5h6M16 13.5h.01",
  "upwards-trend-icon": "m3 17 6-6 4 4 8-8m-6 0h6v6",
  "caution-icon": "M12 8v5m0 3h.01M10.4 4.9 3.3 18a1 1 0 0 0 .9 1.5h15.6a1 1 0 0 0 .9-1.5L13.6 4.9a1.8 1.8 0 0 0-3.2 0z",
}

export const overviewMetrics: DashboardMetric[] = [
  { id: 1, label: "Total Products", icon: "cube-icon", value: 0 },
  { id: 2, label: "Total Revenue", icon: "wallet-icon", value: 185000 },
  { id: 3, label: "Gross Profit", icon: "upwards-trend-icon", value: 10000000 },
  { id: 4, label: "Low Stock Products", icon: "caution-icon", value: 0 },
]

export const salesMetrics: DashboardMetric[] = [
  { id: 1, label: "Total Revenue", icon: "wallet-icon", value: 185000 },
  { id: 2, label: "Gross Profit", icon: "upwards-trend-icon", value: 10000000 },
  { id: 3, label: "Units Sold", icon: "caution-icon", value: 2 },
]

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
