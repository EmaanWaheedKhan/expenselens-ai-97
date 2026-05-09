// Shared mock receipt + categories used across the demo screens.
export type ReceiptLine = { name: string; price: number };

export type ParsedReceipt = {
  brand: string;
  date: string;
  amount: number;
  currency: string;
  category: string;
  rawText: string;
  lines: ReceiptLine[];
};

export const mockReceipt: ParsedReceipt = {
  brand: "Whole Foods Market",
  date: "2026-05-08",
  amount: 47.82,
  currency: "USD",
  category: "Groceries",
  lines: [
    { name: "Organic Avocado x2", price: 5.98 },
    { name: "Sourdough Loaf", price: 6.5 },
    { name: "Cold Brew Coffee", price: 4.99 },
    { name: "Free-range Eggs", price: 7.49 },
    { name: "Greek Yogurt", price: 5.29 },
    { name: "Salmon Fillet", price: 14.2 },
    { name: "Tax", price: 3.37 },
  ],
  rawText: `WHOLE FOODS MARKET
123 Market Street, San Francisco
2026-05-08  14:32

Organic Avocado x2     5.98
Sourdough Loaf         6.50
Cold Brew Coffee       4.99
Free-range Eggs        7.49
Greek Yogurt           5.29
Salmon Fillet         14.20
---------------------------
Subtotal              44.45
Tax                    3.37
TOTAL                 47.82

VISA ****4242  APPROVED
Thank you for shopping!`,
};

export type Category = {
  name: string;
  icon: string;
  total: number;
  count: number;
  color: string;
};

export const categories: Category[] = [
  { name: "Groceries", icon: "🛒", total: 312.54, count: 8, color: "oklch(0.7 0.15 200)" },
  { name: "Dining", icon: "🍽️", total: 184.2, count: 5, color: "oklch(0.7 0.18 30)" },
  { name: "Transport", icon: "🚗", total: 96.4, count: 4, color: "oklch(0.7 0.16 145)" },
  { name: "Shopping", icon: "🛍️", total: 248.0, count: 3, color: "oklch(0.65 0.2 320)" },
  { name: "Utilities", icon: "💡", total: 142.75, count: 2, color: "oklch(0.75 0.15 80)" },
  { name: "Entertainment", icon: "🎬", total: 58.99, count: 2, color: "oklch(0.65 0.2 280)" },
];

export type Expense = {
  id: string;
  brand: string;
  date: string;
  amount: number;
  category: string;
};

export const recentExpenses: Expense[] = [
  { id: "1", brand: "Whole Foods Market", date: "2026-05-08", amount: 47.82, category: "Groceries" },
  { id: "2", brand: "Blue Bottle Coffee", date: "2026-05-07", amount: 12.5, category: "Dining" },
  { id: "3", brand: "Uber", date: "2026-05-07", amount: 22.4, category: "Transport" },
  { id: "4", brand: "Trader Joe's", date: "2026-05-06", amount: 64.18, category: "Groceries" },
  { id: "5", brand: "Amazon", date: "2026-05-05", amount: 89.0, category: "Shopping" },
  { id: "6", brand: "Sweetgreen", date: "2026-05-05", amount: 18.75, category: "Dining" },
  { id: "7", brand: "PG&E", date: "2026-05-04", amount: 92.3, category: "Utilities" },
  { id: "8", brand: "Netflix", date: "2026-05-03", amount: 15.99, category: "Entertainment" },
];
