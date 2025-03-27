
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  FileText, 
  Building, 
  User, 
  Cube, 
  Ruler, 
  Tag, 
  Link, 
  ArrowDownToLine, 
  ArrowUpToLine,
  Edit,
  Eye
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";

// Dummy data for demonstration
const projetoDetalhes = {
  id: "19fev1008_teste",
  tramo: "TR9000103A",
  fabricante: "Não informado",
  executor: "Petrobras",
  estrutura: "1909 metro(s)",
  tipo: "Operação",
  cotaInicio: "2 metro(s)",
  cotaFim: "4 metro(s)",
  comprimento: "2 metro(s)",
  descricao: "Descrição detalhada do projeto de dissecação"
};

// Dummy anomaly data
const anomalias = [
  { 
    id: "73999.0", 
    idArame: "177-S10-33B", 
    tipo: "1.0", 
    camada: "Armadura de pressão - zeta", 
    face: "2.0", 
    armadura: "at2", 
    posicaoInicial: "9925", 
    posicaoFinal: "10030" 
  },
  { 
    id: "73998.0", 
    idArame: "177-S10-33B", 
    tipo: "1.0", 
    camada: "Armadura de pressão - teta-clip", 
    face: "2.0", 
    armadura: "at1", 
    posicaoInicial: "5203", 
    posicaoFinal: "5219" 
  },
  { 
    id: "73997.0", 
    idArame: "177-S10-33B", 
    tipo: "1.0", 
    camada: "Armadura de tração", 
    face: "2.0", 
    armadura: "at2", 
    posicaoInicial: "9925", 
    posicaoFinal: "10030" 
  },
  { 
    id: "73996.0", 
    idArame: "177-S10-33B", 
    tipo: "3.0", 
    camada: "Armadura de pressão - c", 
    face: "1.0", 
    armadura: "at2", 
    posicaoInicial: "8568", 
    posicaoFinal: "8568" 
  },
  { 
    id: "73995.0", 
    idArame: "177-S6F-141A", 
    tipo: "0.0", 
    camada: "Armadura de reforço (spiral)", 
    face: "0.0", 
    armadura: "n/a", 
    posicaoInicial: "0", 
    posicaoFinal: "0" 
  }
];

