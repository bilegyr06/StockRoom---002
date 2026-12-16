import { useState } from "react"
import type { InventoryItem } from "../data/data"
import { v4 as uuidv4 } from "uuid"
import { determineStatus } from "../data/data"

export default function ProductInput({ onAddItem, isVisible, onFormVisibility }: { onAddItem: (item: InventoryItem) => void, isVisible: boolean, onFormVisibility: (isVisible: boolean) => void }) {
    const [name, setName] = useState("")
    const [category, setCategory] = useState("")
    const [manufacturer, setManufacturer] = useState("")
    const [stock, setStock] = useState<number | "">("")
    const [costPrice, setCostPrice] = useState<number | "">("")
    const [sellingPrice, setSellingPrice] = useState<number | "">("")

    function handleAddItem(item: InventoryItem, e: React.SubmitEvent<HTMLFormElement>) : void {
        e.preventDefault()
        onAddItem(item)

        alert(`${item.stock} of "${item.name}" from "${item.manufacturer}" has been added to the inventory.`)
    }

    function handleEmptyFields() : boolean {
        return name.trim() === "" || category.trim() === "" || manufacturer.trim() === "" || stock === "" || costPrice === "" || sellingPrice === ""
    }

    return (
        <dialog open={isVisible} aria-label="Add Product Form">
            <div className="dialog-heading">
                <h2>Add a product</h2>
                <button type="button" onClick={() => onFormVisibility(false)}>Cancel</button>
            </div>

            <form className="product-form"
                onSubmit={(e) => handleAddItem({
                    id: uuidv4(),
                    name,
                    category,
                    manufacturer,
                    stock: Number(stock),
                    costPrice: Number(costPrice),
                    sellingPrice: Number(sellingPrice),
                    status: determineStatus(Number(stock))
                }, e)}
            >
                <label>Product Name
                <input id="productName" type="text" placeholder="Product Name" value={name} onChange={e => setName(e.target.value)} /></label>

                <label>Product Category
                <input id="productCategory" type="text" placeholder="Product Category" value={category} onChange={e => setCategory(e.target.value)} /></label>

                <label>Product Manufacturer
                <input id="productManufacturer" type="text" placeholder="Product Manufacturer" value={manufacturer} onChange={e => setManufacturer(e.target.value)} /></label>

                <label>Product Stock
                <input id="productStock" type="number" placeholder="Product Stock" value={stock} onChange={e => setStock(e.target.value === "" ? "" : Number(e.target.value))} /></label>

                <label>Product Cost Price
                <input id="productCostPrice" type="number" placeholder="Product Cost Price" value={costPrice} onChange={e => setCostPrice(e.target.value === "" ? "" : Number(e.target.value))} /></label>

                <label>Product Selling Price
                <input id="productSellingPrice" type="number" placeholder="Product Selling Price" value={sellingPrice} onChange={e => setSellingPrice(e.target.value === "" ? "" : Number(e.target.value))} /></label>

                <div className="form-actions">
                    <button 
                        type="submit" 
                        disabled={handleEmptyFields()}
                    >
                        Add to Inventory
                    </button>
                </div>
            </form>
            
        </dialog>
    )
}