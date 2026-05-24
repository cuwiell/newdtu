import { Link, useNavigate } from "@tanstack/react-router";
import { logout } from "@/lib/auth";
import { LayoutDashboard, Package, ShoppingCart, Users, FileText, Settings, LogOut, Tags } from "lucide-react";

export function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate({ to: "/admin/login" });
  };

  const navItems = [
    { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin/categories", label: "Categories", icon: Tags },
    { to: "/admin/products", label: "Products", icon: Package },
    { to: "/admin/news", label: "News", icon: FileText },
    { to: "/admin/services", label: "Services", icon: ShoppingCart },
    { to: "/admin/about", label: "About Us", icon: FileText },
    { to: "/admin/settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 p-6 flex flex-col min-h-screen">
      <div className="mb-10 px-2">
        <h2 className="font-bold text-xl text-white tracking-wide">DARTEK Admin</h2>
      </div>
      <nav className="space-y-1 flex-1">
        {navItems.map((item) => (
          <Link 
            key={item.to}
            to={item.to as any} 
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 hover:text-white transition"
            activeProps={{ className: "bg-primary text-white font-semibold" }}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </Link>
        ))}
      </nav>
      <button 
        onClick={handleLogout} 
        className="flex items-center gap-3 p-3 text-red-400 font-semibold hover:bg-slate-800 rounded-lg transition"
      >
        <LogOut className="w-5 h-5" />
        Logout
      </button>
    </aside>
  );
}
