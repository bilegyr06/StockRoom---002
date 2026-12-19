import type { InventoryTableProps } from "../types/types"

export default function InventoryTable({ inventoryItems, searchTerm, onEditItem, onRestock, onViewRestockHistory }: InventoryTableProps){
    const filteredInventory = inventoryItems.filter(
        item => {
        if (searchTerm.trim() === "") return true;

        return [
            item.category,
            item.costPrice.toString(),
            item.manufacturer,
            item.name,
            item.sellingPrice.toString(),
            item.status,
            item.stock.toString(),
        ].some(property => property.includes(searchTerm))
        }
)

    return(
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Inventory table">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Manufacturer</th>
                        <th>Stock Quantity</th>
                        <th>Average Cost</th>
                        <th>Selling Price</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {(filteredInventory.map(item => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>{item.category}</td>
                            <td>{item.manufacturer}</td>
                            <td>{item.stock}</td>
                            <td>{item.costPrice}</td>
                            <td>{item.sellingPrice}</td>
                            <td><span className="stock-badge" data-status={item.status}>{item.status}</span></td>
                            <td>
                                <div className="inventory-actions">
                                    <button type="button" onClick={() => onEditItem(item)}>Edit</button>
                                    <button type="button" onClick={() => onRestock(item)}>Restock</button>
                                    <button type="button" onClick={() => onViewRestockHistory(item)}>History</button>
                                </div>
                            </td>
                        </tr>)))
                    }
                </tbody>
            </table>
        </div>
    )
}