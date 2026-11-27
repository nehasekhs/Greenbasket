function addToCart(product, price, quantityId){

    let qty = parseInt(
        document.getElementById(quantityId).value
    );

    if(qty <= 0 || isNaN(qty)){
        alert("Quantity must be positive");
        return;
    }

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        product,
        price,
        qty,
        amount: price * qty
    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert(product + " added successfully");
}

function loadCart(){

    let container =
        document.getElementById("cartData");

    if(!container) return;

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length === 0){
        container.innerHTML =
        "<h3>Your Cart Is Empty</h3>";
        return;
    }

    let html =
    "<table><tr><th>Product</th><th>Price</th><th>Qty</th><th>Amount</th></tr>";

    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.amount;

        html += `
        <tr>
            <td>${item.product}</td>
            <td>${item.price}</td>
            <td>${item.qty}</td>
            <td>${item.amount}</td>
        </tr>`;
    });

    let discount =
        subtotal >= 500 ? subtotal * 0.10 : 0;

    let finalPayable =
        subtotal - discount;

    html += `
    </table>

    <h3>Subtotal : ${subtotal}</h3>
    <h3>Discount : ${discount}</h3>
    <h2>Final Payable : ${finalPayable}</h2>`;

    container.innerHTML = html;
}

loadCart();