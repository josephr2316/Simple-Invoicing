import { Customer } from '../types/interfaces';
import { Invoice } from '../models/Invoice';

export function invoiceCustomer(customer: Customer): Invoice {
    const total = customer.cart.calculateTotal();
    const invoice = new Invoice(customer.name, total);
    customer.cart.emptyCart();
    return invoice;
}
