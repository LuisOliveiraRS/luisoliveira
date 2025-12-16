import { Bot, Brain, Cpu, Zap, Shield, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const techFeatures = [
  {
    icon: Bot,
    title: "Chatbots Inteligentes",
    description: "Atendimento automatizado 24/7 com IA que entende e responde seus clientes em tempo real.",
  },
  {
    icon: Brain,
    title: "Análise Preditiva",
    description: "Algoritmos de machine learning para prever tendências e comportamento do consumidor.",
  },
  {
    icon: Cpu,
    title: "Automação de Processos",
    description: "Workflows automatizados que reduzem tarefas manuais e aumentam a produtividade.",
  },
  {
    icon: Zap,
    title: "Performance Otimizada",
    description: "Sites ultrarrápidos com otimizações inteligentes para melhor experiência do usuário.",
  },
  {
    icon: Shield,
    title: "Segurança Avançada",
    description: "Proteção de dados com as mais recentes tecnologias de cibersegurança.",
  },
  {
    icon: Rocket,
    title: "Deploy Contínuo",
    description: "Atualizações instantâneas e monitoramento em tempo real de suas aplicações.",
  },
];

export const TechSection = () => {
  return (
    <section id="tecnologia" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-card" />
      <div className="absolute inset-0 bg-grid opacity-20" />
      
      {/* Accent lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Floating orbs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-accent/10 rounded-full blur-[80px] animate-float" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-primary/10 rounded-full blur-[60px] animate-float-delayed" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <span className="text-accent font-medium text-sm uppercase tracking-wider">Tecnologia & IA</span>
            <h2 className="font-display font-bold text-3xl md:text-5xl mt-4 mb-6">
              Inovação com{" "}
              <span className="gradient-text">Inteligência Artificial</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Incorporamos as mais recentes tecnologias de IA em nossos projetos para criar 
              soluções digitais que não apenas impressionam visualmente, mas também entregam 
              resultados mensuráveis para o seu negócio.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-foreground">Integração com APIs de IA (GPT, Claude, Gemini)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-foreground">Personalização dinâmica de conteúdo</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-foreground">Análise de dados em tempo real</span>
              </div>
            </div>

            <Button variant="glow" size="lg" asChild>
              <a href="https://wa.me/5551981772612" target="_blank" rel="noopener noreferrer">
                Fale sobre seu projeto
              </a>
            </Button>
          </div>

          {/* Right content - Feature grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {techFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className="p-6 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
