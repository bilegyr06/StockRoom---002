export type DashboardMetric = {
  id: number
  label: string
  icon: string
  value: number
}

export type Status = "In Stock" | "Out of Stock" | "Low Stock"

export type InventoryItem = {
  id: string
  name: string
  category: string
  manufacturer: string
  stock: number
  costPrice: number
  sellingPrice: number
  status: Status
}

export type SaleItem = {
  id: string
  productId: string
  productName: string
  quantity: number
  date: string
  unitPrice: number
  unitCostAtSale: number
}

export type StoreState = {
  inventoryItems: InventoryItem[]
  sales: SaleItem[]
}

export type StoreAction =
  | { type: "inventory/addItem"; item: InventoryItem }
  | { type: "sales/recordSale"; sale: SaleItem }

export type InventoryTableProps = {
  inventoryItems: InventoryItem[]
  searchTerm: string
}

export type MetricCardProps = {
  label: string
  icon: string
  value: number
}

export type ProductInputProps = {
  onAddItem: (item: InventoryItem) => void
  isVisible: boolean
  onFormVisibility: (isVisible: boolean) => void
}

export type SalesInputProps = {
  inventoryItems: InventoryItem[]
  onAddSale: (product: InventoryItem, quantity: number, unitPrice: number) => void
  isVisible: boolean
  onFormVisibility: (isVisible: boolean) => void
}

export type SalesTableProps = {
  sales: SaleItem[]
}

export type OverviewPageProps = {
  inventoryItems: InventoryItem[]
  sales: SaleItem[]
}

export type InventoryPageProps = {
  inventoryItems: InventoryItem[]
  searchTerm: string
  onSearch: (input: string) => void
  isFormVisible: boolean
  onFormVisibility: (isVisible: boolean) => void
  onAddItem: (item: InventoryItem) => void
}

export type SalesPageProps = {
  sales: SaleItem[]
  inventoryItems: InventoryItem[]
  onAddSale: (inventoryItem: InventoryItem, quantity: number, unitPrice: number) => void
}
