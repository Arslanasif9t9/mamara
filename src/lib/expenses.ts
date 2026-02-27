import { supabase } from "@/integrations/supabase/client";

export interface Expense {
  id: string;
  item: string;
  quantity: number;
  price: number;
  date: string; // YYYY-MM-DD
  created_at: string;
}

// Fetch all expenses
export const fetchExpenses = async (): Promise<Expense[]> => {
  const { data, error } = await supabase
    .from("expenses")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []).map((e) => ({
    ...e,
    quantity: Number(e.quantity),
    price: Number(e.price),
    date: e.date,
  }));
};

// Add expense
export const addExpenseToDb = async (expense: { item: string; quantity: number; price: number; date: string }): Promise<Expense> => {
  const { data, error } = await supabase
    .from("expenses")
    .insert([expense])
    .select()
    .single();
  if (error) throw error;
  return { ...data, quantity: Number(data.quantity), price: Number(data.price) };
};

// Delete expense
export const deleteExpenseFromDb = async (id: string) => {
  const { error } = await supabase.from("expenses").delete().eq("id", id);
  if (error) throw error;
};

// Fetch month expenses
export const fetchMonthExpenses = async (year: number, month: number): Promise<Expense[]> => {
  const startDate = `${year}-${String(month + 1).padStart(2, "0")}-01`;
  const endDay = new Date(year, month + 1, 0).getDate();
  const endDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(endDay).padStart(2, "0")}`;
  
  const { data, error } = await supabase
    .from("expenses")
    .select("*")
    .gte("date", startDate)
    .lte("date", endDate)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []).map((e) => ({
    ...e,
    quantity: Number(e.quantity),
    price: Number(e.price),
  }));
};

// Budget settings
export const fetchMonthlyBudget = async (): Promise<number> => {
  const { data } = await supabase
    .from("settings")
    .select("value")
    .eq("key", "monthly-budget")
    .single();
  return data ? Number(data.value) : 30000;
};

export const saveMonthlyBudget = async (amount: number) => {
  await supabase
    .from("settings")
    .upsert({ key: "monthly-budget", value: String(amount) }, { onConflict: "key" });
};

// Utility functions (no changes needed)
export const getTodayDate = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export const formatDateUrdu = (dateStr: string): string => {
  const [y, m, d] = dateStr.split("-").map(Number);
  const months = ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"];
  return `${d} ${months[m - 1]} ${y}`;
};

export const formatPrice = (price: number): string => {
  return `Rs ${price.toLocaleString("ur-PK")}`;
};

export const getUrduMonth = (month: number): string => {
  const months = ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"];
  return months[month];
};

export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
};
