"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.invoiceCustomer = invoiceCustomer;
const Invoice_1 = require("../models/Invoice");
function invoiceCustomer(customer) {
    const total = customer.cart.calculateTotal();
    const invoice = new Invoice_1.Invoice(customer.name, total);
    customer.cart.emptyCart();
    return invoice;
}
//# sourceMappingURL=facturacion.js.map