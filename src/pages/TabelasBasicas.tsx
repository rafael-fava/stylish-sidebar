
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Building2, FilePlus2, Plus, Search, Users } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const fabricantesMock = [
  { id: 1, nome: "Embraer", categoria: "Aeronáutica", projetos: 12 },
  { id: 2, nome: "Petrobras", categoria: "Energia", projetos: 8 },
  { id: 3, nome: "Vale", categoria: "Mineração", projetos: 15 },
  { id: 4, nome: "WEG", categoria: "Equipamentos", projetos: 6 },
  { id: 5, nome: "Natura", categoria: "Cosméticos", projetos: 3 },
];

const executoresMock = [
  { id: 1, nome: "Construtora OAS", tipo: "Grandes Obras", projetos: 7 },
  { id: 2, nome: "TecServ Engenharia", tipo: "Serviços", projetos: 11 },
  { id: 3, nome: "Inova Soluções", tipo: "Tecnologia", projetos: 9 },
  { id: 4, nome: "Engetec Consultoria", tipo: "Consultoria", projetos: 5 },
  { id: 5, nome: "Hidroservice", tipo: "Recursos Hídricos", projetos: 4 },
];

const TabelasBasicas = () => {
  const navigate = useNavigate();
  const [searchFabricante, setSearchFabricante] = useState("");
  const [searchExecutor, setSearchExecutor] = useState("");

  const filteredFabricantes = fabricantesMock.filter(item => 
    item.nome.toLowerCase().includes(searchFabricante.toLowerCase()) ||
    item.categoria.toLowerCase().includes(searchFabricante.toLowerCase())
  );

  const filteredExecutores = executoresMock.filter(item => 
    item.nome.toLowerCase().includes(searchExecutor.toLowerCase()) ||
    item.tipo.toLowerCase().includes(searchExecutor.toLowerCase())
  );

  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">Tabelas Básicas</h1>

      <Tabs defaultValue="fabricantes" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="fabricantes">Fabricantes</TabsTrigger>
          <TabsTrigger value="executores">Executores</TabsTrigger>
        </TabsList>

        <TabsContent value="fabricantes">
          <div className="space-y-6">
            {/* Search, Stats and Action Button */}
            <div className="flex flex-col md:flex-row gap-4 justify-between">
              <div className="relative w-full md:w-1/3">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Buscar fabricantes..." 
                  className="pl-8" 
                  value={searchFabricante}
                  onChange={(e) => setSearchFabricante(e.target.value)}
                />
              </div>
              <Button 
                className="bg-mrt-teal hover:bg-mrt-teal-dark text-white transition-colors"
                onClick={() => navigate("/fabricantes/novo")}
              >
                <Plus className="mr-2 h-4 w-4" />
                Novo Fabricante
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-mrt-teal-light to-mrt-teal text-white">
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium">Total de Fabricantes</p>
                    <p className="text-2xl font-bold">{fabricantesMock.length}</p>
                  </div>
                  <Building2 size={32} className="opacity-70" />
                </CardContent>
              </Card>
              <Card className="bg-white">
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Projetos Ativos</p>
                    <p className="text-2xl font-bold">{fabricantesMock.reduce((acc, curr) => acc + curr.projetos, 0)}</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white">
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Categorias</p>
                    <p className="text-2xl font-bold">{new Set(fabricantesMock.map(f => f.categoria)).size}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Table */}
            <Card>
              <CardHeader>
                <CardTitle>Fabricantes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[50px]">ID</TableHead>
                        <TableHead>Nome</TableHead>
                        <TableHead>Categoria</TableHead>
                        <TableHead className="text-right">Projetos</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredFabricantes.length > 0 ? (
                        filteredFabricantes.map((fabricante) => (
                          <TableRow key={fabricante.id}>
                            <TableCell className="font-medium">{fabricante.id}</TableCell>
                            <TableCell>{fabricante.nome}</TableCell>
                            <TableCell>{fabricante.categoria}</TableCell>
                            <TableCell className="text-right">{fabricante.projetos}</TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={4} className="h-24 text-center">
                            Nenhum resultado encontrado.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="executores">
          <div className="space-y-6">
            {/* Search, Stats and Action Button */}
            <div className="flex flex-col md:flex-row gap-4 justify-between">
              <div className="relative w-full md:w-1/3">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Buscar executores..." 
                  className="pl-8" 
                  value={searchExecutor}
                  onChange={(e) => setSearchExecutor(e.target.value)}
                />
              </div>
              <Button 
                className="bg-mrt-navy-dark hover:bg-mrt-navy text-white transition-colors"
                onClick={() => navigate("/executores/novo")}
              >
                <Plus className="mr-2 h-4 w-4" />
                Novo Executor
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-mrt-navy-light to-mrt-navy-dark text-white">
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium">Total de Executores</p>
                    <p className="text-2xl font-bold">{executoresMock.length}</p>
                  </div>
                  <Users size={32} className="opacity-70" />
                </CardContent>
              </Card>
              <Card className="bg-white">
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Projetos em Execução</p>
                    <p className="text-2xl font-bold">{executoresMock.reduce((acc, curr) => acc + curr.projetos, 0)}</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white">
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Tipos</p>
                    <p className="text-2xl font-bold">{new Set(executoresMock.map(e => e.tipo)).size}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Table */}
            <Card>
              <CardHeader>
                <CardTitle>Executores</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[50px]">ID</TableHead>
                        <TableHead>Nome</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead className="text-right">Projetos</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredExecutores.length > 0 ? (
                        filteredExecutores.map((executor) => (
                          <TableRow key={executor.id}>
                            <TableCell className="font-medium">{executor.id}</TableCell>
                            <TableCell>{executor.nome}</TableCell>
                            <TableCell>{executor.tipo}</TableCell>
                            <TableCell className="text-right">{executor.projetos}</TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={4} className="h-24 text-center">
                            Nenhum resultado encontrado.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TabelasBasicas;
