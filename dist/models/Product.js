"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(name, price, type, brand, model) {
        this.name = name;
        this.price = price;
        this.type = type;
        this.brand = brand;
        this.model = model;
    }
    applyTax(rate) {
        const tax = this.price * rate;
        this.price += tax;
        return this.price;
    }
    applyDiscount(percentage) {
        console.log(`Applying ${percentage}% discount to ${this.name} with original price $${this.price.toFixed(2)}`);
        const discount = this.price * (percentage / 100);
        console.log(`Discount applied: $${discount.toFixed(2)}`);
        this.price -= discount;
        return this.price;
    }
}
exports.Product = Product;
//# sourceMappingURL=Product.js.map