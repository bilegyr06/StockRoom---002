import type { SalesTableProps } from "../types/types"
import { calculateSaleFinancials } from "../utils/sales"

export default function SalesTable({ sales }: SalesTableProps) {
    return (
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Recorded sales table">
        <table>
            <thead>
                <tr>
                    <th>Product Name</th>
                    <th>Quantity</th>
                    <th>Date</th>
                    <th>Unit Price</th>
                    <th>Revenue</th>
                    <th>Gross Profit</th>
                </tr>
            </thead>
            <tbody>
                {!sales.length && <tr className="empty-row"><td colSpan={6}>No sales recorded yet.</td></tr>}
                {sales.map((sale) => {
                    const { revenue, grossProfit } = calculateSaleFinancials(sale)
                    return (
                        <tr key={sale.id}>
                            <td>{sale.productName}</td>
                            <td>{sale.quantity}</td>
                            <td>{sale.date}</td>
                            <td>{sale.unitPrice}</td>
                            <td>{revenue}</td>
                            <td>{grossProfit}</td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
        </div>
    )
}
