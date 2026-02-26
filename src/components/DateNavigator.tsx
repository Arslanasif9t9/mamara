import { ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDateUrdu } from "@/lib/expenses";

interface DateNavigatorProps {
  date: string;
  onDateChange: (date: string) => void;
}

const DateNavigator = ({ date, onDateChange }: DateNavigatorProps) => {
  const changeDay = (delta: number) => {
    const d = new Date(date);
    d.setDate(d.getDate() + delta);
    const newDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    onDateChange(newDate);
  };

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const isToday = date === todayStr;

  return (
    <div className="flex items-center justify-between bg-card rounded-lg p-3 shadow-card">
      <Button variant="ghost" size="icon" onClick={() => changeDay(1)}>
        <ChevronRight className="w-5 h-5" />
      </Button>
      <div className="text-center">
        <p className="text-lg font-bold">{formatDateUrdu(date)}</p>
        {isToday && <p className="text-sm text-primary font-bold">آج</p>}
      </div>
      <Button variant="ghost" size="icon" onClick={() => changeDay(-1)}>
        <ChevronLeft className="w-5 h-5" />
      </Button>
    </div>
  );
};

export default DateNavigator;
