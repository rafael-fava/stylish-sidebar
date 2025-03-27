
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Search, Filter, Calendar, MoreHorizontal, FileText, Check, Clock, Tag } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

type Projeto = {
  id: string;
  nome: string;
  autor: string;
  fabricante: string;
  descricao: string;
  status: "ativo" | "pendente" | "concluído";
  dataInicio: string;
  tag: string;
};

const projetosDummy: Projeto[] = [
  {
    id: "1",
    nome: "Sistema de Gestão",
    autor: "João Silva",
    fabricante: "Empresa A",
    descricao: "Sistema integrado para gestão de recursos empresariais",
    status: "ativo",
    dataInicio: "10/01/2025",
    tag: "desenvolvimento"
  },
  {
    id: "2",
    nome: "Plataforma de Análise",
    autor: "Maria Santos",
    fabricante: "Empresa B",
    descricao: "Plataforma para análise de dados em tempo real",
    status: "pendente",
    dataInicio: "15/02/2025",
    tag: "análise"
  },
  {
    id: "3",
    nome: "App de Monitoramento",
    autor: "Carlos Oliveira",
    fabricante: "Empresa C",
    descricao: "Aplicativo para monitoramento de equipamentos industriais",
    status: "ativo",
    dataInicio: "05/03/2025",
    tag: "mobile"
  },
  {
    id: "4",
    nome: "Dashboard Financeiro",
    autor: "Ana Souza",
    fabricante: "Empresa A",
    descricao: "Painel de controle para acompanhamento financeiro",
    status: "concluído",
    dataInicio: "20/12/2024",
    tag: "dashboard"
  },
  {
    id: "5",
    nome: "Portal do Cliente",
    autor: "Pedro Costa",
    fabricante: "Empresa D",
    descricao: "Portal para atendimento e suporte ao cliente",
    status: "ativo",
    dataInicio: "08/02/2025",
    tag: "web"
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case "ativo":
      return <Clock className="h-4 w-4 text-blue-500" />;
    case "pendente":
      return <Clock className="h-4 w-4 text-amber-500" />;
    case "concluído":
      return <Check className="h-4 w-4 text-green-500" />;
    default:
      return null;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "ativo":
      return <Badge variant="outline" className="border-blue-200 bg-blue-50 text-blue-700">Ativo</Badge>;
    case "pendente":
      return <Badge variant="outline" className="border-amber-200 bg-amber-50 text-amber-700">Pendente</Badge>;
    case "concluído":
      return <Badge variant="outline" className="border-green-200 bg-green-50 text-green-700">Concluído</Badge>;
    default:
      return null;
  }
};

const Projetos = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [projetos] = useState<Projeto[]>(projetosDummy);
  const navigate = useNavigate();

  const filteredProjetos = projetos.filter(
    (projeto) =>
      projeto.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      projeto.autor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      projeto.fabricante.toLowerCase().includes(searchTerm.toLowerCase()) ||
      projeto.descricao.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Projetos</h1>
          <p className="text-muted-foreground mt-1">Gerencie e acompanhe seus projetos</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
            Filtrar
          </Button>
          <Button 
            className="bg-mrt-teal hover:bg-mrt-teal-dark text-white gap-2"
            onClick={() => navigate("/projetos/novo")}
          >
            <PlusCircle className="h-4 w-4" />
            Novo Projeto
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1 md:col-span-1 stat-card">
          <div>
            <h3 className="text-sm font-medium text-muted-foreground">Total de Projetos</h3>
            <p className="text-3xl font-bold mt-2">{projetos.length}</p>
            <p className="mt-1 text-xs text-muted-foreground">Atualizado recentemente</p>
          </div>
          <div className="stat-icon bg-mrt-teal/10">
            <FileText className="h-5 w-5 text-mrt-teal" />
          </div>
        </Card>
        
        <Card className="col-span-1 md:col-span-1 stat-card">
          <div>
            <h3 className="text-sm font-medium text-muted-foreground">Projetos Ativos</h3>
            <p className="text-3xl font-bold mt-2">{projetos.filter(p => p.status === "ativo").length}</p>
            <p className="mt-1 text-xs text-muted-foreground">Em andamento</p>
          </div>
          <div className="stat-icon bg-blue-50">
            <Clock className="h-5 w-5 text-blue-500" />
          </div>
        </Card>
        
        <Card className="col-span-1 md:col-span-1 stat-card">
          <div>
            <h3 className="text-sm font-medium text-muted-foreground">Projetos Concluídos</h3>
            <p className="text-3xl font-bold mt-2">{projetos.filter(p => p.status === "concluído").length}</p>
            <p className="mt-1 text-xs text-muted-foreground">Finalizados com sucesso</p>
          </div>
          <div className="stat-icon bg-green-50">
            <Check className="h-5 w-5 text-green-500" />
          </div>
        </Card>
      </div>

      <Tabs defaultValue="todos" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="todos">Todos os Projetos</TabsTrigger>
          <TabsTrigger value="ativos">Projetos Ativos</TabsTrigger>
          <TabsTrigger value="arquivados">Projetos Arquivados</TabsTrigger>
        </TabsList>

        <TabsContent value="todos" className="space-y-6">
          <Card>
            <CardHeader className="bg-muted/30 pb-4 pt-4 flex flex-row justify-between items-center">
              <div className="flex items-center gap-4 w-full max-w-lg">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Pesquisar projetos..."
                    className="pl-9"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon" title="Ver como calendário">
                  <Calendar className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="table-container">
                <Table>
                  <TableHeader className="table-header">
                    <TableRow>
                      <TableHead className="w-[220px]">Projeto/Autor</TableHead>
                      <TableHead className="w-[120px]">Fabricante</TableHead>
                      <TableHead className="w-[100px]">Status</TableHead>
                      <TableHead className="w-[100px]">Data</TableHead>
                      <TableHead className="w-[100px]">Tag</TableHead>
                      <TableHead className="w-[250px]">Descrição</TableHead>
                      <TableHead className="text-right w-[100px]">Ações</TableHead>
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
                          <TableCell>
                            <div className="flex items-center">
                              {getStatusBadge(projeto.status)}
                            </div>
                          </TableCell>
                          <TableCell>{projeto.dataInicio}</TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="bg-mrt-teal/5 hover:bg-mrt-teal/10 text-mrt-teal border-0">
                              <Tag className="h-3 w-3 mr-1" />
                              {projeto.tag}
                            </Badge>
                          </TableCell>
                          <TableCell className="max-w-[250px] truncate">{projeto.descricao}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => navigate(`/projetos/${projeto.id}`)}>
                                  Visualizar detalhes
                                </DropdownMenuItem>
                                <DropdownMenuItem>Editar projeto</DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600">Excluir projeto</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} className="h-24 text-center">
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
