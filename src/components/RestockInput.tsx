import { useState } from "react"
import type { RestockInputProps } from "../types/types"

export default function RestockInput({ product, onRestock, onClose }: RestockInputProps) {
    const [quantity, setQuantity] = useState<number | "">("")
    const [unitCost, setUnitCost] = useState<number | "">("")
    const isValid = quantity !== "" && Number.isInteger(quantity) && quantity > 0
        && unitCost !== "" && Number.isFinite(unitCost) && unitCost >= 0

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!isValid) return

        onRestock(product, quantity, unitCost)
        setQuantity("")
        setUnitCost("")
    }

    return (
        <dialog open aria-label={`Restock ${product.name}`}>
            <div className="dialog-heading">
                <h2>Restock {product.name}</h2>
                <button type="button" onClick={onClose}>Cancel</button>
            </div>

            <p>
                {product.stock} on hand · Average unit cost ₦{product.costPrice.toLocaleString()}
            </p>

            <form className="product-form" onSubmit={handleSubmit}>
                <label htmlFor="restockQuantity">Quantity received</label>
                <input
                    id="restockQuantity"
                    type="number"
                    min="1"
                    step="1"
                    value={quantity}
                    onChange={(event) => {
                        const value = event.target.value
                        setQuantity(value === "" ? "" : Number(value))
                    }}
                    required
                />

                <label htmlFor="restockUnitCost">Purchase cost per item (₦)</label>
                <input
                    id="restockUnitCost"
                    type="number"
                    min="0"
                    step="any"
                    value={unitCost}
                    onChange={(event) => {
                        const value = event.target.value
                        setUnitCost(value === "" ? "" : Number(value))
                    }}
                    required
                />

                <div className="form-actions">
                    <button type="submit" disabled={!isValid}>
                        Add stock
                    </button>
                </div>
            </form>
        </dialog>
    )
}
