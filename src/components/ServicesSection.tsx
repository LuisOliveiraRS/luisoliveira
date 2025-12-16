import { Globe, Palette, Share2, Megaphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Globe,
    title: "Web Design",
    subtitle: "Criação e Customização",
    description: "Sites modernos, responsivos e fáceis de navegar, personalizados de acordo com a identidade da sua marca. Ideal para empresas que desejam apresentar seus serviços de forma clara e atrativa.",
    features: ["Design Responsivo", "SEO Otimizado", "Alta Performance"],
    gradient: "from-primary to-cyan-500",
  },
  {
    icon: Palette,
    title: "Branding",
    subtitle: "Identidade Visual",
    description: "Criamos uma identidade de marca consistente e atraente, conectando emocionalmente sua empresa ao público-alvo, gerando credibilidade e reconhecimento.",
    features: ["Logo Design", "Manual de Marca", "Papelaria"],
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Share2,
    title: "Redes Sociais",
    subtitle: "Gestão e Conteúdo",
    description: "Estratégias digitais personalizadas para aumentar seu alcance, direcionar tráfego e incentivar o engajamento. Criação de posts criativos e envolventes.",
    features: ["Calendário Editorial", "Design de Posts", "Relatórios"],
    gradient: "from-blue-500 to-accent",
  },
  {
    icon: Megaphone,
    title: "Marketing Digital",
    subtitle: "Campanhas Eficazes",
    description: "Campanhas de marketing eficazes para gerar crescimento. Estratégias de marca personalizadas para impulsionar o engajamento e conversões.",
    features: ["Google Ads", "Meta Ads", "E-mail Marketing"],
    gradient: "from-accent to-primary",
  },
];

export const ServicesSection = () => {
  return (
    <section id="servicos" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Nossos Serviços</span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mt-4 mb-6">
            Soluções Digitais{" "}
            <span className="gradient-text">Completas</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Como uma agência de serviço completo, cuidamos de todas as suas necessidades digitais em um só lugar.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative p-8 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <div className="mb-6">
                <h3 className="font-display font-bold text-2xl mb-1">{service.title}</h3>
                <span className="text-primary text-sm font-medium">{service.subtitle}</span>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-6">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-foreground"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <Button variant="ghost" className="group/btn text-primary hover:text-primary p-0" asChild>
                <a href="https://wa.me/5551981772612" target="_blank" rel="noopener noreferrer">
                  Saiba mais
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </Button>

              {/* Hover gradient */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
