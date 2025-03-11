
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Activity, 
  AreaChart, 
  BarChart3, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  FileBarChart, 
  LineChart,
  Briefcase
} from "lucide-react";

const Dashboard = () => {
  return (
    <div className="animate-fade-in space-y-6">
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Visualização geral dos projetos e atividades</p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center text-sm text-muted-foreground bg-white rounded-lg px-3 py-1.5 shadow-sm border">
            <Calendar className="h-4 w-4 mr-2" />
            <span>Março 2024</span>
          </div>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="dashboard-card border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-2">
            <CardTitle className="text-sm font-medium">Total de Projetos</CardTitle>
            <div className="h-8 w-8 rounded-full bg-mrt-teal/10 flex items-center justify-center">
              <Briefcase className="h-4 w-4 text-mrt-teal" />
            </div>
          </CardHeader>
          <CardContent className="px-2">
            <div className="text-2xl font-bold">43</div>
            <div className="flex items-center mt-1">
              <div className="text-xs font-medium text-green-500 flex items-center">
                <Activity className="h-3 w-3 mr-1" />
                +2.5%
              </div>
              <div className="text-xs text-muted-foreground ml-1.5">em relação ao mês anterior</div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="dashboard-card-accent border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-2">
            <CardTitle className="text-sm font-medium">Projetos Ativos</CardTitle>
            <div className="h-8 w-8 rounded-full bg-mrt-teal/20 flex items-center justify-center">
              <LineChart className="h-4 w-4 text-mrt-teal" />
            </div>
          </CardHeader>
          <CardContent className="px-2">
            <div className="text-2xl font-bold">28</div>
            <div className="flex items-center mt-1">
              <div className="text-xs font-medium text-green-500 flex items-center">
                <Activity className="h-3 w-3 mr-1" />
                +1.2%
              </div>
              <div className="text-xs text-muted-foreground ml-1.5">em relação ao mês anterior</div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="dashboard-card border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-2">
            <CardTitle className="text-sm font-medium">Projetos Concluídos</CardTitle>
            <div className="h-8 w-8 rounded-full bg-green-50 flex items-center justify-center">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </div>
          </CardHeader>
          <CardContent className="px-2">
            <div className="text-2xl font-bold">15</div>
            <div className="flex items-center mt-1">
              <div className="text-xs font-medium text-green-500 flex items-center">
                <Activity className="h-3 w-3 mr-1" />
                +5.1%
              </div>
              <div className="text-xs text-muted-foreground ml-1.5">em relação ao mês anterior</div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="dashboard-card-accent border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-2">
            <CardTitle className="text-sm font-medium">Tempo Médio</CardTitle>
            <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center">
              <Clock className="h-4 w-4 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent className="px-2">
            <div className="text-2xl font-bold">24d</div>
            <div className="flex items-center mt-1">
              <div className="text-xs font-medium text-red-500 flex items-center">
                <Activity className="h-3 w-3 mr-1" />
                +0.8%
              </div>
              <div className="text-xs text-muted-foreground ml-1.5">em relação ao mês anterior</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-1 border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-mrt-teal" />
              Visão Geral
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center bg-mrt-gray/50 rounded-lg">
            <div className="text-center">
              <FileBarChart className="h-12 w-12 mx-auto text-mrt-teal/30 mb-2" />
              <p className="text-muted-foreground">Gráfico de visão geral será exibido aqui.</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-1 border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <Activity className="h-5 w-5 text-mrt-teal" />
              Atividades Recentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex items-center gap-3 rounded-lg border-0 bg-mrt-gray/30 p-3 hover:bg-mrt-gray/50 transition-colors">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-mrt-navy to-mrt-navy-dark flex items-center justify-center text-white shrink-0">
                    {index + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">Atualização no Projeto {index + 1}</p>
                    <p className="text-xs text-muted-foreground">Há {index + 1} hora(s) atrás</p>
                  </div>
                  <div className="shrink-0">
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-mrt-teal/10 text-mrt-teal">
                      {['Em andamento', 'Concluído', 'Pendente', 'Revisão'][index]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
