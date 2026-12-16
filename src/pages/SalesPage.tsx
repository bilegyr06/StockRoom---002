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

    function handleSale() : void {
        setFormVisible(true);
    }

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
            <section aria-label="Introduction and sales recording">
                <div>
                    <h1>Sales</h1>
                    <p>Record a sale and see what you have sold</p>
                </div>

                <button onClick={()=> handleSale()}>+ Record Sale</button>
            </section>

            <section aria-label="Sales Metrics">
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

            <section aria-label="Sales table">
                <div>
                    <div>
                        <h2>Sales History</h2>
                        <p>All time, newest first</p>
                    </div>

                    <input type="text" placeholder="Search Products"/>
                </div>

                <SalesTable sales={sales}/>
            </section>



        </div>
    )
}