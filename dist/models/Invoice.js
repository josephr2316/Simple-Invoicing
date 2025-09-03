"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Invoice = void 0;
class Invoice {
    constructor(customerName, amount) {
        this.id = ++Invoice.invoiceCounter;
        this.customerName = customerName;
        this.amount = amount;
        this.date = new Date();
    }
}
exports.Invoice = Invoice;
Invoice.invoiceCounter = 0;
//# sourceMappingURL=Invoice.js.map