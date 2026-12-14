import { useState } from "react"
import { dashboardMetrics, initialInventoryItems, type InventoryItem } from "./data/data"
import MetricCard from "./components/MetricCard"
import InventoryToolbar from "./components/InventoryToolbar"
import InventoryTable from "./components/InventoryTable"
import ProductInput from "./components/ProductInput"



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

        <div aria-label="Page-Change Buttons">
          <button>Overview</button>
          <button>Inventory</button>
          <button>Sales</button>
        </div>

        <section aria-label="Overview Snapshots">
          {dashboardMetrics.map(
            metric => (
              <MetricCard 
                key={metric.id} 
                label = {metric.label} 
                icon = {metric.icon} 
                value = {metric.value}
              />
            )
          )}
        </section>

        <section aria-label="Overview Inventory">
          <InventoryToolbar 
            onSearch={handleSearch} 
            isFormVisible={formVisible}  
            onFormVisibility={handleFormVisibility}
          />
          
          {
            formVisible && 
            <ProductInput 
              onAddItem={handleAddItem} 
              isVisible={formVisible} 
              onFormVisibility={handleFormVisibility}
            />
          }  
          
          <InventoryTable 
            inventoryItems={inventoryItems} 
            searchTerm={searchTerm} 
          />
        </section>
    </div>
  )
}