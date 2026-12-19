import { Link } from "react-router-dom"
import type { InventoryPreviewProps } from "../types/types"

export default function InventoryPreview({ inventoryItems }: InventoryPreviewProps) {
    const inventoryAlerts = inventoryItems
        .filter((item) => item.status !== "In Stock")
        .sort((first, second) => first.stock - second.stock)
        .slice(0, 5)

    return (
        <section className="overview-preview" aria-labelledby="stock-alerts-heading">
            <header className="overview-preview-heading">
                <h2 id="stock-alerts-heading">Stock needing attention</h2>
                <Link to="/inventory">View inventory</Link>
            </header>
            <div className="table-scroll" tabIndex={0} role="region" aria-label="Inventory items needing attention">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Stock</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {inventoryAlerts.length === 0 ? (
                            <tr className="empty-row">
                                <td colSpan={3}>No stock needs attention.</td>
                            </tr>
                        ) : inventoryAlerts.map((item) => (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>{item.stock}</td>
                                <td><span className="stock-badge" data-status={item.status}>{item.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}
