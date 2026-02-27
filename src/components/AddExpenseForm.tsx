import { useState } from "react";
import { Plus } from "lucide-react";
import { addExpenseToDb } from "@/lib/expenses";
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
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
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

    setLoading(true);
    try {
      await addExpenseToDb({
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
    } catch {
      toast({ title: "❌ اندراج میں مسئلہ ہوا", variant: "destructive" });
    } finally {
      setLoading(false);
    }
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
      <Button type="submit" className="w-full h-12 text-lg gap-2" disabled={loading}>
        <Plus className="w-5 h-5" />
        {loading ? "محفوظ ہو رہا ہے..." : "اندراج کریں"}
      </Button>
    </form>
  );
};

export default AddExpenseForm;
