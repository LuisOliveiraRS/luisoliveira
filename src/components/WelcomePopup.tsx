import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Rocket, TrendingUp, Target, Zap, X } from "lucide-react";

const EXTERNAL_URL = "https://exemplo.com/metodo-estrutura-360"; // TODO: substituir pela URL real

export const WelcomePopup = () => {
  const [open, setOpen] = useState(true);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg p-0 overflow-hidden border-primary/20 bg-transparent shadow-2xl shadow-primary/20">
        {/* Background with gradient */}
        <div className="relative bg-gradient-to-br from-background via-card to-background border border-border/50 rounded-lg overflow-hidden">
          {/* Glow effects */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-primary/20 blur-[80px] rounded-full" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-accent/15 blur-[60px] rounded-full" />

          {/* Close button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute right-3 top-3 z-10 rounded-full p-1.5 bg-secondary/60 backdrop-blur-sm border border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Content */}
          <div className="relative z-[1] p-8 pt-10 text-center space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
              <Zap className="h-3.5 w-3.5" />
              Novo Método Exclusivo
            </div>

            {/* Title */}
            <DialogTitle className="text-2xl sm:text-3xl font-display font-bold leading-tight">
              Método{" "}
              <span className="gradient-text">Estrutura 360™</span>
            </DialogTitle>

            <p className="text-muted-foreground text-sm sm:text-base max-w-sm mx-auto leading-relaxed">
              Sistema Comercial Previsível para escalar seu negócio com processos automatizados e resultados mensuráveis.
            </p>

            {/* Features */}
            <div className="grid grid-cols-3 gap-3 py-2">
              {[
                { icon: Target, label: "Estratégia Precisa" },
                { icon: TrendingUp, label: "Vendas Previsíveis" },
                { icon: Rocket, label: "Crescimento Real" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary/40 border border-border/30"
                >
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Button
              variant="hero"
              size="lg"
              className="w-full"
              onClick={() => {
                window.open(EXTERNAL_URL, "_blank");
                setOpen(false);
              }}
            >
              <Rocket className="h-5 w-5" />
              Conhecer o Método Estrutura 360™
            </Button>

            <button
              onClick={() => setOpen(false)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Continuar navegando no site
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
