import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParticleBackground } from "@/components/ParticleBackground";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { useCounterAnimation } from "@/hooks/useCounterAnimation";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import heroBg from "@/assets/hero-services-bg.jpg";

const typingTexts = ["Soluções Digitais", "Experiências Únicas", "Resultados Reais", "Inovação com IA"];

export const HeroSection = () => {
  const typedText = useTypingAnimation(typingTexts, 80, 40, 2500);
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation({ threshold: 0.5 });
  
  const yearsCount = useCounterAnimation(10, statsVisible, 2000);
  const projectsCount = useCounterAnimation(200, statsVisible, 2000);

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
          <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Transformamos{" "}
            <span className="gradient-text">Ideias</span>
            <br />
            em{" "}
            <span className="gradient-text inline-block min-w-[280px] md:min-w-[400px]">
              {typedText}
              <span className="animate-pulse text-primary">|</span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Web Design inovador e lojas virtuais que conectam sua marca ao público certo. 
            Combinamos design impactante com tecnologia de ponta e IA para resultados extraordinários.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button variant="hero" size="xl" className="group" asChild>
              <a href="https://wa.me/5551981772612" target="_blank" rel="noopener noreferrer">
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

          {/* Stats */}
          <div ref={statsRef} className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-border/30 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-center group cursor-default">
              <div className="font-display font-bold text-3xl md:text-4xl text-primary group-hover:scale-110 transition-transform">
                {yearsCount}+
              </div>
              <div className="text-sm text-muted-foreground mt-1">Anos de Experiência</div>
            </div>
            <div className="text-center group cursor-default">
              <div className="font-display font-bold text-3xl md:text-4xl text-primary group-hover:scale-110 transition-transform">
                {projectsCount}+
              </div>
              <div className="text-sm text-muted-foreground mt-1">Projetos Entregues</div>
            </div>
            <div className="text-center group cursor-default">
              <div className="font-display font-bold text-3xl md:text-4xl text-primary group-hover:scale-110 transition-transform">24/7</div>
              <div className="text-sm text-muted-foreground mt-1">Suporte Disponível</div>
            </div>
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
