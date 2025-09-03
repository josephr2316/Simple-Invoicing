import { ProductType, Brand, Model } from '../types/enums';

export class Product {
    public name: string;
    public price: number;
    public type: ProductType;
    public brand: Brand;
    public model: Model;

    constructor(name: string, price: number, type: ProductType, brand: Brand, model: Model) {
        this.name = name;
        this.price = price;
        this.type = type;
        this.brand = brand;
        this.model = model;
    }

    applyTax(rate: number): number {
        const tax = this.price * rate;
        this.price += tax;
        return this.price;
    }

    applyDiscount(percentage: number): number {
        console.log(`Applying ${percentage}% discount to ${this.name} with original price $${this.price.toFixed(2)}`);
        const discount = this.price * (percentage / 100);
        console.log(`Discount applied: $${discount.toFixed(2)}`);
        this.price -= discount;
        return this.price;
    }
}
