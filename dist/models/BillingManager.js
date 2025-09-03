"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillingManager = void 0;
const Invoice_1 = require("./Invoice");
class BillingManager {
    constructor() {
        this.invoices = [];
    }
    createInvoice(customer) {
        const total = customer.cart.calculateTotal();
        const invoice = new Invoice_1.Invoice(customer.name, total);
        this.invoices.push(invoice);
        return invoice;
    }
    getTotalBilling() {
        return this.invoices.reduce((total, invoice) => total + invoice.amount, 0);
    }
    showInvoicesList() {
        console.log('\n=== 📋 INVOICES LIST ===');
        this.invoices.forEach(invoice => {
            console.log(`Invoice #${invoice.id}: ${invoice.customerName} - RD$ ${invoice.amount.toFixed(2)} - ${invoice.date.toLocaleDateString()}`);
        });
    }
    showBillingSummary() {
        const total = this.getTotalBilling();
        const goal = BillingManager.BILLING_GOAL;
        const percentage = (total / goal) * 100;
        console.log('\n=== 🎯 BILLING GOAL STATUS ===');
        console.log(`Goal: RD$ ${goal.toFixed(2)}`);
        console.log(`Current Total: RD$ ${total.toFixed(2)}`);
        console.log(`Progress: ${percentage.toFixed(2)}%`);
        if (total >= goal) {
            console.log(' GOAL ACHIEVED!');
        }
        else {
            console.log(` Still need: RD$ ${(goal - total).toFixed(2)}`);
        }
    }
    // NUEVO MÉTODO: Estadísticas completas de todas las facturas
    showCompleteSalesStatistics() {
        console.log('\n=== 📊 COMPLETE SALES STATISTICS (All Invoices) ===');
        let totalItemsSold = 0;
        let totalValueSold = 0;
        this.invoices.forEach((invoice, index) => {
            console.log(`\n📋 INVOICE #${invoice.id} - ${invoice.customerName}:`);
            console.log(`   💰 Amount: RD$ ${invoice.amount.toFixed(2)}`);
            console.log(`   📅 Date: ${invoice.date.toLocaleDateString()}`);
            // Aquí podrías agregar más detalles si tienes acceso a los productos de cada factura
        });
        totalValueSold = this.getTotalBilling();
        console.log('\n📈 COMPLETE SUMMARY:');
        console.log(`   📋 Total invoices: ${this.invoices.length}`);
        console.log(`   💰 Total value sold: RD$ ${totalValueSold.toFixed(2)}`);
        console.log(`   🎯 Goal progress: ${((totalValueSold / BillingManager.BILLING_GOAL) * 100).toFixed(2)}%`);
    }
    getInvoices() {
        return [...this.invoices];
    }
}
exports.BillingManager = BillingManager;
BillingManager.BILLING_GOAL = 50000; // Meta de facturación en RD$
//# sourceMappingURL=BillingManager.js.map