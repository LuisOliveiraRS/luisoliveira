import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParticleBackground } from "@/components/ParticleBackground";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import heroBg from "@/assets/hero-services-bg.jpg";

export const HeroSection = () => {

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Particle Background */}
      <ParticleBackground />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in hover:scale-105 transition-transform cursor-default">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Soluções Digitais com Inteligência Artificial</span>
          </div>

          {/* Main heading */}
          <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-6xl mb-6 leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Criação de <span className="gradient-text">Sites e Lojas Virtuais</span>
            <br />
            em São Leopoldo e Vale do Sinos
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Web Design inovador e lojas virtuais que conectam sua marca ao público certo. 
            Combinamos design impactante com tecnologia de ponta e IA para resultados extraordinários.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button variant="hero" size="xl" className="group" asChild>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Solicite um Orçamento
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="glass" size="xl" className="group" asChild>
              <a href="#servicos">
                Conheça Nossos Serviços
              </a>
            </Button>
          </div>

          {/* Informações de atendimento */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-8 border-t border-border/30 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-center text-sm text-muted-foreground">Atendimento em horário comercial</div>
            <div className="text-center text-sm text-muted-foreground">Orçamento pelo WhatsApp</div>
            <div className="text-center text-sm text-muted-foreground">São Leopoldo · Vale do Sinos · Litoral</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce cursor-pointer hover:text-primary transition-colors">
        <span className="text-xs text-muted-foreground">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2 hover:border-primary/50 transition-colors">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};
