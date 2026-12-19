import { useState } from "react";
import MetricCard from "../components/MetricCard"
import SalesTable from "../components/SalesTable";
import SalesInput from "../components/SalesInput";
import { salesMetrics } from "../data/data"
import type { SalesPageProps } from "../types/types"
import { calculateSaleFinancials } from "../utils/sales"

export default function SalesPage({ sales, inventoryItems, onAddSale }: SalesPageProps){
    const [formVisible, setFormVisible] = useState(false);
    const [salesSearchTerm, setSalesSearchTerm] = useState("");

    function handleSale() : void {
        setFormVisible(true);
    }

    function handleSalesSearch(event: React.ChangeEvent<HTMLInputElement>) : void {
        setSalesSearchTerm(event.target.value.toLowerCase());
    }

    const salesTotals = sales.reduce(
        (totals, sale) => {
            const { revenue, grossProfit } = calculateSaleFinancials(sale)

            return {
                revenue: totals.revenue + revenue,
                grossProfit: totals.grossProfit + grossProfit,
                unitsSold: totals.unitsSold + sale.quantity,
            }
        },
        { revenue: 0, grossProfit: 0, unitsSold: 0 }
    )

    const calculatedSalesMetrics = salesMetrics.map((metric) => {
        if (metric.id === 1) return { ...metric, value: salesTotals.revenue }
        if (metric.id === 2) return { ...metric, value: salesTotals.grossProfit }
        if (metric.id === 3) return { ...metric, value: salesTotals.unitsSold }
        return metric
    })

    const filteredSales = sales.filter(
        sale => {
        if (salesSearchTerm.trim() === "") return true; 
            return [
                sale.date,
                sale.productName,
                sale.quantity.toString(),
                sale.unitPrice.toString(),
                sale.unitCostAtSale.toString(),
            ].some(property => property.includes(salesSearchTerm))
        }
);

    return(
        <div>
            <section className="page-heading" aria-label="Introduction and sales recording">
                <div>
                    <h1>Sales</h1>
                    <p>Record a sale and see what you have sold</p>
                </div>

                <button onClick={()=> handleSale()}>+ Record Sale</button>
            </section>

            <section className="metric-grid sales-metrics" aria-label="Sales metrics">
                {calculatedSalesMetrics.map(
                    metric => (
                        <MetricCard
                            key={metric.id}
                            label = {metric.label}
                            icon = {metric.icon}
                            value = {metric.value}
                        />
                    )
                )}
            </section>

            <SalesInput
                isVisible={formVisible}
                onFormVisibility={setFormVisible}
                onAddSale={onAddSale}
                inventoryItems={inventoryItems}
            />

            <section className="table-panel" aria-label="Sales history">
                <div className="table-heading">
                    <div>
                        <h2>Sales History</h2>
                        <p>All recorded sales</p>
                    </div>

                    <input 
                        type="text" 
                        aria-label="Search sales" 
                        placeholder="Search Sales"
                        onChange={handleSalesSearch}
                    />
                </div>

                <SalesTable sales={filteredSales}/>
            </section>



        </div>
    )
}