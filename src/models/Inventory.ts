import { Product } from './Product';
import { ProductType, Brand, Model } from '../types/enums';

export interface InventoryItem {
    product: Product;
    stock: number;
    sold: number;
    lastUpdated: Date;
}

export class Inventory {
    private items: Map<string, InventoryItem> = new Map();
    private static instance: Inventory;

    private constructor() {
        this.initializeInventory();
    }

    public static getInstance(): Inventory {
        if (!Inventory.instance) {
            Inventory.instance = new Inventory();
        }
        return Inventory.instance;
    }

    private generateKey(brand: Brand, model: Model): string {
        return `${brand}-${model}`;
    }

    private initializeInventory(): void {
        // Inventario inicial de productos
        const initialProducts = [
            { brand: Brand.Patron, model: Model.Silver, stock: 50, price: 5500, type: ProductType.Alcoholic },
            { brand: Brand.Patron, model: Model.Platinum, stock: 30, price: 6500, type: ProductType.Alcoholic },
            { brand: Brand.Brugal, model: Model.XV, stock: 40, price: 2500, type: ProductType.Alcoholic },
            { brand: Brand.Brugal, model: Model.Legend, stock: 60, price: 1200, type: ProductType.Alcoholic },
            { brand: Brand.Presidente, model: Model.Light_Normal, stock: 100, price: 200, type: ProductType.Alcoholic },
            { brand: Brand.SevenUp, model: Model.SevenUp, stock: 200, price: 100, type: ProductType.NonAlcoholic },
            { brand: Brand.Mott, model: Model.Apple, stock: 80, price: 150, type: ProductType.NonAlcoholic },
            { brand: Brand.Gatorade, model: Model.Purple, stock: 120, price: 180, type: ProductType.NonAlcoholic }
        ];

        initialProducts.forEach(item => {
            const product = new Product(
                `${item.brand} ${item.model}`, 
                item.price, 
                item.type, 
                item.brand, 
                item.model
            );
            
            this.addProduct(product, item.stock);
        });
    }

    public addProduct(product: Product, quantity: number): void {
        const key = this.generateKey(product.brand, product.model);
        
        if (this.items.has(key)) {
            const existingItem = this.items.get(key)!;
            existingItem.stock += quantity;
            existingItem.lastUpdated = new Date();
        } else {
            this.items.set(key, {
                product: product,
                stock: quantity,
                sold: 0,
                lastUpdated: new Date()
            });
        }
    }

    public removeProduct(brand: Brand, model: Model, quantity: number): boolean {
        const key = this.generateKey(brand, model);
        const item = this.items.get(key);
        
        if (!item || item.stock < quantity) {
            return false;
        }
        
        item.stock -= quantity;
        item.sold += quantity;
        item.lastUpdated = new Date();
        return true;
    }

    public getStock(brand: Brand, model: Model): number {
        const key = this.generateKey(brand, model);
        return this.items.get(key)?.stock || 0;
    }

    public getSold(brand: Brand, model: Model): number {
        const key = this.generateKey(brand, model);
        return this.items.get(key)?.sold || 0;
    }

    public getInventoryItem(brand: Brand, model: Model): InventoryItem | undefined {
        const key = this.generateKey(brand, model);
        return this.items.get(key);
    }

    public getAllItems(): InventoryItem[] {
        return Array.from(this.items.values());
    }

    public getLowStockItems(threshold: number = 10): InventoryItem[] {
        return this.getAllItems().filter(item => item.stock <= threshold);
    }

    public getOutOfStockItems(): InventoryItem[] {
        return this.getAllItems().filter(item => item.stock === 0);
    }

    public getTotalInventoryValue(): number {
        return this.getAllItems().reduce((total, item) => {
            return total + (item.stock * item.product.price);
        }, 0);
    }

    public getTotalSoldValue(): number {
        return this.getAllItems().reduce((total, item) => {
            return total + (item.sold * item.product.price);
        }, 0);
    }

