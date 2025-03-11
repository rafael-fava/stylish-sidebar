
import { ReactNode } from "react";
import AppSidebar from "./AppSidebar";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      <AppSidebar />
      
      <main className="flex-1 overflow-auto bg-slate-50 p-6">
        <div className="container mx-auto max-w-7xl">
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
