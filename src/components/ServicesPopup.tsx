import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Globe,
  ShoppingCart,
  Palette,
  Share2,
  Megaphone,
  Code,
  Sparkles,
  Check,
  ArrowRight,
  X,
  BarChart3,
  FileText,
} from "lucide-react";
import claudeLogo from "@/assets/claude-code-logo.png";

const STORAGE_KEY = "services-popup-shown-v2";
const WHATSAPP_URL =
  "https://wa.me/5551981772612?text=Ol%C3%A1!%20Gostaria%20de%20uma%20an%C3%A1lise%20de%20neg%C3%B3cio%20com%20or%C3%A7amento%20e%20saber%20mais%20sobre%20Claude%20Code.";

const services = [
  { icon: Globe, label: "Sites e Landing Pages" },
  { icon: ShoppingCart, label: "E-commerce" },
  { icon: Palette, label: "Branding" },
  { icon: Share2, label: "Automação com IA" },
  { icon: Megaphone, label: "Consultoria Digital" },
  { icon: Code, label: "Soluções Sob Medida" },
];

const benefits = [
  "Análise estratégica do seu negócio",
  "Diagnóstico digital personalizado",
  "Orçamento detalhado e transparente",
  "Plano de ação com IA + Claude Code",
];

export const ServicesPopup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem(STORAGE_KEY, "1");
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden border-primary/40 bg-transparent shadow-2xl shadow-primary/40">
        <div className="relative bg-gradient-to-br from-background via-card to-background border border-border/50 rounded-lg overflow-hidden">
          {/* Glow effects */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[220px] bg-primary/30 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-accent/25 blur-[80px] rounded-full pointer-events-none" />
          <div className="absolute top-1/2 -left-20 w-60 h-60 bg-primary/20 blur-[80px] rounded-full pointer-events-none" />

          {/* Close */}
          <button
            onClick={() => setOpen(false)}
            className="absolute right-3 top-3 z-20 rounded-full p-1.5 bg-secondary/60 backdrop-blur-sm border border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="Fechar"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative z-[1] p-7 sm:p-9 space-y-6">
            {/* Badge */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/40 text-primary text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" />
                Tecnologia que gera resultados
              </div>
            </div>

            {/* Title */}
            <div className="text-center space-y-3">
              <DialogTitle className="text-2xl sm:text-3xl font-display font-bold leading-tight">
                Tecnologia e <span className="gradient-text">IA</span> para fazer seu{" "}
                <span className="gradient-text">negócio evoluir</span>
              </DialogTitle>
              <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
                Receba uma <strong className="text-foreground">análise de negócio personalizada</strong> com{" "}
                <strong className="text-foreground">orçamento incluso</strong>, sem compromisso.
              </p>
            </div>

            {/* Claude Code highlight */}
            <div className="relative rounded-2xl border-2 border-primary/40 bg-gradient-to-br from-primary/10 via-card to-accent/10 p-4 sm:p-5 overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full" />
              <div className="relative flex items-center gap-4">
                <img
                  src={claudeLogo}
                  alt="Claude Code"
                  width={72}
                  height={72}
                  loading="lazy"
                  className="w-14 h-14 sm:w-16 sm:h-16 object-contain flex-shrink-0 animate-pulse-glow"
                />
                <div className="min-w-0">
                  <div className="font-display font-bold text-lg sm:text-xl gradient-text leading-tight">
                    Claude Code
                  </div>
                  <p className="text-xs sm:text-sm text-foreground/85 leading-snug">
                    IA que entende. Código que transforma.
                  </p>
                  <p className="text-xs sm:text-sm text-primary font-semibold">
                    Mais produtividade. Melhores resultados.
                  </p>
                </div>
              </div>
            </div>

            {/* Services grid */}
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground text-center mb-3 font-semibold">
                Principais serviços
              </p>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {services.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary/40 border border-border/40 hover:border-primary/50 hover:bg-secondary/60 transition-all"
                  >
                    <div className="p-2 rounded-lg bg-gradient-to-br from-primary/25 to-accent/25">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-medium text-foreground/85 text-center leading-tight">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="rounded-xl bg-gradient-to-br from-primary/10 via-secondary/30 to-accent/10 border border-primary/25 p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">O que você recebe:</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-x-4 gap-y-2">
                {benefits.map((b) => (
                  <div key={b} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/90 leading-snug">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-3">
              <Button
                variant="hero"
                size="lg"
                className="w-full"
                onClick={() => {
                  window.open(WHATSAPP_URL, "_blank");
                  setOpen(false);
                }}
              >
                <FileText className="h-5 w-5" />
                Solicitar Análise + Orçamento Grátis
                <ArrowRight className="h-4 w-4" />
              </Button>
              <button
                onClick={() => setOpen(false)}
                className="w-full text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Continuar navegando no site
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
