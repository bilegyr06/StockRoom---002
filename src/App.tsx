import { useState } from "react"

import { initialInventoryItems, type InventoryItem } from "./data/data"
import OverviewPage from "./pages/OverviewPage"
import { NavLink, Route, Routes } from "react-router-dom"
import InventoryPage from "./pages/InventoryPage"


export default function App(){
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(initialInventoryItems)
  const [searchTerm, setSearchTerm] = useState("")
  const [formVisible, setFormVisible] = useState<boolean>(false)

  function handleSearch(input: string) : void {
    setSearchTerm(input)
  }

  function handleAddItem(item: InventoryItem) : void {
    setInventoryItems(prevItems => [...prevItems, item])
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
          <Route path="/" element={<OverviewPage />} />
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
        </Routes>
    </div>
  )
}