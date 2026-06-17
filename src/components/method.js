

export const discount = (x) =>{
    return(x - (x * 0.3))
}


export const addToCart = (item) =>{
    let cart = []
        cart = JSON.parse(localStorage.getItem("cart")) || []
        let exists = cart.find(pro => pro.id === item.id)
        if(exists) {
            exists.stock+=1
        }else{
            cart.push({...item,stock:1})
        }
        localStorage.setItem("cart", JSON.stringify(cart))
        alert("Product have already added!...");
        window.dispatchEvent(new Event ("cartUpdate"))
}


export const findTotal = (price, qty) => {
    return (price * qty)
}