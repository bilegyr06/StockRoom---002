import { useState } from "react"
import type { InventoryItem } from "../data/data"

export default function SalesInput({
    inventoryItems,
    onAddSale,
    isVisible,
    onFormVisibility,
}: {
    inventoryItems: InventoryItem[]
    onAddSale: (product: InventoryItem, quantity: number, unitPrice: number) => void
    isVisible: boolean
    onFormVisibility: (isVisible: boolean) => void
})
{
    const [productId, setProductId] = useState(inventoryItems[0]?.id ?? "")
    const [quantity, setQuantity] = useState(1)
    const [unitPrice, setUnitPrice] = useState(inventoryItems[0]?.sellingPrice ?? "")
    const selectedProduct = inventoryItems.find((item) => item.id === productId)

    function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (!selectedProduct) return

        onAddSale(selectedProduct, quantity, unitPrice)
        alert(`Sale recorded: ${quantity} of "${selectedProduct?.name}" sold at ₦${unitPrice.toLocaleString()} each.`)
        onFormVisibility(false)
    }

    function handleProductChange(event: React.ChangeEvent<HTMLSelectElement>) {
        const product = inventoryItems.find((item) => item.id === event.target.value)
        setProductId(event.target.value)
        setUnitPrice(product?.sellingPrice ?? 0)
    }

    function handleQuantityChange(event: React.ChangeEvent<HTMLInputElement>) {
        const value = Number(event.target.value)
        if (!isNaN(value) && value >= 1) {
            setQuantity(value)
        }
    }

    // function handleUnitPriceChange(event: React.ChangeEvent<HTMLInputElement>) {
    //     const value = Number(event.target.value)
    //     if (!isNaN(value) && value >= 0) {
    //         setUnitPrice(value)
    //     }
    // }


    return (
        <dialog open={isVisible} aria-label="Record a Sale Form">
            <h2>Record a sale</h2>
            <p>Pick a product and quantity. Unit price comes from inventory.</p>

            <form
                onSubmit={(event) => {
                    if (selectedProduct) {
                        handleFormSubmit(event)
                    }
                }}
            >
                <label htmlFor="saleProduct">Product</label>
                <select
                    id="saleProduct"
                    value={productId}
                    onChange={handleProductChange}
                    required
                >
                    {inventoryItems.map((item) => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>

                {selectedProduct && (
                    <p>
                        {selectedProduct.stock} available · Unit cost ₦{selectedProduct.costPrice.toLocaleString()}
                    </p>
                )}

                <label htmlFor="saleQuantity">Quantity</label>
                <input
                    id="saleQuantity"
                    type="number"
                    min="1"
                    max={selectedProduct?.stock}
                    value={quantity}
                    onChange={handleQuantityChange}
                    required
                />

                <label htmlFor="saleUnitPrice">Unit price (₦)</label>
                <input
                    id="saleUnitPrice"
                    type="number"
                    min="0"
                    value={unitPrice}
                    readOnly
                    required
                />

                <p>Sale total</p>
                <output>₦{(quantity * unitPrice).toLocaleString()}</output>

                <div className="form-actions">
                    <button type="button" onClick={() => onFormVisibility(false)}>
                        Cancel
                    </button>
                    <button type="submit" disabled={!selectedProduct || quantity > selectedProduct.stock}>
                        Save sale
                    </button>
                </div>
            </form>
        </dialog>
    )
}
