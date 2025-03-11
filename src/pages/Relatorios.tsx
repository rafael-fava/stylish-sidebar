
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileBarChart2, FileText, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Relatorios = () => {
  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Relatórios</h1>
        <Button className="bg-mrt-teal hover:bg-mrt-teal-dark">
          <Filter className="mr-2 h-4 w-4" />
          Filtrar Relatórios
        </Button>
      </div>

      <Tabs defaultValue="todos" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="todos">Todos os Relatórios</TabsTrigger>
          <TabsTrigger value="recentes">Relatórios Recentes</TabsTrigger>
          <TabsTrigger value="favoritos">Favoritos</TabsTrigger>
        </TabsList>
        
        <TabsContent value="todos" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="card-hover">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-semibold">Relatório #{i}</CardTitle>
                    <div className="p-2 rounded-full bg-mrt-teal/10">
                      <FileBarChart2 className="h-5 w-5 text-mrt-teal" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Detalhes e métricas relacionadas às atividades do projeto.
                  </p>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" size="sm">Visualizar</Button>
                    <Button variant="default" size="sm" className="bg-mrt-teal hover:bg-mrt-teal-dark">
                      <FileText className="h-4 w-4 mr-1" /> Baixar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="recentes">
          <div className="rounded-lg border p-8 text-center">
            <h3 className="text-lg font-medium">Relatórios Recentes</h3>
            <p className="text-muted-foreground mt-2">Esta seção está em desenvolvimento.</p>
          </div>
        </TabsContent>
        
        <TabsContent value="favoritos">
          <div className="rounded-lg border p-8 text-center">
            <h3 className="text-lg font-medium">Relatórios Favoritos</h3>
            <p className="text-muted-foreground mt-2">Esta seção está em desenvolvimento.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Relatorios;
