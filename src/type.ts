export type ProductId = string & {readonly __brand: 'productId'};
export type UserId = string & {readonly __brand: 'userId'};

export interface Product {
    id: string;
    name: string;
    price: number;
}

export interface CartItem{
    product: Product;
    quantity: number;
}

export interface DiscountCode{
    code: string;
    discountPercentage: number;
}

