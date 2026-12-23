import { Globe, Palette, Share2, Megaphone, ShoppingCart, Code, ArrowRight, Check, Clock, Users, Award, Zap, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { WHATSAPP_MESSAGES, WHATSAPP_URL, whatsappUrl } from "@/lib/whatsapp";

const services = [
  {
    id: "web-design",
    icon: Globe,
    title: "Web Design",
    subtitle: "Criação e Customização",
    description: "Sites modernos, responsivos e fáceis de navegar, personalizados de acordo com a identidade da sua marca.",
    longDescription: "Desenvolvemos websites que não apenas impressionam visualmente, mas também convertem visitantes em clientes. Nossa abordagem combina design centrado no usuário com as melhores práticas de SEO e performance, garantindo que seu site seja encontrado e proporcione uma experiência excepcional em qualquer dispositivo.",
    features: ["Design Responsivo", "SEO Otimizado", "Alta Performance", "UX/UI Profissional", "Hospedagem Incluída", "SSL Gratuito", "Painel de Gestão", "Suporte pós-entrega"],
    gradient: "from-primary to-cyan-500",
    price: "Sob Consulta",
    timeline: "7-15 dias",
    deliverables: ["Site responsivo completo", "Otimização para buscadores", "Integração com analytics", "Treinamento de uso"],
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce",
    subtitle: "Lojas Virtuais",
    description: "Plataformas de vendas online completas com gestão de produtos, pagamentos e entregas integrados.",
    longDescription: "Criamos lojas virtuais completas que transformam visitantes em compradores. Integramos os principais meios de pagamento do Brasil, calculadoras de frete e sistemas de gestão de estoque, proporcionando uma operação fluida desde o primeiro dia.",
    features: ["Carrinho Inteligente", "Múltiplos Pagamentos", "Gestão de Estoque", "Dashboard Admin", "Cálculo de Frete", "Cupons de Desconto", "Relatórios de Vendas", "Integração com Marketplaces"],
    gradient: "from-cyan-500 to-blue-500",
    price: "Sob Consulta",
    timeline: "15-30 dias",
    deliverables: ["Loja virtual completa", "Integração de pagamentos", "Sistema de gestão", "Treinamento operacional"],
  },
  {
    id: "branding",
    icon: Palette,
    title: "Branding",
    subtitle: "Identidade Visual",
    description: "Criamos uma identidade de marca consistente e atraente que conecta sua empresa ao público-alvo.",
    longDescription: "Sua marca é mais do que um logo - é a promessa que você faz aos seus clientes. Desenvolvemos identidades visuais completas que comunicam seus valores, diferenciam você da concorrência e criam conexões emocionais duradouras com seu público.",
    features: ["Logo Design", "Manual de Marca", "Papelaria Completa", "Aplicações Digitais", "Paleta de Cores", "Tipografia", "Ícones e Elementos", "Mockups de Aplicação"],
    gradient: "from-blue-500 to-violet-500",
    price: "Sob Consulta",
    timeline: "5-10 dias",
    deliverables: ["Logo em múltiplos formatos", "Manual de identidade", "Papelaria básica", "Arquivos editáveis"],
  },
  {
    id: "redes-sociais",
    icon: Share2,
    title: "Redes Sociais",
    subtitle: "Gestão e Conteúdo",
    description: "Estratégias digitais personalizadas para aumentar seu alcance e engajamento nas redes.",
    longDescription: "Gerenciamos suas redes sociais de forma estratégica, criando conteúdo relevante que engaja seu público e fortalece sua marca. Do planejamento à execução, cuidamos de tudo para que você possa focar no seu negócio.",
    features: ["Calendário Editorial", "Design de Posts", "Stories e Reels", "Relatórios Mensais", "Monitoramento", "Interação com Seguidores", "Análise de Métricas", "Estratégia de Hashtags"],
    gradient: "from-violet-500 to-accent",
    price: "Sob Consulta",
    timeline: "Contínuo",
    deliverables: ["12-20 posts/mês", "Stories diários", "Relatório mensal", "Reunião de alinhamento"],
  },
  {
    id: "marketing-digital",
    icon: Megaphone,
    title: "Marketing Digital",
    subtitle: "Campanhas Eficazes",
    description: "Campanhas de marketing para gerar crescimento, engajamento e conversões para seu negócio.",
    longDescription: "Desenvolvemos campanhas de marketing digital orientadas a resultados. Utilizamos dados e análises para otimizar cada investimento, garantindo o melhor retorno possível sobre seu orçamento de marketing.",
    features: ["Google Ads", "Meta Ads", "E-mail Marketing", "Remarketing", "Landing Pages", "A/B Testing", "Automação", "Análise de ROI"],
    gradient: "from-accent to-orange-500",
    price: "Sob Consulta",
    timeline: "Contínuo",
    deliverables: ["Gestão de campanhas", "Relatórios semanais", "Otimização contínua", "Consultoria estratégica"],
  },
  {
    id: "sistemas-web",
    icon: Code,
    title: "Sistemas Web",
    subtitle: "Desenvolvimento Custom",
    description: "Sistemas personalizados para automatizar processos e aumentar a eficiência do seu negócio.",
    longDescription: "Desenvolvemos sistemas sob medida que automatizam processos, aumentam a produtividade e reduzem custos operacionais. Da análise de requisitos à implementação, criamos soluções que se adaptam perfeitamente às necessidades do seu negócio.",
    features: ["Painéis Admin", "Integrações API", "Automações", "Relatórios Custom", "Banco de Dados", "Autenticação Segura", "Backup Automático", "Escalabilidade"],
    gradient: "from-orange-500 to-primary",
    price: "Sob consulta",
    timeline: "30-90 dias",
    deliverables: ["Sistema personalizado", "Documentação técnica", "Treinamento de equipe", "Suporte pós-entrega"],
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

const benefits = [
  { icon: Clock, title: "Entrega Rápida", description: "Prazos claros e respeitados em todos os projetos" },
  { icon: Users, title: "Suporte Dedicado", description: "Atendimento personalizado durante e após o projeto" },
  { icon: Award, title: "Qualidade Premium", description: "Padrões elevados em cada entrega" },
  { icon: Zap, title: "Tecnologia Atual", description: "Ferramentas e técnicas mais modernas do mercado" },
];

const Services = () => {
  return (
    <>
      <Header />

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-[150px] opacity-50" />

          <div className="container mx-auto px-6 relative z-10">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">Serviços</span>
            </nav>

            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm text-muted-foreground">Soluções Completas</span>
              </span>
              <h1 className="font-display font-bold text-4xl md:text-6xl mb-6">
                Nossos <span className="gradient-text">Serviços</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Oferecemos soluções digitais completas para transformar sua presença online. 
                Do conceito à execução, cuidamos de cada detalhe para entregar resultados excepcionais.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Bar */}
        <section className="py-8 border-y border-border/50 bg-card/30">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">{benefit.title}</h3>
                    <p className="text-xs text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="space-y-24">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  id={service.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <span className="text-primary font-medium text-sm">{service.subtitle}</span>
                    <h2 className="font-display font-bold text-3xl md:text-4xl mt-2 mb-4">{service.title}</h2>
                    
                    <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                      {service.longDescription}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-8">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm text-foreground/80">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-6 mb-8">
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Prazo: {service.timeline}</span>
                      </div>
                      <div className="text-xl font-display font-bold text-primary">
                        {service.price}
                      </div>
                    </div>

                    <Button variant="glow" size="lg" asChild>
                      <a href={whatsappUrl(serviceMessages[service.title])} target="_blank" rel="noopener noreferrer">
                        Solicitar Orçamento
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </a>
                    </Button>
                  </div>

                  {/* Card Visual */}
                  <div className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-10 rounded-3xl blur-3xl`} />
                    <div className="relative bg-card/80 backdrop-blur-sm rounded-3xl border border-border/50 p-8 shadow-2xl">
                      <h3 className="font-display font-semibold text-lg mb-6 text-foreground/80">O que você recebe:</h3>
                      <div className="space-y-4">
                        {service.deliverables.map((item, i) => (
                          <div key={item} className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white font-bold text-sm`}>
                              {i + 1}
                            </div>
                            <span className="text-foreground">{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 pt-6 border-t border-border/50">
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground text-sm">Orçamento</span>
                          <span className="font-display font-bold text-xl text-foreground">{service.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[200px]" />

          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-6">
              Pronto para <span className="gradient-text">Começar</span>?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Entre em contato conosco e descubra como podemos ajudar a transformar sua presença digital. 
              Orçamento sem compromisso!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="lg" asChild>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Falar no WhatsApp
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="mailto:suporte@luisoliveira.com.br">
                  Enviar E-mail
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Services;
