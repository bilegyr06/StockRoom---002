import { useState } from "react"

export default function InventoryToolbar({onSearch}: {onSearch : (input: string) => void}){
    function handleInputChange(input: string) : void {
        onSearch(input)
    }


    return(
        <div>
            <input type="text" placeholder="Search Products" onChange={e => handleInputChange(e.target.value)}/>
                
            <button>+ Add Product</button>
        </div>
    )
} 