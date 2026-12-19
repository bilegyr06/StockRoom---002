import { useState } from "react";
import MetricCard from "../components/MetricCard"
import SalesTable from "../components/SalesTable";
import type { InventoryItem, SaleItem } from "../data/data";
import SalesInput from "../components/SalesInput";

type SalesMetric = {
    id: number,
    label: string,
    icon: string,
    value: number,
}

export default function SalesPage({ sales, inventoryItems, onAddSale }: { sales: SaleItem[], inventoryItems: InventoryItem[], onAddSale: (inventoryItem: InventoryItem, quantity: number, unitPrice: number) => void }){
    const [formVisible, setFormVisible] = useState(false);
    const [salesSearchTerm, setSalesSearchTerm] = useState("");

    function handleSale() : void {
        setFormVisible(true);
    }

    function handleSalesSearch(event: React.ChangeEvent<HTMLInputElement>) : void {
        setSalesSearchTerm(event.target.value.toLowerCase());
    }

    const filteredSales = sales.filter(
        sale => {
        if (salesSearchTerm.trim() === "") return true; 
            [
                sale.date,
                sale.grossProfit.toString(),
                sale.productName,
                sale.revenue.toString(),
                sale.quantity.toString(),
                sale.unitPrice.toString(),
            ].some(property => property.includes(salesSearchTerm))
        }
);

    const salesMetrics: SalesMetric[] = [
        {
            id: 1,
            label: "Total Revenue",
            icon: "wallet-icon",
            value: 185000,
        },
        {
            id: 2,
            label: "Gross Profit",
            icon: "upwards-trend-icon",
            value: 10000000,
        },
        {
            id: 3,
            label: "Units Sold",
            icon: "caution-icon",
            value: 2
        },

    ]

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
                {salesMetrics.map(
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