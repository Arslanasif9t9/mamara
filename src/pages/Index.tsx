import { useState, useCallback, useMemo, useEffect } from "react";
import { fetchExpenses, getTodayDate, formatDateUrdu, Expense } from "@/lib/expenses";
import AddExpenseForm from "@/components/AddExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import SearchBar from "@/components/SearchBar";
import DateNavigator from "@/components/DateNavigator";
import BottomNav from "@/components/BottomNav";
import { Wallet, Loader2 } from "lucide-react";

const Index = () => {
  const [selectedDate, setSelectedDate] = useState(getTodayDate());
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState<string | null>(null);
  const [toDate, setToDate] = useState<string | null>(null);
  const [allExpenses, setAllExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const loadExpenses = useCallback(async () => {
    try {
      const data = await fetchExpenses();
      setAllExpenses(data);
    } catch (err) {
      console.error("Failed to load expenses", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  const refresh = useCallback(() => {
    loadExpenses();
  }, [loadExpenses]);

  // Filter by date
  const filtered = useMemo(() => allExpenses.filter((e) => e.date === selectedDate), [allExpenses, selectedDate]);

  // Search + date filter logic
  const isSearching = search.trim().length > 0 || fromDate || toDate;
  const searchResults = useMemo(() => {
    let results = allExpenses;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      results = results.filter((e) => e.item.toLowerCase().includes(q));
    }
    if (fromDate) results = results.filter((e) => e.date >= fromDate);
    if (toDate) results = results.filter((e) => e.date <= toDate);
    return results;
  }, [allExpenses, search, fromDate, toDate]);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="gradient-header py-6 px-4">
        <div className="container max-w-lg mx-auto">
          <div className="flex items-center gap-3 text-primary-foreground">
            <Wallet className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold leading-tight">رخسانہ پروین کا بجٹ</h1>
              <p className="text-sm opacity-90">روزانہ اخراجات کا حساب</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-lg mx-auto py-6 px-4 space-y-6">
        {/* Search */}
        <SearchBar
          value={search}
          onChange={setSearch}
          fromDate={fromDate}
          toDate={toDate}
          onFromDateChange={setFromDate}
          onToDateChange={setToDate}
        />

        {/* Date Navigator */}
        <DateNavigator date={selectedDate} onDateChange={setSelectedDate} />

        {/* Add Expense Form */}
        <div className="bg-card rounded-xl p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">نیا اندراج</h2>
            <span className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full">
              📅 {formatDateUrdu(selectedDate)}
            </span>
          </div>
          <AddExpenseForm onAdded={refresh} selectedDate={selectedDate} />
        </div>

        {/* Expense List */}
        <div>
          <h2 className="text-xl font-bold mb-3">
            {isSearching
              ? `🔍 تلاش کے نتائج (${searchResults.length})`
              : `📋 ${formatDateUrdu(selectedDate)} کے اخراجات`}
          </h2>
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <ExpenseList
              expenses={isSearching ? searchResults : filtered}
              onDelete={refresh}
              showDate={!!isSearching}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-muted-foreground text-sm pb-24">
        <p>🇵🇰 آپ کے بیٹے <span className="font-bold text-primary">ارسلان آصف</span> کا تحفہ ❤️</p>
      </footer>

      <BottomNav />
    </div>
  );
};

export default Index;
