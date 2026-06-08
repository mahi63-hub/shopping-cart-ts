import { Product } from "./type";

export type ApiResponse<T> = {
    data: T;
    success: boolean;
    message: string;
};

export const sampleResponse: ApiResponse<Product[]> = {
    data: [],
    success: true,
    message: "Products loaded"
};