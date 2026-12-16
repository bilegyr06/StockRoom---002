import InventoryToolbar from "../components/InventoryToolbar"
import ProductInput from "../components/ProductInput"
import type { InventoryItem } from "../data/data"
import InventoryTable from "../components/InventoryTable"

export default function InventoryPage({ inventoryItems, searchTerm, onSearch, isFormVisible, onFormVisibility, onAddItem }: { inventoryItems: InventoryItem[], searchTerm: string, onSearch: (input: string) => void, isFormVisible: boolean, onFormVisibility: (isVisible: boolean) => void, onAddItem: (item: InventoryItem) => void }) {
    return (
        <>
            <header className="page-heading">
                <div>
                    <h1>Inventory</h1>
                    <p>Manage products, pricing, and stock on hand.</p>
                </div>
            </header>
            <section className="table-panel" aria-label="Inventory products">
                <InventoryToolbar 
                onSearch={onSearch} 
                isFormVisible={isFormVisible}  
                onFormVisibility={onFormVisibility}
                />
                
                <ProductInput 
                onAddItem={onAddItem} 
                isVisible={isFormVisible} 
                onFormVisibility={onFormVisibility}
                /> 

                <InventoryTable 
                inventoryItems={inventoryItems} 
                searchTerm={searchTerm} 
                />
            </section> 
        </>
    )
}