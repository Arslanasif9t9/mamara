import { useState, useCallback } from "react";
import { getExpenses, getTodayDate } from "@/lib/expenses";
import AddExpenseForm from "@/components/AddExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import SearchBar from "@/components/SearchBar";
import DateNavigator from "@/components/DateNavigator";
import BottomNav from "@/components/BottomNav";
import { Wallet } from "lucide-react";

const Index = () => {
  const [selectedDate, setSelectedDate] = useState(getTodayDate());
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState<string | null>(null);
  const [toDate, setToDate] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const allExpenses = getExpenses(); // re-reads on refreshKey change
  // Filter by date
  let filtered = allExpenses.filter((e) => e.date === selectedDate);

  // Search + date filter logic
  const isSearching = search.trim().length > 0 || fromDate || toDate;
  let searchResults = allExpenses;

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    searchResults = searchResults.filter((e) => e.item.toLowerCase().includes(q));
  }
  if (fromDate) {
    searchResults = searchResults.filter((e) => e.date >= fromDate);
  }
  if (toDate) {
    searchResults = searchResults.filter((e) => e.date <= toDate);
  }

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
        {/* Date Navigator */}
        <DateNavigator date={selectedDate} onDateChange={setSelectedDate} />

        {/* Add Expense Form */}
        <div className="bg-card rounded-xl p-5 shadow-card">
          <h2 className="text-xl font-bold mb-4">نیا اندراج</h2>
          <AddExpenseForm onAdded={refresh} selectedDate={selectedDate} />
        </div>

        {/* Search */}
        <SearchBar
          value={search}
          onChange={setSearch}
          fromDate={fromDate}
          toDate={toDate}
          onFromDateChange={setFromDate}
          onToDateChange={setToDate}
        />

        {/* Expense List */}
        <div>
          <h2 className="text-xl font-bold mb-3">
            {isSearching
              ? `🔍 تلاش کے نتائج`
              : `آج کے اخراجات`}
          </h2>
          <ExpenseList
            expenses={isSearching ? searchResults : filtered}
            onDelete={refresh}
          />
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
