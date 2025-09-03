import { ProductType, Brand, Model } from '../types/enums';
export declare class Product {
    name: string;
    price: number;
    type: ProductType;
    brand: Brand;
    model: Model;
    constructor(name: string, price: number, type: ProductType, brand: Brand, model: Model);
    applyTax(rate: number): number;
    applyDiscount(percentage: number): number;
}
//# sourceMappingURL=Product.d.ts.map