import { Sparkles, Zap, TrendingUp, Bot, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import claudeLogo from "@/assets/claude-code-logo.png";

const stats = [
  { value: "+87%", label: "Produtividade", icon: TrendingUp },
  { value: "−63%", label: "Tempo de Processos", icon: Zap },
  { value: "+45%", label: "Conversão", icon: Sparkles },
];

const capabilities = [
  "Automação inteligente de processos",
  "Integração com sua stack atual",
  "Agentes de IA personalizados",
  "Código limpo, auditável e escalável",
];

export const ClaudeCodeSection = () => {
  return (
    <section id="claude-code" className="relative py-24 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/40 to-background" />
      <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-10 right-10 w-80 h-80 bg-accent/15 blur-[100px] rounded-full pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-5">
            <Bot className="w-3.5 h-3.5" />
            Tecnologia que gera resultados
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-5">
            Tecnologia e <span className="gradient-text">IA</span> para fazer seu{" "}
            <span className="gradient-text">negócio evoluir</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Além dos serviços tradicionais de criação digital, também ajudo empresas com{" "}
            <strong className="text-foreground">IA</strong> e{" "}
            <strong className="text-primary">Claude Code</strong> para automatizar processos,
            aumentar a produtividade e gerar melhores resultados.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12">
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="group relative rounded-2xl bg-gradient-to-br from-card to-secondary/40 border border-border/60 p-6 text-center hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <Icon className="w-6 h-6 text-primary mx-auto mb-3" />
              <div className="font-display font-bold text-4xl md:text-5xl gradient-text mb-1">
                {value}
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </div>

        {/* Claude Code highlight card */}
        <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border-2 border-primary/40 bg-gradient-to-br from-card via-background to-card shadow-2xl shadow-primary/20">
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/25 blur-[100px] rounded-full" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-accent/20 blur-[100px] rounded-full" />

          <div className="relative grid md:grid-cols-[auto,1fr] gap-8 p-8 md:p-12 items-center">
            {/* Logo */}
            <div className="flex justify-center md:justify-start">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full animate-pulse-glow" />
                <img
                  src={claudeLogo}
                  alt="Claude Code logo"
                  width={160}
                  height={160}
                  loading="lazy"
                  className="relative w-32 h-32 md:w-40 md:h-40 object-contain animate-float"
                />
              </div>
            </div>

            {/* Content */}
            <div className="text-center md:text-left">
              <div className="font-display font-bold text-3xl md:text-4xl mb-2">
                <span className="gradient-text">Claude Code</span>
              </div>
              <p className="text-lg text-foreground/90 mb-1">
                IA que entende. Código que transforma.
              </p>
              <p className="text-primary font-semibold text-lg mb-5">
                Mais produtividade. Melhores resultados.
              </p>

              <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-2 mb-6">
                {capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2 text-sm text-foreground/85">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <Button variant="hero" size="lg" asChild>
                <a
                  href="https://wa.me/5551981772612?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20automa%C3%A7%C3%A3o%20com%20Claude%20Code%20e%20IA."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quero automatizar meu negócio
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