    public showInventoryStatus(): void {
        console.log('\n' + '='.repeat(80));
        console.log('                    📦 INVENTORY STATUS');
        console.log('='.repeat(80));
        
        this.getAllItems().forEach(item => {
            const stockStatus = item.stock === 0 ? '🔴 OUT OF STOCK' : 
                              item.stock <= 10 ? '🟡 LOW STOCK' : '🟢 IN STOCK';
            
            console.log(`\n🏷️ ${item.product.brand} - ${item.product.model}`);
            console.log(`   📦 Available: ${item.stock} units`);
            console.log(`   💰 Price: $${item.product.price.toFixed(2)}`);
            console.log(`   📊 Sold: ${item.sold} units`);
            console.log(`   💵 Stock Value: $${(item.stock * item.product.price).toFixed(2)}`);
            console.log(`   📅 Last Updated: ${item.lastUpdated.toLocaleDateString()}`);
            console.log(`   Status: ${stockStatus}`);
        });
        
        console.log('\n' + '='.repeat(80));
        console.log('📈 INVENTORY SUMMARY:');
        console.log(`   📦 Total Products: ${this.getAllItems().length}`);
        console.log(`   🟢 In Stock: ${this.getAllItems().filter(item => item.stock > 0).length}`);
        console.log(`   🔴 Out of Stock: ${this.getOutOfStockItems().length}`);
        console.log(`   🟡 Low Stock (≤10): ${this.getLowStockItems().length}`);
        console.log(`   💰 Total Stock Value: $${this.getTotalInventoryValue().toFixed(2)}`);
        console.log(`   💵 Total Sold Value: $${this.getTotalSoldValue().toFixed(2)}`);
        console.log('='.repeat(80));
    }

    public showLowStockAlert(): void {
        const lowStockItems = this.getLowStockItems();
        const outOfStockItems = this.getOutOfStockItems();
        
        if (lowStockItems.length > 0 || outOfStockItems.length > 0) {
            console.log('\n⚠️  INVENTORY ALERTS:');
            
            if (outOfStockItems.length > 0) {
                console.log('\n🔴 OUT OF STOCK:');
                outOfStockItems.forEach(item => {
                    console.log(`   • ${item.product.brand} ${item.product.model}`);
                });
            }
            
            if (lowStockItems.length > 0) {
                console.log('\n🟡 LOW STOCK (≤10 units):');
                lowStockItems.forEach(item => {
                    console.log(`   • ${item.product.brand} ${item.product.model} - ${item.stock} units left`);
                });
            }
        }
    }

    public restock(brand: Brand, model: Model, quantity: number): boolean {
        const key = this.generateKey(brand, model);
        const item = this.items.get(key);
        
        if (!item) {
            return false;
        }
        
        item.stock += quantity;
        item.lastUpdated = new Date();
        return true;
    }

    public getInventoryStatistics(): {
        totalProducts: number;
        inStock: number;
        outOfStock: number;
        lowStock: number;
        totalStockValue: number;
        totalSoldValue: number;
        topSellingProducts: Array<{brand: Brand, model: Model, sold: number, revenue: number}>;
    } {
        const topSelling = this.getAllItems()
            .filter(item => item.sold > 0)
            .sort((a, b) => b.sold - a.sold)
            .slice(0, 5)
            .map(item => ({
                brand: item.product.brand,
                model: item.product.model,
                sold: item.sold,
                revenue: item.sold * item.product.price
            }));

        return {
            totalProducts: this.getAllItems().length,
            inStock: this.getAllItems().filter(item => item.stock > 0).length,
            outOfStock: this.getOutOfStockItems().length,
            lowStock: this.getLowStockItems().length,
            totalStockValue: this.getTotalInventoryValue(),
            totalSoldValue: this.getTotalSoldValue(),
            topSellingProducts: topSelling
        };
    }
}
