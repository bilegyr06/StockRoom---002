import { useState } from "react"
import type { SalesInputProps } from "../types/types"

export default function SalesInput({
    inventoryItems,
    onAddSale,
    isVisible,
    onFormVisibility,
}: SalesInputProps) {
    const [productId, setProductId] = useState(inventoryItems[0]?.id ?? "")
    const [quantity, setQuantity] = useState<number | "">(1)
    const [unitPrice, setUnitPrice] = useState(inventoryItems[0]?.sellingPrice ?? "")
    const selectedProduct = inventoryItems.find((item) => item.id === productId)

    function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (!selectedProduct || quantity === "" || quantity > selectedProduct.stock) return

        onAddSale(selectedProduct, quantity, unitPrice)
        setProductId(inventoryItems[0]?.id ?? "")
        setQuantity(1)
        setUnitPrice(inventoryItems[0]?.sellingPrice ?? "")
    }

    function handleProductChange(event: React.ChangeEvent<HTMLSelectElement>) {
        const product = inventoryItems.find((item) => item.id === event.target.value)
        setProductId(event.target.value)
        setUnitPrice(product?.sellingPrice ?? 0)
    }

    function handleQuantityChange(event: React.ChangeEvent<HTMLInputElement>) {
        const inputValue = event.target.value
        if (inputValue === "") {
            setQuantity("")
            return
        }

        const value = Number(inputValue)
        if (!isNaN(value) && value >= 1) {
            setQuantity(value)
        }
    }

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
                <output>₦{(quantity === "" ? 0 : quantity * unitPrice).toLocaleString()}</output>

                <div className="form-actions">
                    <button type="button" onClick={() => onFormVisibility(false)}>
                        Cancel
                    </button>
                    <button type="submit" disabled={!selectedProduct || quantity === "" || quantity > selectedProduct.stock}>
                        Save sale
                    </button>
                </div>
            </form>
        </dialog>
    )
}
