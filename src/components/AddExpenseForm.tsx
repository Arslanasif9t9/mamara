import { useState } from "react";
import { Plus } from "lucide-react";
import { addExpense } from "@/lib/expenses";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface AddExpenseFormProps {
  onAdded: () => void;
  selectedDate: string;
}

const AddExpenseForm = ({ onAdded, selectedDate }: AddExpenseFormProps) => {
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedItem = item.trim();
    if (!trimmedItem || !quantity || !price) {
      toast({ title: "تمام خانے بھریں", variant: "destructive" });
      return;
    }

    const q = Number(quantity);
    const p = Number(price);
    if (q <= 0 || p <= 0) {
      toast({ title: "مقدار اور قیمت صحیح ہونی چاہیے", variant: "destructive" });
      return;
    }

    addExpense({
      item: trimmedItem,
      quantity: q,
      price: p,
      date: selectedDate,
    });

    setItem("");
    setQuantity("");
    setPrice("");
    onAdded();
    toast({ title: "✅ اندراج ہو گیا!" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-3">
        <Input
          placeholder="چیز کا نام (مثلاً آلو، چینی)"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          className="text-lg h-12 bg-card"
          maxLength={100}
        />
        <div className="flex gap-3">
          <Input
            type="number"
            placeholder="مقدار"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="text-lg h-12 bg-card"
            min="0"
            step="any"
          />
          <Input
            type="number"
            placeholder="قیمت (روپے)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="text-lg h-12 bg-card"
            min="0"
            step="any"
          />
        </div>
      </div>
      <Button type="submit" className="w-full h-12 text-lg gap-2">
        <Plus className="w-5 h-5" />
        اندراج کریں
      </Button>
    </form>
  );
};

export default AddExpenseForm;
