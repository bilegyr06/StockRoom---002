import { useEffect, useReducer, useState } from "react"

import { v4 as uuidv4 } from "uuid"
import { initialInventoryItems, determineStatus } from "./data/data"
import type { InventoryItem, InventoryItemUpdate, SaleItem, StockReceipt, StoreAction, StoreState } from "./types/types"
import { NavLink, Route, Routes } from "react-router-dom"
import OverviewPage from "./pages/OverviewPage"
import InventoryPage from "./pages/InventoryPage"
import SalesPage from "./pages/SalesPage"

const STORE_STORAGE_KEY = "store-v2"

function storeReducer( state: StoreState, action: StoreAction) : StoreState {
  switch (action.type) {
    case "inventory/addItem":
      return {
        ...state,
        inventoryItems: [
          ...state.inventoryItems,
          {
            ...action.item,
            status: determineStatus(action.item.stock)
          }
        ],
      }

    case "inventory/updateItem": {
      const { productId, updates } = action
      if (!state.inventoryItems.some((item) => item.id === productId)) {
        throw new Error(`Cannot update unknown inventory item: ${productId}`)
      }
      if (
        updates.name.trim() === "" ||
        updates.category.trim() === "" ||
        updates.manufacturer.trim() === "" ||
        !Number.isFinite(updates.sellingPrice) ||
        updates.sellingPrice < 0
      ) {
        throw new Error("Inventory item details and selling price are invalid")
      }

      return {
        ...state,
        inventoryItems: state.inventoryItems.map((item) =>
          item.id === productId
            ? {
                ...item,
                ...updates,
                name: updates.name.trim(),
                category: updates.category.trim(),
                manufacturer: updates.manufacturer.trim(),
              }
            : item
        ),
      }
    }

    case "inventory/receiveStock": {
      const { receipt } = action
      const product = state.inventoryItems.find((item) => item.id === receipt.productId)
      if (!product) {
        throw new Error(`Cannot restock unknown inventory item: ${receipt.productId}`)
      }
      if (!Number.isInteger(receipt.quantity) || receipt.quantity <= 0 || !Number.isFinite(receipt.unitCost) || receipt.unitCost < 0) {
        throw new Error("Restock quantity and unit cost are invalid")
      }

      const updatedStock = product.stock + receipt.quantity
      const weightedAverageCost = (
        product.stock * product.costPrice + receipt.quantity * receipt.unitCost
      ) / updatedStock
      const updatedCostPrice = Math.round((weightedAverageCost + Number.EPSILON) * 100) / 100

      return {
        ...state,
        stockReceipts: [...state.stockReceipts, receipt],
        inventoryItems: state.inventoryItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                stock: updatedStock,
                costPrice: updatedCostPrice,
                status: determineStatus(updatedStock),
              }
            : item
        ),
      }
    }

    case "sales/recordSale":
      return {
        ...state,
        sales: [
          ...state.sales,
          action.sale,
        ],
        inventoryItems: state.inventoryItems.map(
          item => {
            if (action.sale.productId !== item.id) return item
              
            const updatedStock = item.stock - action.sale.quantity;
            return {...item, stock:updatedStock, status: determineStatus(updatedStock)}
          }
        )
      }
  }
}

function readAndValidate(storageKey: string, fallbackState: StoreState): StoreState {
  if (storageKey === STORE_STORAGE_KEY) {
    localStorage.removeItem("store")
  }

  const savedStore = localStorage.getItem(storageKey)
  if (savedStore === null) return fallbackState

  const parsedStore: Partial<StoreState> = JSON.parse(savedStore)
  return {
    ...fallbackState,
    ...parsedStore,
    stockReceipts: parsedStore.stockReceipts ?? [],
  }
}

function usePersistentReducer(    
  reducer: React.Reducer<StoreState, StoreAction>,
  initialState: StoreState,
  storageKey: string
){
  const [store, dispatch] = useReducer(
    reducer, 
    initialState,
    (fallbackState) => readAndValidate(storageKey, fallbackState)
  )

  useEffect(()=> {
    localStorage.setItem(storageKey, JSON.stringify(store))
  }, [store, storageKey])

  return [store, dispatch] as const
}

export default function App(){
  const initialState = {
    inventoryItems: initialInventoryItems,
    sales: [],
    stockReceipts: [],
  }
  const [store, dispatch] = usePersistentReducer(storeReducer, initialState, STORE_STORAGE_KEY)
  const [searchTerm, setSearchTerm] = useState("")
  const [formVisible, setFormVisible] = useState<boolean>(false)

  function handleInventorySearch(input: string) : void {
    setSearchTerm(input)
  }

  function handleAddItem(item: InventoryItem) : void {
    dispatch({
      type: "inventory/addItem",
      item: item
    })
  }

  function handleUpdateItem(productId: string, updates: InventoryItemUpdate): void {
    dispatch({
      type: "inventory/updateItem",
      productId,
      updates,
    })
  }

  function handleRestock(item: InventoryItem, quantity: number, unitCost: number): void {
    const receipt: StockReceipt = {
      id: uuidv4(),
      productId: item.id,
      productName: item.name,
      quantity,
      unitCost,
      date: new Date().toISOString(),
    }

    dispatch({
      type: "inventory/receiveStock",
      receipt,
    })
  }

  function handleAddSale( inventoryItem: InventoryItem, quantity: number, unitPrice: number): void {
    const saleItem: SaleItem = {
      productId: inventoryItem.id,
      productName: inventoryItem.name,
      quantity: quantity,
      date: new Date().toISOString(),
      unitPrice: unitPrice,
      unitCostAtSale: inventoryItem.costPrice,
      id: uuidv4(),
    };

    dispatch({
      type: "sales/recordSale",
      sale: saleItem
    })
  }

  function handleFormVisibility(isVisible: boolean): void{
    setFormVisible(isVisible)
  }

  return(
    <div className="workspace">
      <header className="workspace-header">
        <div className="workspace-bar">
          <div className="wordmark">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
              <path d="m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10M7.5 5l9 4" />
            </svg>
            <span>StockRoom</span>
          </div>
          <nav className="workspace-nav" aria-label="Main navigation">
            <ul>
              <li><NavLink to="/" end>Overview</NavLink></li>
              <li><NavLink to="/inventory">Inventory</NavLink></li>
              <li><NavLink to="/sales">Sales</NavLink></li>
            </ul>
          </nav>
        </div>
      </header>
      <main className="workspace-main">
        <Routes>
          <Route path="/" element={<OverviewPage inventoryItems={store.inventoryItems} sales={store.sales} />} />
          <Route path="/inventory" element=
            {<InventoryPage
              inventoryItems={store.inventoryItems}
              stockReceipts={store.stockReceipts}
              searchTerm={searchTerm}
              onSearch={handleInventorySearch}
              isFormVisible={formVisible}
              onFormVisibility={handleFormVisibility}
              onAddItem={handleAddItem}
              onUpdateItem={handleUpdateItem}
              onRestock={handleRestock}
            />}
          />
          <Route path="/sales" element=
            {<SalesPage
              sales={store.sales}
              inventoryItems={store.inventoryItems}
              onAddSale={handleAddSale}
            />}
          />
        </Routes>
      </main>
    </div>
  )
}