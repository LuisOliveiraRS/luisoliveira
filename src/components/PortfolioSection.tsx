import { ExternalLink } from "lucide-react";

const clients = [
  {
    name: "N4M Serviços",
    url: "http://n4mservicos.com.br/",
    category: "Website Institucional",
  },
  {
    name: "Muda de Vida",
    url: "http://mudadevida.com.br/",
    category: "Conteúdo Digital",
  },
  {
    name: "UST Industrial",
    url: "http://ust.ind.br/",
    category: "Website Corporativo",
  },
  {
    name: "Farmácia Matéria Prima",
    url: "#",
    category: "E-commerce",
  },
];

export const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card via-background to-card" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Portfólio</span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mt-4 mb-6">
            Clientes que{" "}
            <span className="gradient-text">Confiam</span>
            {" "}em Nós
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Projetos que transformaram a presença digital de nossos clientes.
          </p>
        </div>

        {/* Clients Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clients.map((client, index) => (
            <a
              key={client.name}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-8 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 flex flex-col items-center text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Logo placeholder */}
              <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-secondary to-muted flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="font-display font-bold text-2xl text-primary">
                  {client.name.charAt(0)}
                </span>
              </div>

              <h3 className="font-display font-semibold text-lg mb-1">{client.name}</h3>
              <span className="text-primary text-sm mb-4">{client.category}</span>

              <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors">
                <span className="text-sm">Visitar</span>
                <ExternalLink className="w-4 h-4" />
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </a>
          ))}
        </div>

        {/* Logos marquee */}
        <div className="mt-20 pt-12 border-t border-border/30">
          <p className="text-center text-muted-foreground text-sm mb-8">Marcas que já trabalharam conosco</p>
          <div className="flex items-center justify-center gap-12 flex-wrap opacity-60">
            {clients.map((client) => (
              <div
                key={client.name}
                className="px-6 py-3 rounded-lg bg-secondary/30 text-muted-foreground font-display font-semibold hover:text-foreground hover:bg-secondary/50 transition-all"
              >
                {client.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
