import { dashboardMetrics, initialInventoryItems } from "./data/data"
import MetricCard from "./components/MetricCard"
import InventoryToolbar from "./components/InventoryToolbar"
import InventoryTable from "./components/InventoryTable"
import { v4 as uuidv4 } from "uuid"


export default function App(){
  const [inventoryItems, setInventoryItems] =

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
          <InventoryToolbar />
          <InventoryTable />
        </section>
    </div>
  )
}