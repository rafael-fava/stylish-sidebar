
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ArrowLeft, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

// Define form schema using Zod
const formSchema = z.object({
  nome: z.string().min(3, { message: "Nome deve ter pelo menos 3 caracteres" }),
  tipo: z.string().min(1, { message: "Selecione um tipo de projeto" }),
  descricao: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function NovoProjeto() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  // Initialize the form
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: "",
      tipo: "",
      descricao: "",
    },
  });

  // Handle form submission
  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success toast
      toast.success("Projeto criado com sucesso!", {
        description: `${data.nome} foi adicionado à sua lista de projetos.`,
      });
      
      // Reset form and navigate back
      form.reset();
      navigate("/projetos");
    } catch (error) {
      toast.error("Erro ao criar projeto", {
        description: "Ocorreu um erro ao tentar criar o projeto. Tente novamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => navigate("/projetos")}
          className="rounded-full h-10 w-10"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Novo Projeto</h1>
          <p className="text-muted-foreground mt-1">Crie um novo projeto preenchendo o formulário abaixo</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-2xl font-bold flex items-center gap-2">
              <FileText className="h-6 w-6 text-mrt-teal" />
              Informações do Projeto
            </CardTitle>
            <CardDescription>
              Preencha as informações abaixo para criar um novo projeto. Os campos marcados com * são obrigatórios.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="nome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base">Nome do Projeto *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Digite o nome do projeto" 
                          {...field} 
                          className="text-base"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="tipo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base">Tipo de Projeto *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="text-base">
                            <SelectValue placeholder="Selecione o tipo de projeto" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="desenvolvimento">Desenvolvimento</SelectItem>
                          <SelectItem value="implantacao">Implantação</SelectItem>
                          <SelectItem value="suporte">Suporte</SelectItem>
                          <SelectItem value="consultoria">Consultoria</SelectItem>
                          <SelectItem value="outro">Outro</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="descricao"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base">Descrição</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Descreva os detalhes do projeto" 
                          className="min-h-[150px] text-base resize-none"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex justify-end gap-3 pt-4">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => navigate("/projetos")}
                  >
                    Cancelar
                  </Button>
                  <Button 
                    type="submit" 
                    className="bg-mrt-teal hover:bg-mrt-teal-dark"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Salvando..." : "Salvar Projeto"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="text-xl">Dicas Úteis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm">
              <div className="p-3 bg-blue-50 rounded-md border border-blue-100">
                <h3 className="font-medium text-blue-800 mb-1">Nome do Projeto</h3>
                <p className="text-blue-700">Escolha um nome claro e descritivo que facilite a identificação do projeto.</p>
              </div>
              
              <div className="p-3 bg-amber-50 rounded-md border border-amber-100">
                <h3 className="font-medium text-amber-800 mb-1">Tipo de Projeto</h3>
                <p className="text-amber-700">Selecione o tipo que melhor se adequa à natureza do seu projeto.</p>
              </div>
              
              <div className="p-3 bg-emerald-50 rounded-md border border-emerald-100">
                <h3 className="font-medium text-emerald-800 mb-1">Descrição</h3>
                <p className="text-emerald-700">Forneça detalhes suficientes para que todos entendam os objetivos do projeto.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
