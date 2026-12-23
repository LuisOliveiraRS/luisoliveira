import { ExternalLink, Filter, ArrowRight, ZoomIn, Images, Loader2 } from "lucide-react";
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";
import { Lightbox } from "@/components/Lightbox";
import { WHATSAPP_URL } from "@/lib/whatsapp";

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  images: string[];
  technologies: string[];
  link: string | null;
  featured: boolean;
}

export const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["portfolio-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("portfolio_projects")
        .select("*")
        .order("featured", { ascending: false })
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Project[];
    },
  });

  const categories = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.category && set.add(p.category));
    return ["Todos", ...Array.from(set)];
  }, [projects]);

  const filteredProjects =
    activeCategory === "Todos"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const openLightbox = (project: Project, imageIndex: number = 0) => {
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
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? animationVariants.visible : animationVariants.fadeUp
          }`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Portfólio</span>
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mt-4 mb-6">
            Projetos que <span className="gradient-text">Transformam</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Conheça alguns dos projetos que desenvolvemos e como ajudamos nossos
            clientes a alcançar resultados extraordinários.
          </p>
        </div>

        {/* Filter */}
        {!isLoading && projects.length > 0 && (
          <div
            className={`flex flex-wrap items-center justify-center gap-3 mb-12 transition-all duration-700 delay-100 ${
              isVisible ? animationVariants.visible : animationVariants.fadeUp
            }`}
          >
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
        )}

        {/* Loading / Empty */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : projects.length === 0 ? (
          <p className="text-center text-muted-foreground py-20">
            Nenhum projeto cadastrado ainda.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`group relative rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 ${
                  isVisible ? animationVariants.visible : animationVariants.fadeUp
                }`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                {/* Image with gallery indicator */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium bg-primary/90 text-primary-foreground backdrop-blur-sm">
                    {project.category}
                  </span>

                  {project.images.length > 1 && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full bg-background/80 backdrop-blur-sm text-xs">
                      <Images className="w-3 h-3" />
                      <span>{project.images.length}</span>
                    </div>
                  )}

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
                {project.images.length > 1 && (
                  <div className="flex gap-1 px-4 -mt-6 relative z-10">
                    {project.images.slice(0, 3).map((img, imgIdx) => (
                      <button
                        key={imgIdx}
                        onClick={() => openLightbox(project, imgIdx)}
                        className={`w-12 h-12 rounded-lg overflow-hidden border-2 border-card transition-transform hover:scale-105 ${
                          imgIdx === 0 ? "ring-2 ring-primary" : ""
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="p-6 pt-4">
                  <h3 className="font-display font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 rounded text-xs bg-secondary/50 text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all"
                    >
                      <span>Ver projeto</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div
          className={`mt-16 text-center transition-all duration-700 delay-500 ${
            isVisible ? animationVariants.visible : animationVariants.fadeUp
          }`}
        >
          <p className="text-muted-foreground mb-6">
            Quer ver seu projeto aqui? Vamos conversar sobre suas ideias!
          </p>
          <Button variant="hero" size="lg" asChild>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Iniciar meu projeto
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </div>

      {currentProject && (
        <Lightbox
          images={currentProject.images}
          currentIndex={currentImageIndex}
          isOpen={lightboxOpen}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
          title={currentProject.title}
        />
      )}
    </section>
  );
};
