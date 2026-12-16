import type { SaleItem } from "../data/data";

export default function SalesTable({ sales }: { sales: SaleItem[] }) {
    return (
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
                {sales.map((sale) => (
                    <tr key={sale.id}>
                        <td>{sale.productName}</td>
                        <td>{sale.quantity}</td>
                        <td>{sale.date}</td>
                        <td>{sale.unitPrice}</td>
                        <td>{sale.revenue}</td>
                        <td>{sale.grossProfit}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
