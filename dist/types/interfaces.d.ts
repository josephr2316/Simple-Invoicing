import { CurrencyType, Brand, Model } from './enums';
export type Price = {
    price: number;
    currency: CurrencyType;
};
export interface IDiscountable {
    quantity: number;
}
export type InventoryItem = [Brand, Model, Price, number];
export type Customer = {
    name: string;
    email: string;
    cart: any;
};
export { Brand, Model } from './enums';
//# sourceMappingURL=interfaces.d.ts.map