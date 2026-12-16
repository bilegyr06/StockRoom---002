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

  function handleSearch(input: string) : void {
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
    <div>
        <div>
          {/* SVG here soon */}
          <h1>StockRoom</h1>
        </div>

        <nav aria-label="Page-Change Buttons">
          <ul>
            <NavLink to="/">Overview</NavLink>
            <NavLink to="/inventory">Inventory</NavLink>
            <NavLink to="/sales">Sales</NavLink>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<OverviewPage inventoryItems={inventoryItems} />} />
          <Route path="/inventory" element=
            {<InventoryPage
              inventoryItems={inventoryItems}
              searchTerm={searchTerm}
              onSearch={handleSearch}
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
    </div>
  )
}