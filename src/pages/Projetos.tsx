
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Search } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

type Projeto = {
  id: string;
  nome: string;
  autor: string;
  fabricante: string;
  descricao: string;
};

const projetosDummy: Projeto[] = [
  {
    id: "1",
    nome: "Projeto 1",
    autor: "João Silva",
    fabricante: "Empresa A",
    descricao: "Descrição do projeto 1"
  },
  {
    id: "2",
    nome: "Projeto 2",
    autor: "Maria Santos",
    fabricante: "Empresa B",
    descricao: "Descrição do projeto 2"
  },
  {
    id: "3",
    nome: "Projeto 3",
    autor: "Carlos Oliveira",
    fabricante: "Empresa C",
    descricao: "Descrição do projeto 3"
  },
  {
    id: "4",
    nome: "Projeto 4",
    autor: "Ana Souza",
    fabricante: "Empresa A",
    descricao: "Descrição do projeto 4"
  },
  {
    id: "5",
    nome: "Projeto 5",
    autor: "Pedro Costa",
    fabricante: "Empresa D",
    descricao: "Descrição do projeto 5"
  }
];

const Projetos = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [projetos] = useState<Projeto[]>(projetosDummy);

  const filteredProjetos = projetos.filter(
    (projeto) =>
      projeto.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      projeto.autor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      projeto.fabricante.toLowerCase().includes(searchTerm.toLowerCase()) ||
      projeto.descricao.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Projetos</h1>
        <Button className="bg-sccbot-purple hover:bg-sccbot-purple-dark">
          <PlusCircle className="mr-2 h-4 w-4" />
          Novo Projeto
        </Button>
      </div>

      <Tabs defaultValue="todos" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="todos">Todos os Projetos</TabsTrigger>
          <TabsTrigger value="ativos">Projetos Ativos</TabsTrigger>
          <TabsTrigger value="arquivados">Projetos Arquivados</TabsTrigger>
        </TabsList>

        <TabsContent value="todos" className="space-y-6">
          <Card>
            <CardHeader className="bg-muted/30 pb-4 pt-4">
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Pesquisar por Projeto"
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="table-container">
                <Table>
                  <TableHeader className="table-header">
                    <TableRow>
                      <TableHead className="w-[200px]">Nome/Autor</TableHead>
                      <TableHead className="w-[150px]">Fabricante</TableHead>
                      <TableHead className="w-[350px]">Descrição</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProjetos.length > 0 ? (
                      filteredProjetos.map((projeto) => (
                        <TableRow key={projeto.id} className="table-row">
                          <TableCell className="font-medium">
                            <div>
                              <p className="font-medium">{projeto.nome}</p>
                              <p className="text-sm text-muted-foreground">{projeto.autor}</p>
                            </div>
                          </TableCell>
                          <TableCell>{projeto.fabricante}</TableCell>
                          <TableCell>{projeto.descricao}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="outline" size="sm">Editar</Button>
                              <Button variant="outline" size="sm" className="text-red-500 hover:text-red-700">Excluir</Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="h-24 text-center">
                          Nenhum projeto encontrado.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </TabsContent>

        <TabsContent value="ativos">
          <div className="rounded-lg border p-8 text-center">
            <h3 className="text-lg font-medium">Projetos Ativos</h3>
            <p className="text-muted-foreground mt-2">Esta seção está em desenvolvimento.</p>
          </div>
        </TabsContent>

        <TabsContent value="arquivados">
          <div className="rounded-lg border p-8 text-center">
            <h3 className="text-lg font-medium">Projetos Arquivados</h3>
            <p className="text-muted-foreground mt-2">Esta seção está em desenvolvimento.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Projetos;
