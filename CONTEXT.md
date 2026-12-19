# Inventory and sales

This context defines the product, stock, and sale terms used throughout StockRoom.

**Inventory item**:
A sellable product or variant tracked independently, with its own stock quantity, average unit cost, and current selling price.
_Avoid_: Product batch, stock receipt

**Stock receipt**:
A record of stock added to an inventory item and the purchase cost per unit at the time it was received.
_Avoid_: Inventory item

**Current selling price**:
The price used for future sales of an inventory item. Updating it does not change the prices recorded on completed sales.
_Avoid_: Sale price

**Sale record**:
A completed sale that preserves the product name, unit selling price, and unit cost as they were when the sale was made.
_Avoid_: Current inventory price
