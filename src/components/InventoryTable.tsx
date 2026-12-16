import {type InventoryItem} from "../data/data"

export default function InventoryTable({ inventoryItems, searchTerm }: { inventoryItems: InventoryItem[], searchTerm: string }){
        
    return(
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Inventory table">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Manufacturer</th>
                        <th>Stock Quantity</th>
                        <th>Cost Price</th>
                        <th>Selling Price</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {searchTerm.trim() === "" ? (inventoryItems.map(item => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>{item.category}</td>
                            <td>{item.manufacturer}</td>
                            <td>{item.stock}</td>
                            <td>{item.costPrice}</td>
                            <td>{item.sellingPrice}</td>
                            <td><span className="stock-badge" data-status={item.status}>{item.status}</span></td>
                        </tr>))) : (inventoryItems.filter(
                            item => item.category.toLowerCase().includes(searchTerm.toLowerCase())
                            || item.costPrice.toString().includes(searchTerm.toLowerCase())
                            || item.manufacturer.toLowerCase().includes(searchTerm.toLowerCase())
                            || item.name.toLowerCase().includes(searchTerm.toLowerCase())
                            || item.sellingPrice.toString().includes(searchTerm.toLowerCase())
                            || item.stock.toString().includes(searchTerm.toLowerCase())
                            || item.status.toLowerCase().includes(searchTerm.toLowerCase())
                        ).map(item =>  (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>{item.category}</td>
                                <td>{item.manufacturer}</td>
                                <td>{item.stock}</td>
                                <td>{item.costPrice}</td>
                                <td>{item.sellingPrice}</td>
                                <td><span className="stock-badge" data-status={item.status}>{item.status}</span></td>
                            </tr>
                            )))
                    }
                </tbody>
            </table>
        </div>
    )
}