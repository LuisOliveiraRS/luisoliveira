import { ArrowRight, SearchCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/whatsapp";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";

export const DiagnosisSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.15 });

  return (
    <section id="diagnostico" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-card to-accent/10" />
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />

      <div ref={ref} className="container relative z-10 mx-auto px-6">
        <div
          className={`mx-auto max-w-4xl rounded-3xl border border-primary/30 bg-background/60 p-8 text-center shadow-2xl shadow-primary/10 backdrop-blur-sm md:p-12 transition-all duration-700 ${
            isVisible ? animationVariants.visible : animationVariants.fadeUp
          }`}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <SearchCheck className="h-4 w-4" />
            Diagnóstico gratuito
          </div>
          <h2 className="mb-6 font-display text-3xl font-bold leading-tight md:text-5xl">
            Seu site ou Instagram pode{" "}
            <span className="gradient-text">atrair mais clientes</span>
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Quer saber por que seu site ou Instagram não traz clientes? Peça uma análise gratuita no WhatsApp.
          </p>
          <Button variant="hero" size="xl" className="group" asChild>
            <a
              href={whatsappUrl(WHATSAPP_MESSAGES.diagnosis)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Pedir diagnóstico gratuito
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
