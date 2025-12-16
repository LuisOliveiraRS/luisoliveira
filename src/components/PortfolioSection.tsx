import { ExternalLink, Filter, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";

const projects = [
  {
    name: "N4M Serviços",
    url: "http://n4mservicos.com.br/",
    category: "Website Institucional",
    description: "Site corporativo moderno com design responsivo e otimização SEO.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    tags: ["Web Design", "SEO", "Responsivo"],
  },
  {
    name: "Muda de Vida",
    url: "http://mudadevida.com.br/",
    category: "Conteúdo Digital",
    description: "Plataforma de conteúdo digital com gestão de posts e integração social.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop",
    tags: ["Blog", "Conteúdo", "Redes Sociais"],
  },
  {
    name: "UST Industrial",
    url: "http://ust.ind.br/",
    category: "Website Corporativo",
    description: "Site industrial com catálogo de produtos e sistema de orçamentos.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    tags: ["Corporativo", "Catálogo", "B2B"],
  },
  {
    name: "Farmácia Matéria Prima",
    url: "#",
    category: "E-commerce",
    description: "Loja virtual completa com gestão de estoque e múltiplos pagamentos.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    tags: ["E-commerce", "Pagamentos", "Estoque"],
  },
  {
    name: "Studio Wellness",
    url: "#",
    category: "Landing Page",
    description: "Landing page de alta conversão para estúdio de bem-estar.",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&h=400&fit=crop",
    tags: ["Landing Page", "Conversão", "Saúde"],
  },
  {
    name: "TechStart Solutions",
    url: "#",
    category: "Sistema Web",
    description: "Dashboard administrativo com relatórios em tempo real e automações.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    tags: ["Dashboard", "Sistema", "Automação"],
  },
];

const categories = ["Todos", "Website Institucional", "E-commerce", "Landing Page", "Sistema Web", "Conteúdo Digital"];

export const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const filteredProjects = activeCategory === "Todos" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card via-background to-card" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[150px]" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Portfólio</span>
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mt-4 mb-6">
            Projetos que{" "}
            <span className="gradient-text">Transformam</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Conheça alguns dos projetos que desenvolvemos e como ajudamos nossos clientes a alcançar resultados extraordinários.
          </p>
        </div>

        {/* Filter */}
        <div className={`flex flex-wrap items-center justify-center gap-3 mb-12 transition-all duration-700 delay-100 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          <Filter className="w-4 h-4 text-muted-foreground" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 ${
                isVisible ? animationVariants.visible : animationVariants.fadeUp
              }`}
              style={{ 
                transitionDelay: `${(index + 2) * 100}ms`,
              }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                
                {/* Category badge */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium bg-primary/90 text-primary-foreground backdrop-blur-sm">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded text-xs bg-secondary/50 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                  <span>Ver projeto</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className={`mt-16 text-center transition-all duration-700 delay-500 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          <p className="text-muted-foreground mb-6">
            Quer ver seu projeto aqui? Vamos conversar sobre suas ideias!
          </p>
          <Button variant="hero" size="lg" asChild>
            <a href="https://wa.me/5551981772612" target="_blank" rel="noopener noreferrer">
              Iniciar meu projeto
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
