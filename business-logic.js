function calculateAmount(price, quantity){
    return price * quantity;
}

function calculateTotal(amounts){
    return amounts.reduce((sum, amount) => sum + amount, 0);
}

function calculateFinalPayable(subtotal){

    let discount = subtotal >= 500 ? subtotal * 0.10 : 0;

    return subtotal - discount;
}

module.exports = {
    calculateAmount,
    calculateTotal,
    calculateFinalPayable
};