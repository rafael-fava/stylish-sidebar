
import { useState } from "react";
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
  Settings,
  PieChart,
  Cog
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
    icon: <Briefcase size={22} />,
    label: "Projetos",
    path: "/projetos",
  },
  {
    id: "tabelas",
    icon: <ClipboardList size={22} />,
    label: "Tabelas Básicas",
    path: "/tabelas",
  },
  {
    id: "operacao",
    icon: <Cog size={22} />,
    label: "Operação",
    path: "/operacao",
  },
  {
    id: "dados",
    icon: <PieChart size={22} />,
    label: "Dados",
    path: "/dados",
  },
  {
    id: "dashboard",
    icon: <LayoutDashboard size={22} />,
    label: "Dashboard",
    path: "/dashboard",
  },
  {
    id: "relatorios",
    icon: <FileBarChart2 size={22} />,
    label: "Relatórios",
    path: "/relatorios",
  },
  {
    id: "metricas",
    icon: <BarChart3 size={22} />,
    label: "Métricas",
    path: "/metricas",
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
        "mrt-sidebar h-screen flex flex-col transition-all duration-300 relative z-10",
        collapsed ? "w-20" : "w-[9vw]"
      )}
    >
      <div className="flex items-center justify-center py-6">
        <div className="flex flex-col items-center gap-2">
          <img
            src="/lovable-uploads/6258b004-42eb-4e99-9d58-e2ee92de23cb.png"
            alt="Logo"
            className="h-12 w-12 object-contain"
          />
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

      <div className="flex-1 overflow-y-auto px-3 py-6">
        <nav className="space-y-8">
          {sidebarLinks.map((link) => (
            <Link
              key={link.id}
              to={link.path}
              className={cn(
                "flex flex-col items-center justify-center text-center gap-2 py-2 text-white/80 hover:text-white transition-colors",
                isActive(link.path) && "text-white"
              )}
            >
              <div className={cn(
                "rounded-md p-2",
                isActive(link.path) ? "bg-white/15" : "bg-transparent"
              )}>
                {link.icon}
              </div>
              {!collapsed && <span className="text-sm font-medium">{link.label}</span>}
            </Link>
          ))}
        </nav>
      </div>

      <div className="px-3 py-4 mt-auto border-t border-white/10">
        <div className="flex flex-col items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size={collapsed ? "icon" : "sm"} 
                  className="text-white/80 hover:text-white hover:bg-white/10 w-full justify-center"
                >
                  <div className="flex flex-col items-center">
                    <Settings size={18} />
                    {!collapsed && <span className="text-sm mt-1">Configurações</span>}
                  </div>
                </Button>
              </TooltipTrigger>
              {collapsed && <TooltipContent side="right">Configurações</TooltipContent>}
            </Tooltip>
          </TooltipProvider>
        
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size={collapsed ? "icon" : "sm"} 
                  className="text-white/80 hover:text-white hover:bg-white/10 w-full justify-center"
                >
                  <div className="flex flex-col items-center">
                    <HelpCircle size={18} />
                    {!collapsed && <span className="text-sm mt-1">Ajuda</span>}
                  </div>
                </Button>
              </TooltipTrigger>
              {collapsed && <TooltipContent side="right">Ajuda</TooltipContent>}
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      {!collapsed && (
        <div className="p-3 text-white/60 text-xs text-center border-t border-white/10">
          <p>v1.0</p>
          <p className="mt-1">© 2024</p>
        </div>
      )}
    </aside>
  );
};

export default AppSidebar;
