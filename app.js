// Constants
const DISCOUNT_THRESHOLD = 100;
const DISCOUNT_RATE = 0.10;

// functions
function calculateSubtotal(cart) {
    let subTotal = 0;

    for (const cartItem of cart) {
        subTotal += (cartItem.price * cartItem.quantity);        
    }
    return subTotal;
}

function applyDiscount(subTotal) {
    if (subTotal >= DISCOUNT_THRESHOLD) {
        return subTotal - (subTotal * DISCOUNT_RATE);
    } else {
        return subTotal;
    }
}

// input
const cart = [
    { name: "Laptop Bag", price: 25, quantity: 1 },
    { name: "Wireless Mouse", price: 30, quantity: 2 },
    { name: "Mechanical Keyboard", price: 70, quantity: 1 }
];

// process
const subTotal = calculateSubtotal(cart);
const total = applyDiscount(subTotal);

// output
console.log("SubTotal:", subTotal);
console.log("Total:", total);
