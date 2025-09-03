"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const enums_1 = require("./types/enums");
const Product_1 = require("./models/Product");
const Cart_1 = require("./models/Cart");
const BillingManager_1 = require("./models/BillingManager");
// Create billing manager
const billingManager = new BillingManager_1.BillingManager();
console.log('🍷 SIMPLE INVOICING SYSTEM - ALTERN A ACADEMY');
console.log('='.repeat(60));
// ===== FACTURA 1: Cliente con descuento por múltiples artículos =====
console.log('\n=== CREATING INVOICE #1 ===');
const cart1 = new Cart_1.Cart();
const customer1 = {
    name: "Juan Pérez",
    email: "juan.perez@email.com",
    cart: cart1
};
// Add products to cart 1 (with duplicates for discount)
const product1_1 = new Product_1.Product("Patron Silver Tequila", 5500, enums_1.ProductType.Alcoholic, enums_1.Brand.Patron, enums_1.Model.Silver);
const product1_2 = new Product_1.Product("Patron Silver Tequila", 5500, enums_1.ProductType.Alcoholic, enums_1.Brand.Patron, enums_1.Model.Silver);
const product1_3 = new Product_1.Product("Brugal XV Rum", 2500, enums_1.ProductType.Alcoholic, enums_1.Brand.Brugal, enums_1.Model.XV);
const product1_4 = new Product_1.Product("7up Soda", 100, enums_1.ProductType.NonAlcoholic, enums_1.Brand.SevenUp, enums_1.Model.SevenUp);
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
const cart2 = new Cart_1.Cart();
const customer2 = {
    name: "María García",
    email: "maria.garcia@email.com",
    cart: cart2
};
const product2_1 = new Product_1.Product("Patron Platinum Tequila", 6500, enums_1.ProductType.Alcoholic, enums_1.Brand.Patron, enums_1.Model.Platinum);
const product2_2 = new Product_1.Product("Brugal Legend Rum", 1200, enums_1.ProductType.Alcoholic, enums_1.Brand.Brugal, enums_1.Model.Legend);
const product2_3 = new Product_1.Product("Presidente Light Beer", 200, enums_1.ProductType.Alcoholic, enums_1.Brand.Presidente, enums_1.Model.Light_Normal);
const product2_4 = new Product_1.Product("Mott Apple Juice", 150, enums_1.ProductType.NonAlcoholic, enums_1.Brand.Mott, enums_1.Model.Apple);
const product2_5 = new Product_1.Product("Gatorade Purple Sports Drink", 180, enums_1.ProductType.NonAlcoholic, enums_1.Brand.Gatorade, enums_1.Model.Purple);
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
const cart3 = new Cart_1.Cart();
const customer3 = {
    name: "Carlos Rodríguez",
    email: "carlos.rodriguez@email.com",
    cart: cart3
};
const product3_1 = new Product_1.Product("Patron Platinum Tequila", 6500, enums_1.ProductType.Alcoholic, enums_1.Brand.Patron, enums_1.Model.Platinum);
const product3_2 = new Product_1.Product("Patron Platinum Tequila", 6500, enums_1.ProductType.Alcoholic, enums_1.Brand.Patron, enums_1.Model.Platinum);
const product3_3 = new Product_1.Product("Brugal XV Rum", 2500, enums_1.ProductType.Alcoholic, enums_1.Brand.Brugal, enums_1.Model.XV);
const product3_4 = new Product_1.Product("Brugal XV Rum", 2500, enums_1.ProductType.Alcoholic, enums_1.Brand.Brugal, enums_1.Model.XV);
cart3.addProduct(product3_1);
cart3.addProduct(product3_2);
cart3.addProduct(product3_3);
cart3.addProduct(product3_4);
cart3.applyProductDiscount();
cart3.showInvoice(customer3.name); // Mostrar factura profesional
const invoice3 = billingManager.createInvoice(customer3);
console.log(`✅ Invoice #${invoice3.id} created for ${invoice3.customerName}`);
// ===== MOSTRAR ESTADÍSTICAS COMPLETAS =====
console.log('\n' + '='.repeat(60));
// Show all invoices
billingManager.showInvoicesList();
// Show billing goal status
billingManager.showBillingSummary();
// Show sales statistics from the last cart (most complete example)
console.log('\n=== 📊 DETAILED SALES STATISTICS (Last Cart) ===');
cart3.showSalesStatistics();
console.log('\n' + '='.repeat(60));
console.log('🎉 PROJECT COMPLETED SUCCESSFULLY!');
console.log('='.repeat(60));
//# sourceMappingURL=index.js.map