import { MessageCircle, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";
import { WHATSAPP_URL } from "@/lib/whatsapp";

export const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-card to-accent/10" />
      <div className="absolute inset-0 bg-grid opacity-20" />
      
      {/* Glowing orbs */}
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-[100px] -translate-y-1/2" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 transition-all duration-700 ${isVisible ? animationVariants.visible : animationVariants.scale}`}>
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Atendimento em horário comercial</span>
          </div>

          <h2 className={`font-display font-bold text-3xl md:text-5xl lg:text-6xl mb-6 transition-all duration-700 delay-100 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
            Pronto para{" "}
            <span className="gradient-text">Transformar</span>
            <br />
            sua Presença Digital?
          </h2>

          <p className={`text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 transition-all duration-700 delay-200 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
            Solicite um orçamento gratuito e descubra como podemos impulsionar o crescimento da sua marca com soluções digitais inovadoras.
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${isVisible ? animationVariants.visible : animationVariants.scale}`}>
            <Button variant="hero" size="xl" asChild>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" />
                Falar no WhatsApp
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
          </div>

          {/* Trust badges */}
          <div className={`flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-border/30 transition-all duration-700 delay-400 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
            <div className="flex items-center gap-2 text-muted-foreground">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">Orçamento Gratuito</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">Atendimento Personalizado</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">Soluções Sob Medida</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
