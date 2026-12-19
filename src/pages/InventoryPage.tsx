import { useState } from "react"
import InventoryToolbar from "../components/InventoryToolbar"
import ProductInput from "../components/ProductInput"
import type { InventoryPageProps } from "../types/types"
import InventoryTable from "../components/InventoryTable"
import RestockInput from "../components/RestockInput"

export default function InventoryPage({ inventoryItems, searchTerm, onSearch, isFormVisible, onFormVisibility, onAddItem, onRestock }: InventoryPageProps) {
    const [restockProductId, setRestockProductId] = useState<string | null>(null)
    const restockProduct = inventoryItems.find((item) => item.id === restockProductId)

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
                onRestock={(item) => setRestockProductId(item.id)}
                />

                {restockProduct && (
                    <RestockInput
                        key={restockProduct.id}
                        product={restockProduct}
                        onRestock={onRestock}
                        onClose={() => setRestockProductId(null)}
                    />
                )}
            </section> 
        </>
    )
}