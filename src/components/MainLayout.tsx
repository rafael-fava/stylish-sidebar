
import { ReactNode } from "react";
import AppSidebar from "./AppSidebar";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <AppSidebar />
      
      <main className="flex-1 overflow-auto bg-gradient-to-b from-gray-50 to-white p-6">
        <div className="mx-auto max-w-7xl">
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
