
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Briefcase, ChevronLeft, ChevronRight, ClipboardList, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

type SidebarLink = {
  id: string;
  icon: React.ReactNode;
  label: string;
  path: string;
};

const sidebarLinks: SidebarLink[] = [
  {
    id: "projetos",
    icon: <Briefcase size={20} />,
    label: "Projetos",
    path: "/projetos",
  },
  {
    id: "tabelas",
    icon: <ClipboardList size={20} />,
    label: "Tabelas Básicas",
    path: "/tabelas",
  },
  {
    id: "dashboard",
    icon: <LayoutDashboard size={20} />,
    label: "Dashboard",
    path: "/dashboard",
  },
];

const AppSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <aside
      className={cn(
        "mrt-sidebar h-screen flex flex-col transition-all duration-300 relative",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex items-center justify-center py-6">
        <div className={cn("flex items-center", collapsed ? "flex-col" : "gap-3")}>
          <img
            src="/lovable-uploads/bf5e355d-bfd7-495b-a557-2ca3ecf5dccb.png"
            alt="MRT-BAY Logo"
            className="h-12 w-12 object-contain"
          />
          {!collapsed && (
            <span className="text-white font-bold text-xl tracking-tight">MRT-BAY</span>
          )}
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        className="absolute -right-4 top-10 h-8 w-8 rounded-full bg-white text-mrt-teal hover:bg-gray-100 shadow-md"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </Button>

      <div className="flex-1 overflow-y-auto px-3 py-6">
        <TooltipProvider delayDuration={200}>
          <nav className="space-y-2">
            {sidebarLinks.map((link) => (
              <Tooltip key={link.id}>
                <TooltipTrigger asChild>
                  <Link
                    to={link.path}
                    className={cn(
                      "sidebar-item",
                      isActive(link.path) && "active"
                    )}
                  >
                    <span className="flex-shrink-0">{link.icon}</span>
                    {!collapsed && <span>{link.label}</span>}
                  </Link>
                </TooltipTrigger>
                {collapsed && <TooltipContent side="right">{link.label}</TooltipContent>}
              </Tooltip>
            ))}
          </nav>
        </TooltipProvider>
      </div>

      <div className="p-4 mt-auto">
        {!collapsed && (
          <div className="bg-white/10 rounded-lg p-3 text-white text-xs text-center">
            <p>MRT-BAY v1.0</p>
            <p className="mt-1 text-white/70">© 2023 MRT-BAY</p>
          </div>
        )}
      </div>
    </aside>
  );
};

export default AppSidebar;
