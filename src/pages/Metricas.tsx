
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, PieChart, Activity, ArrowUpRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Metricas = () => {
  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Métricas</h1>
        <div className="text-sm text-muted-foreground">
          Última atualização: 11 de março de 2025, 08:30
        </div>
      </div>

      <Tabs defaultValue="desempenho" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="desempenho">Desempenho</TabsTrigger>
          <TabsTrigger value="producao">Produção</TabsTrigger>
          <TabsTrigger value="consumo">Consumo</TabsTrigger>
        </TabsList>
        
        <TabsContent value="desempenho" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="stat-card">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Projetos Ativos</h3>
                <div className="mt-2 flex items-center">
                  <p className="text-3xl font-bold">24</p>
                  <span className="ml-2 flex items-center text-sm text-green-600">
                    <ArrowUpRight className="h-4 w-4 mr-0.5" />
                    12%
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">+3 desde o último mês</p>
              </div>
              <div className="stat-icon">
                <BarChart3 className="h-5 w-5" />
              </div>
            </Card>
            
            <Card className="stat-card">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Taxa de Conclusão</h3>
                <div className="mt-2 flex items-center">
                  <p className="text-3xl font-bold">88%</p>
                  <span className="ml-2 flex items-center text-sm text-green-600">
                    <ArrowUpRight className="h-4 w-4 mr-0.5" />
                    4%
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Acima da meta mensal</p>
              </div>
              <div className="stat-icon">
                <PieChart className="h-5 w-5" />
              </div>
            </Card>
            
            <Card className="stat-card">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Produtividade</h3>
                <div className="mt-2 flex items-center">
                  <p className="text-3xl font-bold">92</p>
                  <span className="ml-2 flex items-center text-sm text-amber-600">
                    <ArrowUpRight className="h-4 w-4 mr-0.5" />
                    2%
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Pontos/Semana</p>
              </div>
              <div className="stat-icon">
                <Activity className="h-5 w-5" />
              </div>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Desempenho por Equipe</CardTitle>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <BarChart3 className="h-16 w-16 mx-auto mb-4 text-mrt-teal/40" />
                  <p>Gráfico de Desempenho por Equipe</p>
                  <p className="text-sm mt-2">Dados de visualização em desenvolvimento</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Distribuição de Projetos</CardTitle>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <PieChart className="h-16 w-16 mx-auto mb-4 text-mrt-teal/40" />
                  <p>Gráfico de Distribuição de Projetos</p>
                  <p className="text-sm mt-2">Dados de visualização em desenvolvimento</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="producao">
          <div className="rounded-lg border p-8 text-center">
            <h3 className="text-lg font-medium">Métricas de Produção</h3>
            <p className="text-muted-foreground mt-2">Esta seção está em desenvolvimento.</p>
          </div>
        </TabsContent>
        
        <TabsContent value="consumo">
          <div className="rounded-lg border p-8 text-center">
            <h3 className="text-lg font-medium">Métricas de Consumo</h3>
            <p className="text-muted-foreground mt-2">Esta seção está em desenvolvimento.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Metricas;
