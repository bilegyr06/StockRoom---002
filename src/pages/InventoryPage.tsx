import InventoryToolbar from "../components/InventoryToolbar"
import ProductInput from "../components/ProductInput"
import type { InventoryItem } from "../data/data"
import InventoryTable from "../components/InventoryTable"

export default function InventoryPage({ inventoryItems, searchTerm, onSearch, isFormVisible, onFormVisibility, onAddItem }: { inventoryItems: InventoryItem[], searchTerm: string, onSearch: (input: string) => void, isFormVisible: boolean, onFormVisibility: (isVisible: boolean) => void, onAddItem: (item: InventoryItem) => void }) {
    return (
        <>
            <section aria-label=" Inventory">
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