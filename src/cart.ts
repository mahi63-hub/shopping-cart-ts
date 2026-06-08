import { CartItem, DiscountCode } from "./type";

export function calculateTotal(items: CartItem[]): number {
    let total=0;
    for(const item of items){
        total+=item.product.price*item.quantity;
    }   
    return total;
}

export function applyDiscount(total: number, discountCode: DiscountCode): number {
    const discountAmount = total * (discountCode.discountPercentage / 100);
    return total - discountAmount;
}