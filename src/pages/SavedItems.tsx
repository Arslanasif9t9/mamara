import { useState, useMemo, useEffect, useCallback } from "react";
import { fetchExpenses, formatPrice, formatDateUrdu, Expense } from "@/lib/expenses";
import BottomNav from "@/components/BottomNav";
import { BookOpen, Calendar, TrendingDown, TrendingUp, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SavedItems = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await fetchExpenses();
      setExpenses(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const grouped = useMemo(() => {
    const map: Record<string, Expense[]> = {};
    expenses.forEach((e) => {
      if (!map[e.date]) map[e.date] = [];
      map[e.date].push(e);
    });
    return Object.entries(map).sort(([a], [b]) => b.localeCompare(a));
  }, [expenses]);

  const itemCounts = useMemo(() => {
    const map: Record<string, { count: number; total: number }> = {};
    expenses.forEach((e) => {
      if (!map[e.item]) map[e.item] = { count: 0, total: 0 };
      map[e.item].count++;
      map[e.item].total += e.price;
    });
    return Object.entries(map).map(([name, data]) => ({ name, ...data })).sort((a, b) => b.count - a.count);
  }, [expenses]);

  const expensiveDays = useMemo(() => {
    return grouped
      .map(([date, items]) => ({ date, total: items.reduce((s, e) => s + e.price, 0), count: items.length }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 10);
  }, [grouped]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="gradient-header py-6 px-4">
        <div className="container max-w-lg mx-auto">
          <div className="flex items-center gap-3 text-primary-foreground">
            <BookOpen className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold leading-tight">تاریخچہ</h1>
              <p className="text-sm opacity-90">تمام اخراجات کا ریکارڈ</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-lg mx-auto py-6 px-4 space-y-5">
        <Tabs defaultValue="history" className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="history">📋 تاریخچہ</TabsTrigger>
            <TabsTrigger value="popular">⭐ مقبول</TabsTrigger>
            <TabsTrigger value="expensive">💰 مہنگے دن</TabsTrigger>
          </TabsList>

          <TabsContent value="history" className="space-y-4">
            {grouped.length === 0 ? (
              <p className="text-center text-muted-foreground py-12">کوئی ریکارڈ نہیں</p>
            ) : (
              grouped.map(([date, items]) => {
                const dayTotal = items.reduce((s, e) => s + e.price, 0);
                return (
                  <div key={date} className="bg-card rounded-xl p-4 shadow-card space-y-2">
                    <div className="flex justify-between items-center border-b border-border pb-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="font-bold">{formatDateUrdu(date)}</span>
                      </div>
                      <span className="font-bold text-primary">{formatPrice(dayTotal)}</span>
                    </div>
                    {items.map((e) => (
                      <div key={e.id} className="flex justify-between text-sm">
                        <span>{e.item} × {e.quantity}</span>
                        <span className="font-bold">{formatPrice(e.price)}</span>
                      </div>
                    ))}
                  </div>
                );
              })
            )}
          </TabsContent>

          <TabsContent value="popular" className="space-y-3">
            {itemCounts.length === 0 ? (
              <p className="text-center text-muted-foreground py-12">کوئی ریکارڈ نہیں</p>
            ) : (
              itemCounts.slice(0, 15).map((item, i) => (
                <div key={item.name} className="bg-card rounded-xl p-4 shadow-card flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-primary opacity-40">{i + 1}</span>
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.count} بار خریدا</p>
                    </div>
                  </div>
                  <span className="font-bold text-primary">{formatPrice(item.total)}</span>
                </div>
              ))
            )}
          </TabsContent>

          <TabsContent value="expensive" className="space-y-3">
            {expensiveDays.length === 0 ? (
              <p className="text-center text-muted-foreground py-12">کوئی ریکارڈ نہیں</p>
            ) : (
              expensiveDays.map((day, i) => (
                <div key={day.date} className="bg-card rounded-xl p-4 shadow-card flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    {i < 3 ? <TrendingUp className="w-5 h-5 text-destructive" /> : <TrendingDown className="w-5 h-5 text-primary" />}
                    <div>
                      <p className="font-bold">{formatDateUrdu(day.date)}</p>
                      <p className="text-sm text-muted-foreground">{day.count} اشیاء</p>
                    </div>
                  </div>
                  <span className="font-bold text-destructive">{formatPrice(day.total)}</span>
                </div>
              ))
            )}
          </TabsContent>
        </Tabs>
      </main>

      <footer className="text-center py-6 text-muted-foreground text-sm pb-24">
        <p>🇵🇰 آپ کے بیٹے <span className="font-bold text-primary">ارسلان آصف</span> کا تحفہ ❤️</p>
      </footer>
      <BottomNav />
    </div>
  );
};

export default SavedItems;
