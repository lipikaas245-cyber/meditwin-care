import { Home, ScanLine, LayoutGrid, FileText, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const navItems = [
  { icon: Home, labelKey: "home", path: "/home" },
  { icon: ScanLine, labelKey: "scan", path: "/scan" },
  { icon: LayoutGrid, labelKey: "services", path: "/services" },
  { icon: FileText, labelKey: "records", path: "/health-records" },
  { icon: User, labelKey: "profile", path: "/profile" },
];

const BottomNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { tr } = useLanguage();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="max-w-md mx-auto flex justify-around py-2.5">
        {navItems.map(({ icon: Icon, labelKey, path }) => {
          const active = pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center gap-1 px-2 py-1.5 rounded-lg transition-colors ${
                active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
              <span className="text-xs font-medium">{tr(labelKey)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
