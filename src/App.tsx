import { useEffect, useReducer, useState } from "react"

import { v4 as uuidv4 } from "uuid"
import { initialInventoryItems, determineStatus, type InventoryItem, type SaleItem } from "./data/data"
import { NavLink, Route, Routes } from "react-router-dom"
import OverviewPage from "./pages/OverviewPage"
import InventoryPage from "./pages/InventoryPage"
import SalesPage from "./pages/SalesPage"

type StoreState = {
    inventoryItems: InventoryItem[]
    sales: SaleItem[]
}

type StoreAction =
    | { type: "inventory/addItem"; item: InventoryItem }
    | { type: "sales/recordSale"; sale: SaleItem }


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
  const savedStore = localStorage.getItem(storageKey)
  return savedStore === null ? fallbackState : JSON.parse(savedStore)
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
    sales: []
  }
  const [store, dispatch] = usePersistentReducer(storeReducer, initialState, "store")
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

  function handleAddSale( inventoryItem: InventoryItem, quantity: number, unitPrice: number): void {
    const saleItem: SaleItem = {
      productId: inventoryItem.id,
      productName: inventoryItem.name,
      quantity: quantity,
      date: new Date().getDate().toString(),
      unitPrice: unitPrice,
      revenue: quantity * unitPrice,
      grossProfit: (unitPrice - inventoryItem.costPrice) * quantity,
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
          <Route path="/" element={<OverviewPage inventoryItems={store.inventoryItems} />} />
          <Route path="/inventory" element=
            {<InventoryPage
              inventoryItems={store.inventoryItems}
              searchTerm={searchTerm}
              onSearch={handleInventorySearch}
              isFormVisible={formVisible}
              onFormVisibility={handleFormVisibility}
              onAddItem={handleAddItem}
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