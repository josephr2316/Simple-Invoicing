import { ProductType, Brand, Model } from './types/enums';
import { Product } from './models/Product';
import { Cart } from './models/Cart';
import { Customer } from './types/interfaces';
import { BillingManager } from './models/BillingManager';
import { Inventory } from './models/Inventory';

// Create billing manager
const billingManager = new BillingManager();

console.log('🍷 SIMPLE INVOICING SYSTEM - ALTERN A ACADEMY');
console.log('='.repeat(60));

// ===== FACTURA 1: Cliente con descuento por múltiples artículos =====
console.log('\n=== CREATING INVOICE #1 ===');
const cart1 = new Cart();
const customer1: Customer = { 
    name: "Juan Pérez", 
    email: "juan.perez@email.com", 
    cart: cart1 
};

// Add products to cart 1 (with duplicates for discount)
const product1_1 = new Product("Patron Silver Tequila", 5500, ProductType.Alcoholic, Brand.Patron, Model.Silver);
const product1_2 = new Product("Patron Silver Tequila", 5500, ProductType.Alcoholic, Brand.Patron, Model.Silver);
const product1_3 = new Product("Brugal XV Rum", 2500, ProductType.Alcoholic, Brand.Brugal, Model.XV);
const product1_4 = new Product("7up Soda", 100, ProductType.NonAlcoholic, Brand.SevenUp, Model.SevenUp);

cart1.addProduct(product1_1);
cart1.addProduct(product1_2);
cart1.addProduct(product1_3);
cart1.addProduct(product1_4);

cart1.applyProductDiscount();
cart1.showInvoice(customer1.name); // Mostrar factura profesional

const invoice1 = billingManager.createInvoice(customer1);
console.log(`✅ Invoice #${invoice1.id} created for ${invoice1.customerName}`);

// ===== FACTURA 2: Cliente con variedad de productos =====
console.log('\n=== CREATING INVOICE #2 ===');
const cart2 = new Cart();
const customer2: Customer = { 
    name: "María García", 
    email: "maria.garcia@email.com", 
    cart: cart2 
};

const product2_1 = new Product("Patron Platinum Tequila", 6500, ProductType.Alcoholic, Brand.Patron, Model.Platinum);
const product2_2 = new Product("Brugal Legend Rum", 1200, ProductType.Alcoholic, Brand.Brugal, Model.Legend);
const product2_3 = new Product("Presidente Light Beer", 200, ProductType.Alcoholic, Brand.Presidente, Model.Light_Normal);
const product2_4 = new Product("Mott Apple Juice", 150, ProductType.NonAlcoholic, Brand.Mott, Model.Apple);
const product2_5 = new Product("Gatorade Purple Sports Drink", 180, ProductType.NonAlcoholic, Brand.Gatorade, Model.Purple);

cart2.addProduct(product2_1);
cart2.addProduct(product2_2);
cart2.addProduct(product2_3);
cart2.addProduct(product2_4);
cart2.addProduct(product2_5);

cart2.showInvoice(customer2.name); // Mostrar factura profesional

const invoice2 = billingManager.createInvoice(customer2);
console.log(`✅ Invoice #${invoice2.id} created for ${invoice2.customerName}`);

// ===== FACTURA 3: Cliente con productos premium =====
console.log('\n=== CREATING INVOICE #3 ===');
const cart3 = new Cart();
const customer3: Customer = { 
    name: "Carlos Rodríguez", 
    email: "carlos.rodriguez@email.com", 
    cart: cart3 
};

const product3_1 = new Product("Patron Platinum Tequila", 6500, ProductType.Alcoholic, Brand.Patron, Model.Platinum);
const product3_2 = new Product("Brugal Legend Rum", 1200, ProductType.Alcoholic, Brand.Brugal, Model.Legend);
const product3_3 = new Product("Presidente Light Beer", 200, ProductType.Alcoholic, Brand.Presidente, Model.Light_Normal);
const product3_4 = new Product("Mott Apple Juice", 150, ProductType.NonAlcoholic, Brand.Mott, Model.Apple);
const product3_5 = new Product("Gatorade Purple Sports Drink", 180, ProductType.NonAlcoholic, Brand.Gatorade, Model.Purple);
const product3_6 = new Product("Patron Silver Tequila", 5500, ProductType.Alcoholic, Brand.Patron, Model.Silver);
const product3_7 = new Product("Brugal XV Rum", 2500, ProductType.Alcoholic, Brand.Brugal, Model.XV);

cart3.addProduct(product3_1);
cart3.addProduct(product3_2);
cart3.addProduct(product3_3);
cart3.addProduct(product3_4);
cart3.addProduct(product3_5);
cart3.addProduct(product3_6);
cart3.addProduct(product3_7);

