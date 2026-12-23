import { Globe, Palette, Share2, Megaphone, ShoppingCart, Code, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";
import { WHATSAPP_MESSAGES, WHATSAPP_URL, whatsappUrl } from "@/lib/whatsapp";

const services = [
  {
    icon: Globe,
    title: "Web Design",
    subtitle: "Criação e Customização",
    description: "Sites modernos, responsivos e fáceis de navegar, personalizados de acordo com a identidade da sua marca.",
    features: ["Design Responsivo", "SEO Otimizado", "Alta Performance", "UX/UI Profissional"],
    gradient: "from-primary to-cyan-500",
    price: "Sob Consulta",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    subtitle: "Lojas Virtuais",
    description: "Plataformas de vendas online completas com gestão de produtos, pagamentos e entregas integrados.",
    features: ["Carrinho Inteligente", "Múltiplos Pagamentos", "Gestão de Estoque", "Dashboard Admin"],
    gradient: "from-cyan-500 to-blue-500",
    price: "Sob Consulta",
  },
  {
    icon: Palette,
    title: "Branding",
    subtitle: "Identidade Visual",
    description: "Criamos uma identidade de marca consistente e atraente que conecta sua empresa ao público-alvo.",
    features: ["Logo Design", "Manual de Marca", "Papelaria Completa", "Aplicações Digitais"],
    gradient: "from-blue-500 to-violet-500",
    price: "Sob Consulta",
  },
  {
    icon: Share2,
    title: "Redes Sociais",
    subtitle: "Gestão e Conteúdo",
    description: "Estratégias digitais personalizadas para aumentar seu alcance e engajamento nas redes.",
    features: ["Calendário Editorial", "Design de Posts", "Stories e Reels", "Relatórios Mensais"],
    gradient: "from-violet-500 to-accent",
    price: "Sob Consulta",
  },
  {
    icon: Megaphone,
    title: "Marketing Digital",
    subtitle: "Campanhas Eficazes",
    description: "Campanhas de marketing para gerar crescimento, engajamento e conversões para seu negócio.",
    features: ["Google Ads", "Meta Ads", "E-mail Marketing", "Remarketing"],
    gradient: "from-accent to-orange-500",
    price: "Sob Consulta",
  },
  {
    icon: Code,
    title: "Sistemas Web",
    subtitle: "Desenvolvimento Custom",
    description: "Sistemas personalizados para automatizar processos e aumentar a eficiência do seu negócio.",
    features: ["Painéis Admin", "Integrações API", "Automações", "Relatórios Custom"],
    gradient: "from-orange-500 to-primary",
    price: "Sob consulta",
  },
];

const serviceMessages: Record<string, string> = {
  "Web Design": WHATSAPP_MESSAGES.webDesign,
  "E-commerce": WHATSAPP_MESSAGES.ecommerce,
  Branding: WHATSAPP_MESSAGES.branding,
  "Redes Sociais": WHATSAPP_MESSAGES.socialMedia,
  "Marketing Digital": WHATSAPP_MESSAGES.marketing,
  "Sistemas Web": WHATSAPP_MESSAGES.webSystems,
};

export const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="servicos" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      {/* Glow effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[150px]" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Nossos Serviços</span>
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mt-4 mb-6">
            Soluções Digitais{" "}
            <span className="gradient-text">Completas</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Como uma agência de serviço completo, cuidamos de todas as suas necessidades digitais em um só lugar, do conceito à execução.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden ${
                isVisible ? animationVariants.visible : animationVariants.fadeUp
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Top gradient bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${service.gradient}`} />
              
              <div className="p-6">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <div className="mb-4">
                  <h3 className="font-display font-bold text-xl mb-1 group-hover:text-primary transition-colors">{service.title}</h3>
                  <span className="text-primary/80 text-sm font-medium">{service.subtitle}</span>
                </div>

                <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground/80">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                  <span className="text-lg font-display font-semibold text-foreground">{service.price}</span>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary group/btn" asChild>
                    <a href={whatsappUrl(serviceMessages[service.title])} target="_blank" rel="noopener noreferrer">
                      Saiba mais
                      <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </div>
              </div>

              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none`} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-16 text-center transition-all duration-700 delay-500 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          <p className="text-muted-foreground mb-6">
            Não encontrou o que procura? Temos soluções personalizadas para o seu projeto.
          </p>
          <Button variant="hero" size="lg" asChild>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Solicitar Orçamento Personalizado
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
