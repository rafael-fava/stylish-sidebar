
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  BarChart3, 
  Briefcase, 
  ChevronLeft, 
  ChevronRight, 
  ClipboardList, 
  FileBarChart2, 
  HelpCircle, 
  LayoutDashboard, 
  Settings
} from "lucide-react";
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
    icon: <Briefcase size={18} />,
    label: "Projetos",
    path: "/projetos",
  },
  {
    id: "tabelas",
    icon: <ClipboardList size={18} />,
    label: "Tabelas Básicas",
    path: "/tabelas",
  },
  {
    id: "dashboard",
    icon: <LayoutDashboard size={18} />,
    label: "Dashboard",
    path: "/dashboard",
  },
  {
    id: "relatorios",
    icon: <FileBarChart2 size={18} />,
    label: "Relatórios",
    path: "/relatorios",
  },
  {
    id: "metricas",
    icon: <BarChart3 size={18} />,
    label: "Métricas",
    path: "/metricas",
  },
];

const AppSidebar = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [hovered, setHovered] = useState(false);
  const location = useLocation();

  // Auto-expand on hover, with slight delay
  useEffect(() => {
    let timeout: number;
    if (hovered && collapsed) {
      timeout = window.setTimeout(() => {
        setCollapsed(false);
      }, 300);
    } else if (!hovered && !collapsed) {
      timeout = window.setTimeout(() => {
        setCollapsed(true);
      }, 600);
    }
    
    return () => {
      clearTimeout(timeout);
    };
  }, [hovered, collapsed]);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <aside
      className={cn(
        "mrt-sidebar h-screen flex flex-col transition-all duration-300 relative z-10",
        collapsed ? "w-20" : "w-64"
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-center justify-center py-6">
        <div className={cn("flex items-center", collapsed ? "flex-col" : "gap-3")}>
          <img
            src="/lovable-uploads/bf5e355d-bfd7-495b-a557-2ca3ecf5dccb.png"
            alt="MRT-BAY Logo"
            className="h-10 w-10 object-contain"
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
        className="absolute -right-3 top-10 h-6 w-6 rounded-full bg-white text-mrt-navy hover:bg-gray-100 shadow-md"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </Button>

      <div className="flex-1 overflow-y-auto px-3 py-2">
        <TooltipProvider delayDuration={200}>
          <nav className="space-y-1">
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
                    {!collapsed && <span className="truncate">{link.label}</span>}
                  </Link>
                </TooltipTrigger>
                {collapsed && <TooltipContent side="right">{link.label}</TooltipContent>}
              </Tooltip>
            ))}
          </nav>
        </TooltipProvider>
      </div>

      <div className={cn("px-3 py-4 mt-auto border-t border-white/10", collapsed ? "text-center" : "")}>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size={collapsed ? "icon" : "sm"} className="text-white/80 hover:text-white hover:bg-white/10 w-full justify-start gap-2">
                <Settings size={18} />
                {!collapsed && <span>Configurações</span>}
              </Button>
            </TooltipTrigger>
            {collapsed && <TooltipContent side="right">Configurações</TooltipContent>}
          </Tooltip>
        </TooltipProvider>
        
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size={collapsed ? "icon" : "sm"} className="text-white/80 hover:text-white hover:bg-white/10 w-full justify-start gap-2 mt-1">
                <HelpCircle size={18} />
                {!collapsed && <span>Ajuda</span>}
              </Button>
            </TooltipTrigger>
            {collapsed && <TooltipContent side="right">Ajuda</TooltipContent>}
          </Tooltip>
        </TooltipProvider>
      </div>

      {!collapsed && (
        <div className="p-3 text-white/60 text-xs text-center border-t border-white/10">
          <p>MRT-BAY v1.0</p>
          <p className="mt-1">© 2024 MRT-BAY</p>
        </div>
      )}
    </aside>
  );
};

export default AppSidebar;