cart3.applyProductDiscount();
cart3.showInvoice(customer3.name); // Mostrar factura profesional

const invoice3 = billingManager.createInvoice(customer3);
console.log(`✅ Invoice #${invoice3.id} created for ${invoice3.customerName}`);

// ===== MOSTRAR ESTADÍSTICAS COMPLETAS =====
console.log('\n' + '='.repeat(60));

// Show all invoices
billingManager.showInvoicesList();

// ===== COMPARACIÓN DE INVOICES =====
console.log('\n=== 📊 INVOICE COMPARISON ANALYSIS ===');
console.log('Invoice #1 (Juan Pérez):');
console.log(`   📦 Products: 4 items (Patron Silver x2, Brugal XV, 7up Soda)`);
console.log(`   💰 Total: $${invoice1.amount.toFixed(2)}`);
console.log(`   🏷️ Categories: 2 Alcoholic, 1 Non-Alcoholic`);

console.log('\nInvoice #2 (María García):');
console.log(`   📦 Products: 5 items (Patron Platinum, Brugal Legend, Presidente Light, Mott Apple, Gatorade Purple)`);
console.log(`   💰 Total: $${invoice2.amount.toFixed(2)}`);
console.log(`   🏷️ Categories: 2 Alcoholic, 2 Non-Alcoholic`);

console.log('\nInvoice #3 (Carlos Rodríguez):');
console.log(`   📦 Products: 7 items (Patron Platinum, Brugal Legend, Presidente Light, Mott Apple, Gatorade Purple, Patron Silver, Brugal XV)`);
console.log(`   💰 Total: $${invoice3.amount.toFixed(2)}`);
console.log(`   🏷️ Categories: 3 Alcoholic, 2 Non-Alcoholic`);

console.log('\n📈 VARIETY SUMMARY:');
console.log(`   🎯 Invoice #1: 4 products - $${invoice1.amount.toFixed(2)}`);
console.log(`   🎯 Invoice #2: 5 products - $${invoice2.amount.toFixed(2)}`);
console.log(`   🎯 Invoice #3: 7 products - $${invoice3.amount.toFixed(2)}`);
console.log(`   🔄 Total Variety: ${new Set([...cart1.getProducts().map(p => `${p.brand}-${p.model}`), 
                                               ...cart2.getProducts().map(p => `${p.brand}-${p.model}`), 
                                               ...cart3.getProducts().map(p => `${p.brand}-${p.model}`)]).size} unique product combinations`);

// Show billing goal status
billingManager.showBillingSummary();

// Show sales statistics from the last cart (most complete example)
console.log('\n=== 📊 DETAILED SALES STATISTICS (Last Cart) ===');
cart3.showSalesStatistics();

// ===== MOSTRAR ESTADÍSTICAS DE INVENTARIO =====
console.log('\n=== 📦 INVENTORY MANAGEMENT SYSTEM ===');
const inventory = Inventory.getInstance();

// Mostrar estado completo del inventario
inventory.showInventoryStatus();

// Mostrar alertas de stock bajo
inventory.showLowStockAlert();

// Mostrar estadísticas detalladas del inventario
const inventoryStats = inventory.getInventoryStatistics();
console.log('\n=== 🎯 INVENTORY PERFORMANCE METRICS ===');
console.log(`📦 Total Products in System: ${inventoryStats.totalProducts}`);
console.log(`🟢 Products In Stock: ${inventoryStats.inStock}`);
console.log(`🔴 Products Out of Stock: ${inventoryStats.outOfStock}`);
console.log(`🟡 Products Low Stock: ${inventoryStats.lowStock}`);
console.log(`💰 Total Inventory Value: $${inventoryStats.totalStockValue.toFixed(2)}`);
console.log(`💵 Total Sales Revenue: $${inventoryStats.totalSoldValue.toFixed(2)}`);

// Mostrar top 5 productos más vendidos
if (inventoryStats.topSellingProducts.length > 0) {
    console.log('\n🏆 TOP 5 BEST SELLING PRODUCTS:');
    inventoryStats.topSellingProducts.forEach((product: any, index: number) => {
        console.log(`${index + 1}. ${product.brand} ${product.model}`);
        console.log(`   📦 Units Sold: ${product.sold}`);
        console.log(`   💰 Revenue: $${product.revenue.toFixed(2)}`);
    });
}

console.log('\n' + '='.repeat(60));
console.log('🎉 PROJECT COMPLETED SUCCESSFULLY!');
console.log('='.repeat(60));