
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TabelasBasicas = () => {
  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">Tabelas Básicas</h1>

      <Tabs defaultValue="fabricantes" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="fabricantes">Fabricantes</TabsTrigger>
          <TabsTrigger value="categorias">Categorias</TabsTrigger>
          <TabsTrigger value="usuarios">Usuários</TabsTrigger>
        </TabsList>

        <TabsContent value="fabricantes">
          <Card>
            <CardHeader>
              <CardTitle>Fabricantes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border p-8 text-center">
                <h3 className="text-lg font-medium">Lista de Fabricantes</h3>
                <p className="text-muted-foreground mt-2">Esta seção está em desenvolvimento.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categorias">
          <Card>
            <CardHeader>
              <CardTitle>Categorias</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border p-8 text-center">
                <h3 className="text-lg font-medium">Lista de Categorias</h3>
                <p className="text-muted-foreground mt-2">Esta seção está em desenvolvimento.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usuarios">
          <Card>
            <CardHeader>
              <CardTitle>Usuários</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border p-8 text-center">
                <h3 className="text-lg font-medium">Lista de Usuários</h3>
                <p className="text-muted-foreground mt-2">Esta seção está em desenvolvimento.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TabelasBasicas;
