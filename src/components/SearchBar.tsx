import { useState } from "react";
import { Search, CalendarIcon, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { formatDateUrdu } from "@/lib/expenses";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  fromDate: string | null;
  toDate: string | null;
  onFromDateChange: (date: string | null) => void;
  onToDateChange: (date: string | null) => void;
}

const toDateStr = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const SearchBar = ({ value, onChange, fromDate, toDate, onFromDateChange, onToDateChange }: SearchBarProps) => {
  const [showFilters, setShowFilters] = useState(false);

  const hasFilters = fromDate || toDate;

  const clearFilters = () => {
    onFromDateChange(null);
    onToDateChange(null);
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="تلاش کریں..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="text-lg h-12 bg-card pr-11"
            maxLength={100}
          />
        </div>
        <Button
          variant={showFilters ? "default" : "outline"}
          size="icon"
          className="h-12 w-12 shrink-0"
          onClick={() => setShowFilters(!showFilters)}
        >
          <CalendarIcon className="w-5 h-5" />
        </Button>
      </div>

      {showFilters && (
        <div className="bg-card rounded-xl p-4 shadow-card space-y-3 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base">📅 تاریخ کے مطابق فلٹر</h3>
            {hasFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="text-destructive gap-1">
                <X className="w-4 h-4" />
                صاف کریں
              </Button>
            )}
          </div>
          <div className="flex gap-3">
            <div className="flex-1 space-y-1">
              <label className="text-sm text-muted-foreground">سے تاریخ</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start text-right h-10", !fromDate && "text-muted-foreground")}>
                    <CalendarIcon className="ml-2 h-4 w-4" />
                    {fromDate ? formatDateUrdu(fromDate) : "منتخب کریں"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={fromDate ? new Date(fromDate) : undefined}
                    onSelect={(d) => onFromDateChange(d ? toDateStr(d) : null)}
                    initialFocus
                    className={cn("p-3 pointer-events-auto")}
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="flex-1 space-y-1">
              <label className="text-sm text-muted-foreground">تک تاریخ</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start text-right h-10", !toDate && "text-muted-foreground")}>
                    <CalendarIcon className="ml-2 h-4 w-4" />
                    {toDate ? formatDateUrdu(toDate) : "منتخب کریں"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={toDate ? new Date(toDate) : undefined}
                    onSelect={(d) => onToDateChange(d ? toDateStr(d) : null)}
                    initialFocus
                    className={cn("p-3 pointer-events-auto")}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
