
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
import { ArrowLeft, FileText, HelpCircle, Info, CheckCircle2, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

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
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="nome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base">
                        Nome do Projeto *
                        <HoverCard>
                          <HoverCardTrigger asChild>
                            <Info className="h-4 w-4 inline-block ml-2 text-muted-foreground cursor-help" />
                          </HoverCardTrigger>
                          <HoverCardContent className="w-80">
                            <div className="space-y-2">
                              <h4 className="text-sm font-semibold">Nome do Projeto</h4>
                              <p className="text-sm">
                                Escolha um nome descritivo que facilite a identificação entre outros projetos.
                              </p>
                            </div>
                          </HoverCardContent>
                        </HoverCard>
                      </FormLabel>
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

        <div className="col-span-1 space-y-6">
          {/* Timeline Component */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Clock className="h-5 w-5 text-mrt-teal" />
                Ciclo de Vida do Projeto
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative pl-6 border-l border-muted">
                {[
                  { title: "Criação", desc: "Definição inicial e escopo", active: true },
                  { title: "Planejamento", desc: "Desenvolvimento do plano", active: false },
                  { title: "Execução", desc: "Implementação do projeto", active: false },
                  { title: "Monitoramento", desc: "Acompanhamento e controle", active: false },
                  { title: "Encerramento", desc: "Finalização e revisão", active: false }
                ].map((step, i) => (
                  <div key={i} className="mb-5 relative">
                    <div className={`absolute -left-[27px] h-6 w-6 rounded-full ${step.active ? 'bg-mrt-teal text-white' : 'bg-muted border border-border'} flex items-center justify-center`}>
                      {step.active && <CheckCircle2 className="h-4 w-4" />}
                    </div>
                    <h4 className={`text-base ${step.active ? 'font-semibold text-mrt-teal' : 'font-medium text-muted-foreground'}`}>{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* FAQ Accordion */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-mrt-teal" />
                Perguntas Frequentes
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-base font-medium">Como escolher o tipo do projeto?</AccordionTrigger>
                  <AccordionContent>
                    Selecione o tipo que melhor representa a natureza principal do seu projeto, considerando o objetivo final.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-base font-medium">Posso editar depois de criar?</AccordionTrigger>
                  <AccordionContent>
                    Sim, depois de criado, é possível editar todos os detalhes do projeto na página de visualização.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-base font-medium">Quem pode ver meu projeto?</AccordionTrigger>
                  <AccordionContent>
                    Por padrão, apenas você e os colaboradores adicionados terão acesso. Você pode gerenciar as permissões a qualquer momento.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          {/* Stats/Benefits */}
          <Card className="bg-gradient-to-br from-mrt-navy to-mrt-navy-dark text-white">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Users className="h-5 w-5" />
                Benefícios do Gerenciamento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded-full bg-white/20">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-medium">Maior produtividade</h4>
                    <p className="text-sm text-white/80">Aumento de 30% na eficiência da equipe</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded-full bg-white/20">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-medium">Melhor comunicação</h4>
                    <p className="text-sm text-white/80">Redução de falhas de comunicação em 45%</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded-full bg-white/20">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-medium">Controle de recursos</h4>
                    <p className="text-sm text-white/80">Economia média de 20% em custos operacionais</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
