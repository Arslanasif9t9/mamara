import { useState, useMemo } from "react";
import { ChevronRight, ChevronLeft, TrendingUp, TrendingDown, ShoppingBag, Star, Target } from "lucide-react";
import { getMonthExpenses, getMonthlyBudget, setMonthlyBudget, formatPrice, getUrduMonth, getDaysInMonth } from "@/lib/expenses";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BottomNav from "@/components/BottomNav";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, CartesianGrid } from "recharts";

const COLORS = [
  "hsl(152, 45%, 38%)",
  "hsl(25, 80%, 55%)",
  "hsl(38, 70%, 50%)",
  "hsl(200, 60%, 50%)",
  "hsl(340, 60%, 50%)",
  "hsl(270, 50%, 55%)",
  "hsl(80, 50%, 45%)",
  "hsl(15, 70%, 50%)",
];

const Monthly = () => {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [budget, setBudget] = useState(getMonthlyBudget());
  const [editingBudget, setEditingBudget] = useState(false);
  const [tempBudget, setTempBudget] = useState(String(budget));

  const expenses = useMemo(() => getMonthExpenses(year, month), [year, month]);

  const totalSpent = expenses.reduce((sum, e) => sum + e.price, 0);
  const remaining = budget - totalSpent;
  const percentUsed = budget > 0 ? Math.min((totalSpent / budget) * 100, 100) : 0;
  const daysInMonth = getDaysInMonth(year, month);
  const currentDay = year === now.getFullYear() && month === now.getMonth() ? now.getDate() : daysInMonth;
  const dailyAvg = currentDay > 0 ? Math.round(totalSpent / currentDay) : 0;
  const daysLeft = daysInMonth - currentDay;
  const canSpendPerDay = daysLeft > 0 && remaining > 0 ? Math.round(remaining / daysLeft) : 0;

  // Daily chart data
  const dailyData = useMemo(() => {
    const map: Record<number, number> = {};
    expenses.forEach((e) => {
      const day = new Date(e.date).getDate();
      map[day] = (map[day] || 0) + e.price;
    });
    return Array.from({ length: daysInMonth }, (_, i) => ({
      day: i + 1,
      خرچہ: map[i + 1] || 0,
    }));
  }, [expenses, daysInMonth]);

  // Category (item) breakdown
  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    expenses.forEach((e) => {
      map[e.item] = (map[e.item] || 0) + e.price;
    });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [expenses]);

  // Top items
  const topItems = categoryData.slice(0, 5);

  // Trend data (cumulative)
  const trendData = useMemo(() => {
    let cumulative = 0;
    return dailyData.map((d) => {
      cumulative += d.خرچہ;
      return { day: d.day, کل: cumulative, بجٹ: Math.round((budget / daysInMonth) * d.day) };
    });
  }, [dailyData, budget, daysInMonth]);

  const changeMonth = (delta: number) => {
    let m = month + delta;
    let y = year;
    if (m > 11) { m = 0; y++; }
    if (m < 0) { m = 11; y--; }
    setMonth(m);
    setYear(y);
  };

  const saveBudget = () => {
    const val = Number(tempBudget);
    if (val > 0) {
      setBudget(val);
      setMonthlyBudget(val);
    }
    setEditingBudget(false);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="gradient-header py-6 px-4">
        <div className="container max-w-lg mx-auto">
          <div className="flex items-center gap-3 text-primary-foreground">
            <Target className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold leading-tight">ماہانہ رپورٹ</h1>
              <p className="text-sm opacity-90">رخسانہ پروین کے ماہانہ اخراجات</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-lg mx-auto py-6 px-4 space-y-5">
        {/* Month Navigator */}
        <div className="flex items-center justify-between bg-card rounded-lg p-3 shadow-card">
          <Button variant="ghost" size="icon" onClick={() => changeMonth(1)}>
            <ChevronRight className="w-5 h-5" />
          </Button>
          <p className="text-lg font-bold">{getUrduMonth(month)} {year}</p>
          <Button variant="ghost" size="icon" onClick={() => changeMonth(-1)}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
        </div>

        {/* Budget Overview Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card rounded-xl p-4 shadow-card">
            <p className="text-sm text-muted-foreground">کل خرچہ</p>
            <p className="text-xl font-bold text-destructive">{formatPrice(totalSpent)}</p>
          </div>
          <div className="bg-card rounded-xl p-4 shadow-card">
            <p className="text-sm text-muted-foreground">بقایا بجٹ</p>
            <p className={`text-xl font-bold ${remaining >= 0 ? "text-primary" : "text-destructive"}`}>
              {formatPrice(Math.abs(remaining))}
              {remaining < 0 && " ⚠️"}
            </p>
          </div>
          <div className="bg-card rounded-xl p-4 shadow-card">
            <p className="text-sm text-muted-foreground">روزانہ اوسط</p>
            <p className="text-xl font-bold">{formatPrice(dailyAvg)}</p>
          </div>
          <div className="bg-card rounded-xl p-4 shadow-card">
            <p className="text-sm text-muted-foreground">روزانہ خرچ سکتی ہیں</p>
            <p className="text-xl font-bold text-primary">{daysLeft > 0 ? formatPrice(canSpendPerDay) : "—"}</p>
          </div>
        </div>

        {/* Budget Bar */}
        <div className="bg-card rounded-xl p-4 shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              <span className="font-bold">ماہانہ بجٹ</span>
            </div>
            {editingBudget ? (
              <div className="flex gap-2 items-center">
                <Input
                  type="number"
                  value={tempBudget}
                  onChange={(e) => setTempBudget(e.target.value)}
                  className="w-28 h-8 text-sm"
                />
                <Button size="sm" onClick={saveBudget}>محفوظ</Button>
              </div>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => { setTempBudget(String(budget)); setEditingBudget(true); }}>
                {formatPrice(budget)} ✏️
              </Button>
            )}
          </div>
          <Progress value={percentUsed} className="h-3" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{Math.round(percentUsed)}% استعمال</span>
            <span>{daysLeft} دن باقی</span>
          </div>
        </div>

        {/* Tabs for Charts */}
        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="daily">📊 روزانہ</TabsTrigger>
            <TabsTrigger value="items">🛒 اشیاء</TabsTrigger>
            <TabsTrigger value="trend">📈 رجحان</TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="bg-card rounded-xl p-4 shadow-card">
            <h3 className="font-bold mb-3">روزانہ خرچہ</h3>
            {expenses.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">اس مہینے کوئی اندراج نہیں</p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={dailyData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: number) => formatPrice(v)} labelFormatter={(l) => `دن ${l}`} />
                  <Bar dataKey="خرچہ" fill="hsl(152, 45%, 38%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </TabsContent>

          <TabsContent value="items" className="bg-card rounded-xl p-4 shadow-card">
            <h3 className="font-bold mb-3">اشیاء کی تقسیم</h3>
            {categoryData.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">کوئی اندراج نہیں</p>
            ) : (
              <>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={categoryData.slice(0, 8)} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name }) => name}>
                      {categoryData.slice(0, 8).map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: number) => formatPrice(v)} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-3">
                  {topItems.map((item, i) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="text-sm font-bold">{formatPrice(item.value)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="trend" className="bg-card rounded-xl p-4 shadow-card">
            <h3 className="font-bold mb-3">خرچے کا رجحان بمقابلہ بجٹ</h3>
            {expenses.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">کوئی اندراج نہیں</p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={trendData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: number) => formatPrice(v)} labelFormatter={(l) => `دن ${l}`} />
                  <Line type="monotone" dataKey="کل" stroke="hsl(25, 80%, 55%)" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="بجٹ" stroke="hsl(152, 45%, 38%)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </TabsContent>
        </Tabs>

        {/* Fun Stats */}
        <div className="bg-card rounded-xl p-4 shadow-card space-y-3">
          <h3 className="font-bold flex items-center gap-2">
            <Star className="w-5 h-5 text-accent" />
            دلچسپ معلومات
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-primary" />
              <span>کل {expenses.length} اندراج اس مہینے</span>
            </div>
            {topItems[0] && (
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-accent" />
                <span>سب سے زیادہ خرچ: <strong>{topItems[0].name}</strong> ({formatPrice(topItems[0].value)})</span>
              </div>
            )}
            {remaining >= 0 ? (
              <div className="flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-primary" />
                <span>ماشاءاللہ! آپ بجٹ میں ہیں 💪</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-destructive" />
                <span>بجٹ سے {formatPrice(Math.abs(remaining))} زیادہ خرچ ہو گیا ⚠️</span>
              </div>
            )}
          </div>
        </div>

        {/* Motivational */}
        <div className="bg-secondary rounded-xl p-4 text-center space-y-2">
          <p className="text-2xl">🌟</p>
          <p className="font-bold">رخسانہ پروین جی، آپ بہت اچھا کر رہی ہیں!</p>
          <p className="text-sm text-muted-foreground">بچت کرنا سب سے بڑی عقلمندی ہے</p>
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

export default Monthly;
