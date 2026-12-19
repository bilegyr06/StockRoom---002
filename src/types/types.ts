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

export type InventoryItemUpdate = Pick<InventoryItem, "name" | "category" | "manufacturer" | "sellingPrice">

export type SaleItem = {
  id: string
  productId: string
  productName: string
  quantity: number
  date: string
  unitPrice: number
  unitCostAtSale: number
}

export type StockReceipt = {
  id: string
  productId: string
  productName: string
  quantity: number
  unitCost: number
  date: string
}

export type StoreState = {
  inventoryItems: InventoryItem[]
  sales: SaleItem[]
  stockReceipts: StockReceipt[]
}

export type StoreAction =
  | { type: "inventory/addItem"; item: InventoryItem }
  | { type: "inventory/updateItem"; productId: string; updates: InventoryItemUpdate }
  | { type: "inventory/receiveStock"; receipt: StockReceipt }
  | { type: "sales/recordSale"; sale: SaleItem }

export type InventoryTableProps = {
  inventoryItems: InventoryItem[]
  searchTerm: string
  onEditItem: (item: InventoryItem) => void
  onRestock: (item: InventoryItem) => void
  onViewRestockHistory: (item: InventoryItem) => void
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

export type InventoryPreviewProps = {
  inventoryItems: InventoryItem[]
}

export type RecentSalesPreviewProps = {
  sales: SaleItem[]
}

export type InventoryPageProps = {
  inventoryItems: InventoryItem[]
  stockReceipts: StockReceipt[]
  searchTerm: string
  onSearch: (input: string) => void
  isFormVisible: boolean
  onFormVisibility: (isVisible: boolean) => void
  onAddItem: (item: InventoryItem) => void
  onUpdateItem: (productId: string, updates: InventoryItemUpdate) => void
  onRestock: (item: InventoryItem, quantity: number, unitCost: number) => void
}

export type RestockInputProps = {
  product: InventoryItem
  onRestock: (item: InventoryItem, quantity: number, unitCost: number) => void
  onClose: () => void
}

export type RestockHistoryProps = {
  product: InventoryItem
  receipts: StockReceipt[]
  onClose: () => void
}

export type SalesPageProps = {
  sales: SaleItem[]
  inventoryItems: InventoryItem[]
  onAddSale: (inventoryItem: InventoryItem, quantity: number, unitPrice: number) => void
}
