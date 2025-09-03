export class Invoice {
    private static invoiceCounter: number = 0;
    public readonly id: number;
    public customerName: string;
    public amount: number;
    public date: Date;

    constructor(customerName: string, amount: number) {
        this.id = ++Invoice.invoiceCounter;
        this.customerName = customerName;
        this.amount = amount;
        this.date = new Date();
    }
}
