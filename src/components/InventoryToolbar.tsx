
export default function InventoryToolbar(
    {onSearch, onFormVisibility, isFormVisible}: {onSearch : (input: string) => void, onFormVisibility: (isVisible: boolean) => void, isFormVisible: boolean}
){
    function handleInputChange(input: string) : void {
        onSearch(input)
    }
    
    return(
        <div className="inventory-toolbar">
            <input type="text" aria-label="Search inventory" placeholder="Search products" onChange={e => handleInputChange(e.target.value)}/>
            <button onClick={() => onFormVisibility(!isFormVisible)}>Add Product</button>      
        </div>
    )
} 