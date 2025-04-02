
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Building2, 
  CheckCircle, 
  ChevronLeft,
  FileBadge, 
  Info, 
  Tag 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const NovoFabricante = () => {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("");
  const [descricao, setDescricao] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulando envio para backend
    setTimeout(() => {
      toast.success("Fabricante cadastrado com sucesso!");
      setIsSubmitting(false);
      navigate("/tabelas");
    }, 1000);
  };

  return (
    <div className="space-y-6 pb-8 animate-fade-in">
      {/* Breadcrumb navigation */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/tabelas">Tabelas Básicas</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/fabricantes/novo">Novo Fabricante</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header with title and back button */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Novo Fabricante</h1>
          <p className="text-muted-foreground mt-1">Cadastre um novo fabricante no sistema</p>
        </div>
        <Button 
          variant="outline" 
          onClick={() => navigate("/tabelas")}
          className="flex items-center gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Voltar
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Form Card */}
        <Card className="md:col-span-2 shadow-md border-none">
          <CardHeader className="bg-gradient-to-r from-mrt-teal to-mrt-teal-light pb-8">
            <CardTitle className="text-white flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Dados do Fabricante
            </CardTitle>
            <CardDescription className="text-white/80">
              Preencha os dados para cadastrar um novo fabricante
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nome" className="text-base">
                    Nome <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="nome"
                    placeholder="Nome do fabricante"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="categoria" className="text-base">
                    Categoria <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="categoria"
                    placeholder="Categoria ou setor do fabricante"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    required
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descricao" className="text-base">
                    Descrição
                  </Label>
                  <Textarea
                    id="descricao"
                    placeholder="Descrição ou informações adicionais sobre o fabricante"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    className="min-h-[120px] resize-none"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button 
                  type="submit" 
                  disabled={isSubmitting || !nome || !categoria}
                  className="bg-mrt-teal hover:bg-mrt-teal-dark text-white min-w-[150px]"
                >
                  {isSubmitting ? "Salvando..." : "Salvar Fabricante"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Helpful Information Card */}
        <Card className="bg-gray-50 border-none shadow-sm h-fit">
          <CardHeader>
            <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
              <Info className="h-5 w-5 text-mrt-teal" />
              Informações Úteis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-white p-4 border border-gray-100">
              <h3 className="font-medium text-gray-800 flex items-center gap-2 mb-2">
                <Tag className="h-4 w-4 text-mrt-teal" />
                Categorias Comuns
              </h3>
              <ul className="text-sm text-gray-600 space-y-1 ml-6 list-disc">
                <li>Aeronáutica</li>
                <li>Eletrônicos</li>
                <li>Automação</li>
                <li>Hidráulica</li>
                <li>Equipamentos Industriais</li>
              </ul>
            </div>

            <div className="rounded-lg bg-white p-4 border border-gray-100">
              <h3 className="font-medium text-gray-800 flex items-center gap-2 mb-2">
                <FileBadge className="h-4 w-4 text-mrt-teal" />
                Dados Necessários
              </h3>
              <p className="text-sm text-gray-600">
                Os campos marcados com <span className="text-red-500">*</span> são obrigatórios para
                o cadastro. Certifique-se de que todas as informações estão corretas antes de salvar.
              </p>
            </div>

            <div className="rounded-lg bg-white p-4 border border-gray-100">
              <h3 className="font-medium text-gray-800 flex items-center gap-2 mb-2">
                <CheckCircle className="h-4 w-4 text-mrt-teal" />
                Boas Práticas
              </h3>
              <p className="text-sm text-gray-600">
                Use nomes completos e evite abreviações. Adicione uma descrição detalhada para facilitar
                a identificação do fabricante posteriormente.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NovoFabricante;
