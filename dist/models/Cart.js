"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cart = void 0;
class Cart {
    constructor() {
        this.productList = [];
        this.originalPrices = new Map(); // Para guardar precios originales
    }
    addProduct(product) {
        // Guardar precio original antes de cualquier descuento
        this.originalPrices.set(this.productList.length, product.price);
        this.productList.push(product);
    }
    calculateTotal() {
        return this.productList.reduce((total, prod) => total + prod.price, 0);
    }
    calculateTotalWithoutDiscount() {
        return this.productList.reduce((total, prod) => {
            const originalPrice = this.originalPrices.get(this.productList.indexOf(prod)) || prod.price;
            return total + originalPrice;
        }, 0);
    }
    listProducts() {
        let decimals = 2;
        this.productList.forEach((prod, index) => {
            console.log(`${index + 1}. ${prod.name} - $${prod.price.toFixed(decimals)}`);
        });
    }
    // NUEVO MÉTODO: Mostrar factura profesional
    showInvoice(customerName) {
        console.log('\n' + '='.repeat(60));
        console.log('                    🧾 INVOICE');
        console.log('='.repeat(60));
        console.log(`Customer: ${customerName}`);
        console.log(`Date: ${new Date().toLocaleDateString()}`);
        console.log(`Time: ${new Date().toLocaleTimeString()}`);
        console.log('='.repeat(60));
        let totalWithoutDiscount = 0;
        let totalDiscount = 0;
        this.productList.forEach((prod, index) => {
            const originalPrice = this.originalPrices.get(index) || prod.price;
            const discount = originalPrice - prod.price;
            console.log(`${index + 1}. ${prod.name}`);
            console.log(`   Brand: ${prod.brand} - Model: ${prod.model}`);
            console.log(`   Original Price: $${originalPrice.toFixed(2)}`);
            if (discount > 0) {
                console.log(`   Discount: -$${discount.toFixed(2)} (15%)`);
                console.log(`   Final Price: $${prod.price.toFixed(2)}`);
                totalDiscount += discount;
            }
            else {
                console.log(`   Final Price: $${prod.price.toFixed(2)}`);
            }
            totalWithoutDiscount += originalPrice;
            console.log('');
        });
        console.log('='.repeat(60));
        console.log('SUMMARY:');
        console.log(`Subtotal (without discount): $${totalWithoutDiscount.toFixed(2)}`);
        console.log(`Total discount applied: -$${totalDiscount.toFixed(2)}`);
        console.log(`TOTAL TO PAY: $${this.calculateTotal().toFixed(2)}`);
        console.log('='.repeat(60));
    }
    emptyCart() {
        this.productList = [];
        this.originalPrices.clear();
    }
    removeProduct(index) {
        if (index >= 0 && index < this.productList.length) {
            this.productList.splice(index, 1);
            this.originalPrices.delete(index);
        }
    }
    applyProductDiscount() {
        const productCount = {};
        if (this.productList.length == 0) {
            return; // Sin mensajes de debug
        }
        // Count products by brand and model
        this.productList.forEach(prod => {
            const key = `${prod.brand}-${prod.model}`;
            productCount[key] = (productCount[key] || 0) + 1;
        });
        // Apply 15% discount if there are 2 or more identical products
        this.productList.forEach(prod => {
            const key = `${prod.brand}-${prod.model}`;
            if (productCount[key] != undefined && productCount[key] >= 2) {
                let amountToSubtract = prod.price * 0.15;
                prod.price -= amountToSubtract;
            }
        });
    }
    getSalesStatistics() {
        const stats = {};
        this.productList.forEach(prod => {
            const key = `${prod.brand}-${prod.model}`;
            if (!stats[key]) {
                stats[key] = {
                    brand: prod.brand,
                    model: prod.model,
                    quantity: 0,
                    totalSold: 0
                };
            }
            stats[key].quantity++;
            stats[key].totalSold += prod.price;
        });
        return stats;
    }
    showSalesStatistics() {
        const stats = this.getSalesStatistics();
        console.log('\n=== 📊 SALES STATISTICS ===');
        console.log('Products grouped by brand and model:');
        Object.values(stats).forEach(stat => {
            console.log(`\n🏷️ ${stat.brand} - ${stat.model}`);
            console.log(`   📦 Quantity sold: ${stat.quantity} units`);
            console.log(`   Total sold: RD$ ${stat.totalSold.toFixed(2)}`);
        });
        const totalItems = this.productList.length;
        const totalValue = this.calculateTotal();
        console.log(`\n📈 SUMMARY:`);
        console.log(`   📦 Total items sold: ${totalItems}`);
        console.log(`   💰 Total value: RD$ ${totalValue.toFixed(2)}`);
    }
    getProducts() {
        return [...this.productList];
    }
}
exports.Cart = Cart;
//# sourceMappingURL=Cart.js.map