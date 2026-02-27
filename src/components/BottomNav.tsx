import { Home, BarChart3, BookOpen, Lightbulb } from "lucide-react";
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
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-1">گھر</span>
        </NavLink>
        <NavLink
          to="/monthly"
          className="flex-1 flex flex-col items-center py-3 text-muted-foreground transition-colors"
          activeClassName="text-primary"
        >
          <BarChart3 className="w-5 h-5" />
          <span className="text-[10px] mt-1">ماہانہ</span>
        </NavLink>
        <NavLink
          to="/history"
          className="flex-1 flex flex-col items-center py-3 text-muted-foreground transition-colors"
          activeClassName="text-primary"
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[10px] mt-1">تاریخچہ</span>
        </NavLink>
        <NavLink
          to="/tips"
          className="flex-1 flex flex-col items-center py-3 text-muted-foreground transition-colors"
          activeClassName="text-primary"
        >
          <Lightbulb className="w-5 h-5" />
          <span className="text-[10px] mt-1">مشورے</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default BottomNav;
