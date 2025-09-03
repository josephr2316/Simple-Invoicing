import { Invoice } from './Invoice';
import { Customer } from '../types/interfaces';
export declare class BillingManager {
    private invoices;
    private static readonly BILLING_GOAL;
    createInvoice(customer: Customer): Invoice;
    getTotalBilling(): number;
    showInvoicesList(): void;
    showBillingSummary(): void;
    showCompleteSalesStatistics(): void;
    getInvoices(): Invoice[];
}
//# sourceMappingURL=BillingManager.d.ts.map