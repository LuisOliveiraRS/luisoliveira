import { ExternalLink, Filter, ArrowRight, ZoomIn, Images } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";
import { Lightbox } from "@/components/Lightbox";

const projects = [
  {
    name: "Grundemann",
    url: "https://www.grundemann.com.br",
    category: "Website Institucional",
    description: "Site institucional com presença digital sólida e identidade visual consistente.",
    images: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&h=600&fit=crop",
    ],
    tags: ["Institucional", "Branding", "Responsivo"],
  },
  {
    name: "Aline Toniolo Psicóloga",
    url: "https://www.alinetoniolo.com.br",
    category: "Landing Page",
    description: "Site profissional para psicóloga com foco em conversão e agendamento de consultas.",
    images: [
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop",
    ],
    tags: ["Saúde", "Landing Page", "Profissional"],
  },
  {
    name: "R.WIZE Brasil",
    url: "https://rwize-brasil.lovable.app/",
    category: "Website Corporativo",
    description: "Plataforma corporativa moderna com design inovador e tecnologia de ponta.",
    images: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=600&fit=crop",
    ],
    tags: ["Corporativo", "Inovação", "B2B"],
  },
  {
    name: "Quantum Signals",
    url: "https://quantumsignal.lovable.app/",
    category: "Sistema Web",
    description: "Plataforma de sinais com dashboard em tempo real e análises avançadas.",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    ],
    tags: ["Dashboard", "Trading", "Tempo Real"],
  },
  {
    name: "Lourdes Trindade Corretora",
    url: "https://trindadeimoveis.lovable.app/",
    category: "Website Institucional",
    description: "Site imobiliário com catálogo de imóveis e contato direto via WhatsApp.",
    images: [
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop",
    ],
    tags: ["Imobiliário", "Catálogo", "WhatsApp"],
  },
  {
    name: "N4M Serviços",
    url: "http://n4mservicos.com.br/",
    category: "Website Institucional",
    description: "Site corporativo moderno com design responsivo e otimização SEO.",
    images: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&h=600&fit=crop",
    ],
    tags: ["Web Design", "SEO", "Responsivo"],
  },
  {
    name: "Muda de Vida",
    url: "http://mudadevida.com.br/",
    category: "Conteúdo Digital",
    description: "Plataforma de conteúdo digital com gestão de posts e integração social.",
    images: [
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=600&fit=crop",
    ],
    tags: ["Blog", "Conteúdo", "Redes Sociais"],
  },
  {
    name: "UST Industrial",
    url: "http://ust.ind.br/",
    category: "Website Corporativo",
    description: "Site industrial com catálogo de produtos e sistema de orçamentos.",
    images: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=600&fit=crop",
    ],
    tags: ["Corporativo", "Catálogo", "B2B"],
  },
];

const categories = ["Todos", "Website Institucional", "E-commerce", "Landing Page", "Sistema Web", "Conteúdo Digital", "Website Corporativo"];

export const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<typeof projects[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const filteredProjects = activeCategory === "Todos" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  const openLightbox = (project: typeof projects[0], imageIndex: number = 0) => {
    setCurrentProject(project);
    setCurrentImageIndex(imageIndex);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentProject(null);
  };

  const nextImage = () => {
    if (currentProject) {
      setCurrentImageIndex((prev) => 
        prev === currentProject.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (currentProject) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? currentProject.images.length - 1 : prev - 1
      );
    }
  };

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
            <div
              key={project.name}
              className={`group relative rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 ${
                isVisible ? animationVariants.visible : animationVariants.fadeUp
              }`}
              style={{ 
                transitionDelay: `${(index + 2) * 100}ms`,
              }}
            >
              {/* Image with gallery indicator */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.images[0]}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                
                {/* Category badge */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium bg-primary/90 text-primary-foreground backdrop-blur-sm">
                  {project.category}
                </span>

                {/* Gallery indicator */}
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full bg-background/80 backdrop-blur-sm text-xs">
                  <Images className="w-3 h-3" />
                  <span>{project.images.length}</span>
                </div>

                {/* Lightbox trigger overlay */}
                <button
                  onClick={() => openLightbox(project)}
                  className="absolute inset-0 flex items-center justify-center bg-primary/0 group-hover:bg-primary/20 transition-all duration-300"
                >
                  <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <ZoomIn className="w-4 h-4" />
                    <span className="text-sm font-medium">Ver galeria</span>
                  </span>
                </button>
              </div>

              {/* Thumbnail preview */}
              <div className="flex gap-1 px-4 -mt-6 relative z-10">
                {project.images.slice(0, 3).map((img, imgIdx) => (
                  <button
                    key={imgIdx}
                    onClick={() => openLightbox(project, imgIdx)}
                    className={`w-12 h-12 rounded-lg overflow-hidden border-2 border-card transition-transform hover:scale-105 ${
                      imgIdx === 0 ? "ring-2 ring-primary" : ""
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="p-6 pt-4">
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
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all"
                >
                  <span>Ver projeto</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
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

      {/* Lightbox */}
      {currentProject && (
        <Lightbox
          images={currentProject.images}
          currentIndex={currentImageIndex}
          isOpen={lightboxOpen}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
          title={currentProject.name}
        />
      )}
    </section>
  );
};
