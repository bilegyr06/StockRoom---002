import type { SalesTableProps } from "../types/types"

export default function SalesTable({ sales }: SalesTableProps) {
    return (
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Recorded sales table">
        <table>
            <thead>
                <tr>
                    <th>Product Name</th>
                    <th>Quantity</th>
                    <th>Date</th>
                    <th>Cost Price</th>
                    <th>Unit Price</th>
                </tr>
            </thead>
            <tbody>
                {!sales.length && <tr className="empty-row"><td colSpan={6}>No sales recorded yet.</td></tr>}
                {sales.map((sale) => {
                    return (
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
                            <td>{sale.unitCostAtSale}</td>
                            <td>{sale.unitPrice}</td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
        </div>
    )
}