const ProjetoDetalhes = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("anomalias");

  // In a real application, we would fetch the project details using the ID
  // from a database or API. For now, we'll use our dummy data.

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Breadcrumb navigation */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/projetos">Projetos</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Dado de Dissecação Detalhado</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header with actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dado de Dissecação Detalhado</h1>
          <p className="text-muted-foreground mt-1">Visualização completa dos dados do projeto</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => navigate("/projetos")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
          <Button className="bg-mrt-teal hover:bg-mrt-teal-dark text-white">
            <Edit className="mr-2 h-4 w-4" />
            Editar
          </Button>
        </div>
      </div>

      {/* Project details card with modern design */}
      <Card className="overflow-hidden border-none shadow-md">
        <CardHeader className="bg-gradient-to-r from-mrt-navy to-mrt-teal-dark p-6">
          <CardTitle className="text-white text-2xl font-semibold">Informações do Projeto</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 bg-white">
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2">
                <Tag className="h-4 w-4 text-mrt-teal" />
                <span className="text-sm font-medium text-muted-foreground">ID</span>
              </div>
              <span className="font-semibold text-base">{projetoDetalhes.id}</span>
            </div>
            
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2">
                <Link className="h-4 w-4 text-mrt-teal" />
                <span className="text-sm font-medium text-muted-foreground">Tramo</span>
              </div>
              <span className="font-semibold text-base">{projetoDetalhes.tramo}</span>
            </div>
            
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2">
                <Building className="h-4 w-4 text-mrt-teal" />
                <span className="text-sm font-medium text-muted-foreground">Fabricante</span>
              </div>
              <span className="font-semibold text-base">{projetoDetalhes.fabricante}</span>
            </div>
            
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-mrt-teal" />
                <span className="text-sm font-medium text-muted-foreground">Executor</span>
              </div>
              <span className="font-semibold text-base">{projetoDetalhes.executor}</span>
            </div>
            
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2">
                <Cube className="h-4 w-4 text-mrt-teal" />
                <span className="text-sm font-medium text-muted-foreground">Estrutura</span>
              </div>
              <span className="font-semibold text-base">{projetoDetalhes.estrutura}</span>
            </div>
            
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2">
                <FileText className="h-4 w-4 text-mrt-teal" />
                <span className="text-sm font-medium text-muted-foreground">Tipo</span>
              </div>
              <span className="font-semibold text-base">{projetoDetalhes.tipo}</span>
            </div>
            
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2">
                <ArrowDownToLine className="h-4 w-4 text-mrt-teal" />
                <span className="text-sm font-medium text-muted-foreground">Cota de Início</span>
              </div>
              <span className="font-semibold text-base">{projetoDetalhes.cotaInicio}</span>
            </div>
            
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2">
                <ArrowUpToLine className="h-4 w-4 text-mrt-teal" />
                <span className="text-sm font-medium text-muted-foreground">Cota de Fim</span>
              </div>
              <span className="font-semibold text-base">{projetoDetalhes.cotaFim}</span>
            </div>
            
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2">
                <Ruler className="h-4 w-4 text-mrt-teal" />
                <span className="text-sm font-medium text-muted-foreground">Comprimento</span>
              </div>
              <span className="font-semibold text-base">{projetoDetalhes.comprimento}</span>
            </div>
          </div>
          
          <Separator />
          
          <div className="p-6">
            <h3 className="text-lg font-medium mb-3">Descrição</h3>
            <p className="text-muted-foreground">{projetoDetalhes.descricao}</p>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for anomalies, defects, and analysis */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="anomalias">Anomalias</TabsTrigger>
          <TabsTrigger value="defeitos">Defeitos</TabsTrigger>
          <TabsTrigger value="analise">Análise de Anomalias e Defeitos</TabsTrigger>
        </TabsList>

        <TabsContent value="anomalias" className="space-y-6">
          <Card>
            <CardContent className="p-0">
              <div className="table-container">
                <Table>
                  <TableHeader className="bg-gray-50">
                    <TableRow>
                      <TableHead>Id</TableHead>
                      <TableHead>Id do Arame</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Camada</TableHead>
                      <TableHead>Face</TableHead>
                      <TableHead>Armadura</TableHead>
                      <TableHead>Posição Inicial</TableHead>
                      <TableHead>Posição Final</TableHead>
                      <TableHead className="text-right">Imagem</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {anomalias.map((anomalia, index) => (
                      <TableRow key={index} className="border-b hover:bg-muted/30">
                        <TableCell className="font-medium">{anomalia.id}</TableCell>
                        <TableCell>{anomalia.idArame}</TableCell>
                        <TableCell>{anomalia.tipo}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="font-normal">
                            {anomalia.camada}
                          </Badge>
                        </TableCell>
                        <TableCell>{anomalia.face}</TableCell>
                        <TableCell>{anomalia.armadura}</TableCell>
                        <TableCell>{anomalia.posicaoInicial}</TableCell>
                        <TableCell>{anomalia.posicaoFinal}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="defeitos">
          <Card>
            <CardContent className="p-6">
              <div className="text-center py-10">
                <h3 className="text-lg font-medium mb-2">Sem defeitos registrados</h3>
                <p className="text-muted-foreground">Não foram encontrados defeitos para este projeto.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analise">
          <Card>
            <CardContent className="p-6">
              <div className="text-center py-10">
                <h3 className="text-lg font-medium mb-2">Análise não disponível</h3>
                <p className="text-muted-foreground">A análise de anomalias e defeitos não está disponível para este projeto.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProjetoDetalhes;
