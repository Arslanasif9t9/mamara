import { Home, BarChart3 } from "lucide-react";
import { NavLink } from "./NavLink";

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-card z-50">
      <div className="container max-w-lg mx-auto flex">
        <NavLink
          to="/"
          end
          className="flex-1 flex flex-col items-center py-3 text-muted-foreground transition-colors"
          activeClassName="text-primary"
        >
          <Home className="w-6 h-6" />
          <span className="text-xs mt-1">گھر</span>
        </NavLink>
        <NavLink
          to="/monthly"
          className="flex-1 flex flex-col items-center py-3 text-muted-foreground transition-colors"
          activeClassName="text-primary"
        >
          <BarChart3 className="w-6 h-6" />
          <span className="text-xs mt-1">ماہانہ رپورٹ</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default BottomNav;
