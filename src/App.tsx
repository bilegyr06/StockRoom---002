import { snapshots, Inventory } from "./data/data"
import Snapshot from "./components/Snapshot"
import OverviewControl from "./components/OverviewControl"
import { v4 as uuidv4 } from "uuid"


export default function App(){
  const[inventoryList, setInventoryList] = 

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
          {snapshots.map(
            item => (
              <Snapshot 
                key={item.id} 
                name = {item.name} 
                icon = {item.icon} 
                value = {item.value}
              />
            )
          )}
        </section>

        <section aria-label="Overview Inventory">
          <OverviewControl />
          <InventoryList />
        </section>
    </div>
  )
}