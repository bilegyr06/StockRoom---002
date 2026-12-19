import { useState } from "react"
import InventoryToolbar from "../components/InventoryToolbar"
import ProductInput from "../components/ProductInput"
import type { InventoryPageProps } from "../types/types"
import InventoryTable from "../components/InventoryTable"
import RestockInput from "../components/RestockInput"
import RestockHistory from "../components/RestockHistory"
import EditInventoryItem from "../components/EditInventoryItem"

export default function InventoryPage({ inventoryItems, stockReceipts, searchTerm, onSearch, isFormVisible, onFormVisibility, onAddItem, onUpdateItem, onRestock }: InventoryPageProps) {
    const [restockProductId, setRestockProductId] = useState<string | null>(null)
    const restockProduct = inventoryItems.find((item) => item.id === restockProductId)
    const [historyProductId, setHistoryProductId] = useState<string | null>(null)
    const historyProduct = inventoryItems.find((item) => item.id === historyProductId)
    const [editingProductId, setEditingProductId] = useState<string | null>(null)
    const editingProduct = inventoryItems.find((item) => item.id === editingProductId)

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
                onEditItem={(item) => {
                    setRestockProductId(null)
                    setHistoryProductId(null)
                    setEditingProductId(item.id)
                }}
                onRestock={(item) => {
                    setEditingProductId(null)
                    setHistoryProductId(null)
                    setRestockProductId(item.id)
                }}
                onViewRestockHistory={(item) => {
                    setEditingProductId(null)
                    setRestockProductId(null)
                    setHistoryProductId(item.id)
                }}
                />

                {restockProduct && (
                    <RestockInput
                        key={restockProduct.id}
                        product={restockProduct}
                        onRestock={onRestock}
                        onClose={() => setRestockProductId(null)}
                    />
                )}

                {editingProduct && (
                    <EditInventoryItem
                        key={editingProduct.id}
                        product={editingProduct}
                        onSave={onUpdateItem}
                        onClose={() => setEditingProductId(null)}
                    />
                )}

                {historyProduct && (
                    <RestockHistory
                        key={historyProduct.id}
                        product={historyProduct}
                        receipts={stockReceipts}
                        onClose={() => setHistoryProductId(null)}
                    />
                )}
            </section> 
        </>
    )
}