document.addEventListener("DOMContentLoaded", (e) => {
    const products = [
        { id: 1, name: "Product 1", price: 10.99 },
        { id: 2, name: "Product 2", price: 19.99 },
        { id: 3, name: "Product 3", price: 29.99 },
        { id: 4, name: "Product 4", price: 39.99 },
        { id: 5, name: "Product 5", price: 49.99 },
        { id: 6, name: "Product 6", price: 59.99 },
        { id: 7, name: "Product 7", price: 69.99 },
        { id: 8, name: "Product 8", price: 79.99 },
        { id: 9, name: "Product 9", price: 89.99 },
        { id: 10, name: "Product 10", price: 99.99 },

    ]
    const cart = [];
    const list = document.getElementById("product-list")
    const items = document.getElementById("cart-items")
    const emptycart = document.getElementById("empty-cart")
    const cartTotal = document.getElementById("cart-total")
    const checkout = document.getElementById("total-price")
    const btn = document.getElementById("checkout-btn")

    products.forEach(product => {
        const productdiv = document.createElement("div")
        productdiv.classList.add("product")
        productdiv.innerHTML = `
        <span>${product.name}-$${product.price}</span>
        <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        `
        list.appendChild(productdiv)
    })
    list.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const proid = parseInt(e.target.getAttribute("data-id"))
            const product = products.find(product => product.id === proid)
            addTOCart(product)
        }
    })
    function addTOCart(product) {
        cart.push(product)
        rendercard()
    }
    function rendercard() {
        items.innerText = ""
        let total = 0

        if (cart.length > 0) {
            emptycart.classList.add("hidden")
            cartTotal.classList.remove("hidden")
            cart.forEach((item, index) => {
                total += item.price
                const cartitemss = document.createElement("div")
                cartitemss.innerHTML = `
                    ${item.name}-$${item.price.toFixed(2)}
                    <button class="delete-btn">delete</button>`
                    const deletebtn = cartitemss.querySelector(".delete-btn")
                    deletebtn.addEventListener("click", () => {
                        event.stopPropagation(); // (optional) prevent bubbling
                        cart.splice(index, 1); // remove item from array
                        rendercard(); // re-render the cart
                        
                        
                    })
                    

                    
                items.appendChild(cartitemss)
                
            })



        } else {
            emptycart.classList.remove("hidden")
        }
        checkout.innerText = total.toFixed(2)


    }
    btn.addEventListener("click", () => {
        cart.length = 0
        alert("your order has been placed")
        rendercard()

    })
})