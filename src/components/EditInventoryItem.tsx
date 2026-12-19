import { useState } from "react"
import type { InventoryItem, InventoryItemUpdate } from "../types/types"

type EditInventoryItemProps = {
    product: InventoryItem
    onSave: (productId: string, updates: InventoryItemUpdate) => void
    onClose: () => void
}

export default function EditInventoryItem({ product, onSave, onClose }: EditInventoryItemProps) {
    const [name, setName] = useState(product.name)
    const [category, setCategory] = useState(product.category)
    const [manufacturer, setManufacturer] = useState(product.manufacturer)
    const [sellingPrice, setSellingPrice] = useState<number | "">(product.sellingPrice)
    const isValid = name.trim() !== ""
        && category.trim() !== ""
        && manufacturer.trim() !== ""
        && sellingPrice !== ""
        && Number.isFinite(sellingPrice)
        && sellingPrice >= 0

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!isValid) return

        onSave(product.id, {
            name: name.trim(),
            category: category.trim(),
            manufacturer: manufacturer.trim(),
            sellingPrice,
        })
        onClose()
    }

    return (
        <dialog open aria-label={`Edit ${product.name}`}>
            <div className="dialog-heading">
                <h2>Edit product</h2>
                <button type="button" onClick={onClose}>Cancel</button>
            </div>

            <form className="product-form" onSubmit={handleSubmit}>
                <label htmlFor="editProductName">Product name</label>
                <input
                    id="editProductName"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />

                <label htmlFor="editProductCategory">Product category</label>
                <input
                    id="editProductCategory"
                    type="text"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    required
                />

                <label htmlFor="editProductManufacturer">Product manufacturer</label>
                <input
                    id="editProductManufacturer"
                    type="text"
                    value={manufacturer}
                    onChange={(event) => setManufacturer(event.target.value)}
                    required
                />

                <label htmlFor="editProductSellingPrice">Selling price (₦)</label>
                <input
                    id="editProductSellingPrice"
                    type="number"
                    min="0"
                    step="any"
                    value={sellingPrice}
                    onChange={(event) => {
                        const value = event.target.value
                        setSellingPrice(value === "" ? "" : Number(value))
                    }}
                    required
                />

                <div className="form-actions">
                    <button type="submit" disabled={!isValid}>Save changes</button>
                </div>
            </form>
        </dialog>
    )
}
