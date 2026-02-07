import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Rocket, TrendingUp, Target, Zap, X } from "lucide-react";

const EXTERNAL_URL = "https://graus360.lovable.app/";
const STORAGE_KEY = "welcome-popup-variant";

function getVariant(): "dark" | "light" {
  const last = localStorage.getItem(STORAGE_KEY);
  const next = last === "dark" ? "light" : "dark";
  localStorage.setItem(STORAGE_KEY, next);
  return next;
}

export const WelcomePopup = () => {
  const [open, setOpen] = useState(true);
  const [variant] = useState(getVariant);

  const isLight = variant === "light";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg p-0 overflow-hidden border-primary/20 bg-transparent shadow-2xl shadow-primary/20">
        <div
          className={`relative border rounded-lg overflow-hidden ${
            isLight
              ? "bg-gradient-to-br from-white via-slate-50 to-white border-slate-200"
              : "bg-gradient-to-br from-background via-card to-background border-border/50"
          }`}
        >
          {/* Glow effects */}
          <div
            className={`absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 blur-[80px] rounded-full ${
              isLight ? "bg-primary/10" : "bg-primary/20"
            }`}
          />
          <div
            className={`absolute bottom-0 right-0 w-48 h-48 blur-[60px] rounded-full ${
              isLight ? "bg-accent/8" : "bg-accent/15"
            }`}
          />

          {/* Close button */}
          <button
            onClick={() => setOpen(false)}
            className={`absolute right-3 top-3 z-10 rounded-full p-1.5 backdrop-blur-sm border transition-colors ${
              isLight
                ? "bg-slate-100/80 border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-200"
                : "bg-secondary/60 border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            <X className="h-4 w-4" />
          </button>

          {/* Content */}
          <div className="relative z-[1] p-8 pt-10 text-center space-y-6">
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
                isLight
                  ? "bg-primary/8 border border-primary/15 text-primary"
                  : "bg-primary/10 border border-primary/20 text-primary"
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              Novo Método Exclusivo
            </div>

            {/* Title */}
            <DialogTitle
              className={`text-2xl sm:text-3xl font-display font-bold leading-tight ${
                isLight ? "text-slate-900" : ""
              }`}
            >
              Método{" "}
              <span className="gradient-text">Estrutura 360™</span>
            </DialogTitle>

            <p
              className={`text-sm sm:text-base max-w-sm mx-auto leading-relaxed ${
                isLight ? "text-slate-600" : "text-muted-foreground"
              }`}
            >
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
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border ${
                    isLight
                      ? "bg-slate-50 border-slate-200/60"
                      : "bg-secondary/40 border-border/30"
                  }`}
                >
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <span
                    className={`text-xs font-medium ${
                      isLight ? "text-slate-600" : "text-muted-foreground"
                    }`}
                  >
                    {label}
                  </span>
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
              className={`text-xs transition-colors ${
                isLight
                  ? "text-slate-500 hover:text-slate-800"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Continuar navegando no site
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
