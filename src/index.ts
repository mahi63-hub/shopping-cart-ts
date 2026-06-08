import { Product, CartItem, DiscountCode } from "./type";
import { calculateTotal, applyDiscount } from "./cart";
import { processPayment, PaymentMethod } from "./payment";

const laptop: Product = {
    id: "P001",
    name: "Laptop",
    price: 50000
};

const cart: CartItem[] = [
    {
        product: laptop,
        quantity: 2
    }
];

const discount: DiscountCode = {
    code: "SALE10",
    discountPercentage: 10
};

const total: number = calculateTotal(cart);

console.log("Total:", total);

const finalAmount: number = applyDiscount(
    total,
    discount
);

console.log("Final Amount:", finalAmount);

const payment: PaymentMethod = {
    type: "paypal",
    email: "mahi@example.com"
};

console.log(
    processPayment(payment)
);