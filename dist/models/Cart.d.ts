import { Product } from './Product';
export declare class Cart {
    private productList;
    private originalPrices;
    addProduct(product: Product): void;
    calculateTotal(): number;
    calculateTotalWithoutDiscount(): number;
    listProducts(): void;
    showInvoice(customerName: string): void;
    emptyCart(): void;
    removeProduct(index: number): void;
    applyProductDiscount(): void;
    getSalesStatistics(): {
        [key: string]: {
            brand: string;
            model: string;
            quantity: number;
            totalSold: number;
        };
    };
    showSalesStatistics(): void;
    getProducts(): Product[];
}
//# sourceMappingURL=Cart.d.ts.map