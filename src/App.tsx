
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import Projetos from "./pages/Projetos";
import NovoProjeto from "./pages/NovoProjeto";
import ProjetoDetalhes from "./pages/ProjetoDetalhes";
import TabelasBasicas from "./pages/TabelasBasicas";
import NovoFabricante from "./pages/NovoFabricante";
import Dashboard from "./pages/Dashboard";
import Relatorios from "./pages/Relatorios";
import Metricas from "./pages/Metricas";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/projetos" replace />} />
          <Route 
            path="/projetos" 
            element={
              <MainLayout>
                <Projetos />
              </MainLayout>
            } 
          />
          <Route 
            path="/projetos/novo" 
            element={
              <MainLayout>
                <NovoProjeto />
              </MainLayout>
            } 
          />
          <Route 
            path="/projetos/:id" 
            element={
              <MainLayout>
                <ProjetoDetalhes />
              </MainLayout>
            } 
          />
          <Route 
            path="/tabelas" 
            element={
              <MainLayout>
                <TabelasBasicas />
              </MainLayout>
            } 
          />
          <Route 
            path="/fabricantes/novo" 
            element={
              <MainLayout>
                <NovoFabricante />
              </MainLayout>
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              <MainLayout>
                <Dashboard />
              </MainLayout>
            } 
          />
          <Route 
            path="/relatorios" 
            element={
              <MainLayout>
                <Relatorios />
              </MainLayout>
            } 
          />
          <Route 
            path="/metricas" 
            element={
              <MainLayout>
                <Metricas />
              </MainLayout>
            } 
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
