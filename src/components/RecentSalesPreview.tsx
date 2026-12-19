import { Link } from "react-router-dom"
import type { RecentSalesPreviewProps } from "../types/types"

export default function RecentSalesPreview({ sales }: RecentSalesPreviewProps) {
    const recentSales = [...sales]
        .sort((first, second) => new Date(second.date).getTime() - new Date(first.date).getTime())
        .slice(0, 5)

    return (
        <section className="overview-preview" aria-labelledby="recent-sales-heading">
            <header className="overview-preview-heading">
                <h2 id="recent-sales-heading">Recent sales</h2>
                <Link to="/sales">View sales</Link>
            </header>
            <div className="table-scroll" tabIndex={0} role="region" aria-label="Five most recent sales">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Date</th>
                            <th>Sale total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentSales.length === 0 ? (
                            <tr className="empty-row">
                                <td colSpan={4}>No sales recorded yet.</td>
                            </tr>
                        ) : recentSales.map((sale) => (
                            <tr key={sale.id}>
                                <td>{sale.productName}</td>
                                <td>{sale.quantity}</td>
                                <td>
                                    {new Date(sale.date).toLocaleDateString("en-US", {
                                        day: "2-digit",
                                        month: "2-digit",
                                        year: "numeric",
                                    })}
                                </td>
                                <td>₦{(sale.quantity * sale.unitPrice).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}
