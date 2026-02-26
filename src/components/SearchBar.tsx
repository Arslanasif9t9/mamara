import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <div className="relative">
      <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      <Input
        placeholder="تلاش کریں..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-lg h-12 bg-card pr-11"
        maxLength={100}
      />
    </div>
  );
};

export default SearchBar;
