export interface Expense {
  id: string;
  item: string;
  quantity: number;
  price: number;
  date: string; // YYYY-MM-DD
  createdAt: number;
}

export const getExpenses = (): Expense[] => {
  const data = localStorage.getItem("budget-expenses");
  return data ? JSON.parse(data) : [];
};

export const saveExpenses = (expenses: Expense[]) => {
  localStorage.setItem("budget-expenses", JSON.stringify(expenses));
};

export const addExpense = (expense: Omit<Expense, "id" | "createdAt">): Expense => {
  const expenses = getExpenses();
  const newExpense: Expense = {
    ...expense,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  expenses.unshift(newExpense);
  saveExpenses(expenses);
  return newExpense;
};

export const deleteExpense = (id: string) => {
  const expenses = getExpenses().filter((e) => e.id !== id);
  saveExpenses(expenses);
};

export const getTodayDate = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export const formatDateUrdu = (dateStr: string): string => {
  const d = new Date(dateStr);
  const months = ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
};

export const formatPrice = (price: number): string => {
  return `Rs ${price.toLocaleString("ur-PK")}`;
};
