
export type snapshot = {
  id: number,
  name: string,
  icon: string,
  value: number,
}

export const snapshots: snapshot[] = [
  {
    id: 1,
    name: "Total Products",
    icon: "cube-icon",
    value: 4,
  },
  {
    id: 2,
    name: "Total Revenue",
    icon: "wallet-icon",
    value: 185000,
  },
  {
    id: 3,
    name: "Gross Profit",
    icon: "upwards-trend-icon",
    value: 52000,
  },
  {
    id: 4,
    name: "Low Stock Products",
    icon: "caution-icon",
    value: 2,
  },
]


export type InventoryItem = {
    id: string,
    name: string,
    category: string,
    manufacturer: string,
    stock: number,
    costPrice: number,
    sellingPrice: number,
}

export const Inventory: InventoryItem[] = [
  {
    id: uuidv4(),
    name: "Kunle Adekanmi",
    category: "Utilities",
    manufacturer: "Coleman",
    stock: 10,
    costPrice: 10000,
    sellingPrice: 12000,
  }
]
