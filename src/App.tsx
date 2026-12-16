import { useState } from "react"

import { v4 as uuidv4 } from "uuid"
import { initialInventoryItems, determineStatus, type InventoryItem, type SaleItem } from "./data/data"
import { NavLink, Route, Routes } from "react-router-dom"
import OverviewPage from "./pages/OverviewPage"
import InventoryPage from "./pages/InventoryPage"
import SalesPage from "./pages/SalesPage"



export default function App(){
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(initialInventoryItems)
  const [searchTerm, setSearchTerm] = useState("")
  const [formVisible, setFormVisible] = useState<boolean>(false)

  const [sales, setSales] = useState<SaleItem[]>([]);

  function handleInventorySearch(input: string) : void {
    setSearchTerm(input)
  }

  function handleAddItem(item: InventoryItem) : void {
    setInventoryItems(prevItems => [...prevItems, {...item, status: determineStatus(item.stock)}])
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

    setSales(prevSales => [...prevSales, saleItem]);

    const updatedInventoryItems = inventoryItems.map(
      item => {
        if (saleItem.productId === item.id && item.stock >= saleItem.quantity){
          const updatedStock = item.stock - saleItem.quantity;
          return {...item, stock:updatedStock, status: determineStatus(updatedStock)}
        }
      }
    )

    setInventoryItems(updatedInventoryItems as InventoryItem[])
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
          <Route path="/" element={<OverviewPage inventoryItems={inventoryItems} />} />
          <Route path="/inventory" element=
            {<InventoryPage
              inventoryItems={inventoryItems}
              searchTerm={searchTerm}
              onSearch={handleInventorySearch}
              isFormVisible={formVisible}
              onFormVisibility={handleFormVisibility}
              onAddItem={handleAddItem}
            />}
          />
          <Route path="/sales" element=
            {<SalesPage
              sales={sales}
              inventoryItems={inventoryItems}
              onAddSale={handleAddSale}
            />}
          />
        </Routes>
      </main>
    </div>
  )
}