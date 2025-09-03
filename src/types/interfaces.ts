import { CurrencyType, Brand, Model } from './enums';

export type Price = {
    price: number;
    currency: CurrencyType;
}

export interface IDiscountable {
    quantity: number;
}

export type InventoryItem = [Brand, Model, Price, number];

// Customer definition (Carrito will be imported later to avoid circular dependencies)
export type Customer = {
    name: string;
    email: string;
    cart: any; // Will be resolved at runtime
}

// Re-export enums to avoid circular imports
export { Brand, Model } from './enums';
