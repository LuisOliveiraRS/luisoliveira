import { Bot, Brain, Cpu, Zap, Shield, Rocket, Sparkles, MessageSquare, Image, FileText, Mic, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";
import { WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/whatsapp";

const techFeatures = [
  {
    icon: Bot,
    title: "Chatbots Inteligentes",
    description: "Atendimento automatizado com IA que entende e responde seus clientes em tempo real.",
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

const aiTools = [
  {
    icon: MessageSquare,
    name: "ChatGPT / GPT-4",
    description: "Criação de conteúdo, atendimento e automação de textos.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Sparkles,
    name: "Claude AI",
    description: "Análise avançada de documentos e assistência inteligente.",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: Brain,
    name: "Google Gemini",
    description: "Processamento multimodal de texto, imagem e áudio.",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: Image,
    name: "DALL-E / Midjourney",
    description: "Geração de imagens criativas e arte digital por IA.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Mic,
    name: "Whisper AI",
    description: "Transcrição de áudio e legendagem automática.",
    gradient: "from-rose-500 to-red-500",
  },
  {
    icon: BarChart3,
    name: "Analytics AI",
    description: "Análise preditiva de dados e insights automatizados.",
    gradient: "from-cyan-500 to-blue-500",
  },
];

export const TechSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="tecnologia" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-card" />
      <div className="absolute inset-0 bg-grid opacity-20" />
      
      {/* Accent lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Floating orbs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-accent/10 rounded-full blur-[80px]" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-primary/10 rounded-full blur-[60px]" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Main Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left content */}
          <div className={`transition-all duration-700 ${isVisible ? animationVariants.visible : animationVariants.fadeRight}`}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm text-muted-foreground">Tecnologia & IA</span>
            </span>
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
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-foreground">Automação de marketing e vendas</span>
              </div>
            </div>

            <Button variant="glow" size="lg" asChild>
              <a href={whatsappUrl(WHATSAPP_MESSAGES.automation)} target="_blank" rel="noopener noreferrer">
                Fale sobre seu projeto
              </a>
            </Button>
          </div>

          {/* Right content - Feature grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {techFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className={`p-6 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-all duration-500 group ${
                  isVisible ? animationVariants.visible : animationVariants.fadeLeft
                }`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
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

        {/* AI Tools Section */}
        <div className="pt-16 border-t border-border/30">
          <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
            <h3 className="font-display font-bold text-2xl md:text-4xl mb-4">
              Ferramentas de{" "}
              <span className="gradient-text">IA que Utilizamos</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Trabalhamos com as melhores ferramentas de inteligência artificial do mercado para entregar soluções de ponta.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiTools.map((tool, index) => (
              <div
                key={tool.name}
                className={`group relative p-6 rounded-2xl bg-background/30 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl ${
                  isVisible ? animationVariants.visible : animationVariants.scale
                }`}
                style={{ transitionDelay: `${(index + 7) * 100}ms` }}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                  <tool.icon className="w-7 h-7 text-white" />
                </div>

                <h4 className="font-display font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {tool.name}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {tool.description}
                </p>

                {/* Hover gradient */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${tool.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
