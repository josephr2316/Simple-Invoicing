import { Brand, Model, CurrencyType } from '../types/enums';
import { InventoryItem } from '../types/interfaces';

export const Inventory: InventoryItem[] = [
    [Brand.Patron, Model.Silver, { price: 5500, currency: CurrencyType.RD }, 10],
    [Brand.Patron, Model.Platinum, { price: 6500, currency: CurrencyType.RD }, 5],
    [Brand.Brugal, Model.Legend, { price: 1200, currency: CurrencyType.RD }, 20],
    [Brand.Presidente, Model.Light_Normal, { price: 200, currency: CurrencyType.RD }, 50],
    [Brand.Brugal, Model.XV, { price: 2500, currency: CurrencyType.RD }, 15],
    [Brand.SevenUp, Model.SevenUp, { price: 100, currency: CurrencyType.RD }, 30],
    [Brand.Mott, Model.Apple, { price: 150, currency: CurrencyType.RD }, 1],
    [Brand.Gatorade, Model.Purple, { price: 180, currency: CurrencyType.RD }, 1]
];
