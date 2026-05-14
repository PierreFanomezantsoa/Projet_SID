import React from "react";
import { Link, useLocation } from "react-router-dom";
import { BarChart3, Users, Home, MapPin, CalendarDays } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: "/", label: "Dashboard", icon: Home },
    { path: "/clients", label: "Clients", icon: Users },
    { path: "/produits", label: "Produits", icon: BarChart3 },
    { path: "/geographie", label: "Géographie", icon: MapPin },
    { path: "/ventes/jour", label: "Ventes Jour", icon: CalendarDays },
    { path: "/ventes/mois", label: "Ventes Mois", icon: CalendarDays },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-slate-900/95 backdrop-blur-md border-r border-slate-700 shadow-2xl z-10">
      <div className="p-6">
        <h2 className="text-xl font-bold text-blue-400 mb-8 tracking-wide">SID Analytics</h2>
        <nav className="space-y-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? "bg-blue-600/90 text-white shadow-lg border border-blue-500/50"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white hover:shadow-md border border-transparent hover:border-slate-600"
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;