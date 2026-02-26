import { useState, useCallback } from "react";
import { getExpenses, getTodayDate } from "@/lib/expenses";
import AddExpenseForm from "@/components/AddExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import SearchBar from "@/components/SearchBar";
import DateNavigator from "@/components/DateNavigator";
import { Wallet } from "lucide-react";

const Index = () => {
  const [selectedDate, setSelectedDate] = useState(getTodayDate());
  const [search, setSearch] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  const allExpenses = getExpenses();
  
  // Filter by date
  let filtered = allExpenses.filter((e) => e.date === selectedDate);

  // Filter by search
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    filtered = filtered.filter((e) => e.item.toLowerCase().includes(q));
  }

  // For "all search" across all dates
  const isSearching = search.trim().length > 0;
  let searchAllResults = isSearching
    ? allExpenses.filter((e) => e.item.toLowerCase().includes(search.trim().toLowerCase()))
    : [];

  return (
    <div className="min-h-screen bg-background" key={refreshKey}>
      {/* Header */}
      <header className="gradient-header py-6 px-4">
        <div className="container max-w-lg mx-auto">
          <div className="flex items-center gap-3 text-primary-foreground">
            <Wallet className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold leading-tight">گھریلو بجٹ</h1>
              <p className="text-sm opacity-90">روزانہ اخراجات کا حساب</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-lg mx-auto py-6 px-4 space-y-6">
        {/* Date Navigator */}
        <DateNavigator date={selectedDate} onDateChange={setSelectedDate} />

        {/* Add Expense Form */}
        <div className="bg-card rounded-xl p-5 shadow-card">
          <h2 className="text-xl font-bold mb-4">نیا اندراج</h2>
          <AddExpenseForm onAdded={refresh} />
        </div>

        {/* Search */}
        <SearchBar value={search} onChange={setSearch} />

        {/* Expense List */}
        <div>
          <h2 className="text-xl font-bold mb-3">
            {isSearching
              ? `تلاش: "${search}" (تمام تاریخیں)`
              : `آج کے اخراجات`}
          </h2>
          <ExpenseList
            expenses={isSearching ? searchAllResults : filtered}
            onDelete={refresh}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-muted-foreground text-sm">
        <p>🇵🇰 امی کے لیے بنایا گیا ❤️</p>
      </footer>
    </div>
  );
};

export default Index;
