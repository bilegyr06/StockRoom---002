import { useState } from "react"
import { dashboardMetrics, initialInventoryItems, type InventoryItem } from "./data/data"
import MetricCard from "./components/MetricCard"
import InventoryToolbar from "./components/InventoryToolbar"
import InventoryTable from "./components/InventoryTable"



export default function App(){
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(initialInventoryItems)
  const [searchTerm, setSearchTerm] = useState("")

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
          <InventoryToolbar onSearch={setSearchTerm} />
          <InventoryTable inventoryItems={inventoryItems} searchTerm={searchTerm} />
        </section>
    </div>
  )
}