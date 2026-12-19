import type { RestockHistoryProps } from "../types/types"

export default function RestockHistory({ product, receipts, onClose }: RestockHistoryProps) {
    const productReceipts = receipts
        .filter((receipt) => receipt.productId === product.id)
        .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))

    return (
        <dialog open aria-label={`Restock history for ${product.name}`}>
            <div className="dialog-heading">
                <h2>Restock history: {product.name}</h2>
                <button type="button" onClick={onClose}>Close</button>
            </div>

            {productReceipts.length === 0 ? (
                <p>No restocks recorded for this product yet.</p>
            ) : (
                <div className="table-scroll" tabIndex={0} role="region" aria-label="Product restock history">
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Quantity</th>
                                <th>Unit Cost</th>
                                <th>Total Cost</th>
                            </tr>
                        </thead>
                        <tbody>
                            {productReceipts.map((receipt) => (
                                <tr key={receipt.id}>
                                    <td>
                                        {new Date(receipt.date).toLocaleString("en-US", {
                                            month: "2-digit",
                                            day: "2-digit",
                                            year: "numeric",
                                            hour: "numeric",
                                            minute: "2-digit",
                                        })}
                                    </td>
                                    <td>{receipt.quantity}</td>
                                    <td>₦{receipt.unitCost.toLocaleString()}</td>
                                    <td>₦{(receipt.quantity * receipt.unitCost).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </dialog>
    )
}
