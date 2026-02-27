import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Expense, formatPrice, deleteExpenseFromDb, formatDateUrdu } from "@/lib/expenses";
import { Button } from "@/components/ui/button";

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: () => void;
  showDate?: boolean;
}

const ExpenseList = ({ expenses, onDelete, showDate }: ExpenseListProps) => {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p className="text-xl">📋</p>
        <p className="text-lg mt-2">کوئی اندراج نہیں ہے</p>
      </div>
    );
  }

  const total = expenses.reduce((sum, e) => sum + e.price, 0);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteExpenseFromDb(id);
      onDelete();
    } catch {
      // silently fail
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-3">
      {expenses.map((expense, i) => (
        <div
          key={expense.id}
          className="flex items-center justify-between bg-card rounded-lg p-4 shadow-card hover:shadow-card-hover transition-shadow animate-fade-in"
          style={{ animationDelay: `${i * 50}ms` }}
        >
          <div className="flex-1 min-w-0">
            <p className="text-lg font-bold truncate">{expense.item}</p>
            <p className="text-muted-foreground text-sm">
              مقدار: {expense.quantity}
              {showDate && (
                <span className="mr-3">📅 {formatDateUrdu(expense.date)}</span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3 mr-4">
            <span className="text-lg font-bold text-primary whitespace-nowrap">
              {formatPrice(expense.price)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDelete(expense.id)}
              disabled={deletingId === expense.id}
              className="text-destructive hover:bg-destructive/10 shrink-0"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}

      {/* Total */}
      <div className="gradient-header rounded-lg p-4 mt-4">
        <div className="flex justify-between items-center text-primary-foreground">
          <span className="text-xl font-bold">کل خرچہ</span>
          <span className="text-2xl font-bold">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
};

export default ExpenseList;
