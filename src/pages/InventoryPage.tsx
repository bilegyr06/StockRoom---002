import InventoryToolbar from "../components/InventoryToolbar"
import ProductInput from "../components/ProductInput"
import type { InventoryPageProps } from "../types/types"
import InventoryTable from "../components/InventoryTable"

export default function InventoryPage({ inventoryItems, searchTerm, onSearch, isFormVisible, onFormVisibility, onAddItem }: InventoryPageProps) {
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