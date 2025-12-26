import { Calendar, Clock, ArrowRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";

const articles = [
  {
    id: 1,
    slug: "como-a-inteligencia-artificial-esta-transformando-o-web-design-em-2024",
    title: "Como a Inteligência Artificial está Transformando o Web Design em 2024",
    excerpt: "Descubra como ferramentas de IA estão revolucionando a criação de interfaces e experiências digitais únicas.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    category: "Inteligência Artificial",
    author: "Luis Oliveira",
    date: "15 Dez 2024",
    readTime: "5 min",
  },
  {
    id: 2,
    slug: "10-tendencias-de-ux-ui-que-dominarao-2025",
    title: "10 Tendências de UX/UI que Dominarão 2025",
    excerpt: "As principais tendências de design que você precisa conhecer para criar experiências memoráveis.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
    category: "Design",
    author: "Luis Oliveira",
    date: "12 Dez 2024",
    readTime: "7 min",
  },
  {
    id: 3,
    slug: "otimizacao-de-performance-o-segredo-dos-sites-que-convertem",
    title: "Otimização de Performance: O Segredo dos Sites que Convertem",
    excerpt: "Aprenda técnicas avançadas para criar sites ultrarrápidos que melhoram conversão e SEO.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    category: "Tecnologia",
    author: "Luis Oliveira",
    date: "10 Dez 2024",
    readTime: "6 min",
  },
  {
    id: 4,
    slug: "chatgpt-para-desenvolvedores-guia-pratico-de-produtividade",
    title: "ChatGPT para Desenvolvedores: Guia Prático de Produtividade",
    excerpt: "Como usar o ChatGPT para acelerar seu fluxo de trabalho e escrever código mais eficiente.",
    image: "https://images.unsplash.com/photo-1684163762230-5fa8a1d6e6e5?w=600&h=400&fit=crop",
    category: "Inteligência Artificial",
    author: "Luis Oliveira",
    date: "8 Dez 2024",
    readTime: "8 min",
  },
  {
    id: 5,
    slug: "design-system-por-que-sua-empresa-precisa-de-um",
    title: "Design System: Por que sua Empresa Precisa de Um",
    excerpt: "Entenda como um design system pode acelerar o desenvolvimento e garantir consistência visual.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop",
    category: "Design",
    author: "Luis Oliveira",
    date: "5 Dez 2024",
    readTime: "5 min",
  },
  {
    id: 6,
    slug: "edge-computing-e-o-futuro-das-aplicacoes-web",
    title: "Edge Computing e o Futuro das Aplicações Web",
    excerpt: "Como a computação de borda está mudando a forma como construímos aplicações modernas.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    category: "Tecnologia",
    author: "Luis Oliveira",
    date: "1 Dez 2024",
    readTime: "6 min",
  },
];

const categories = ["Todos", "Inteligência Artificial", "Design", "Tecnologia"];

export const BlogSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="blog" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />

      {/* Glow effects */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Blog</span>
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mt-4 mb-6">
            Insights &{" "}
            <span className="gradient-text">Tendências</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Artigos sobre tecnologia, design e inovação para manter você atualizado
            com as últimas tendências do mercado digital.
          </p>
        </div>

        {/* Category filter */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 delay-100 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          {categories.map((category, idx) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                idx === 0
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <article
              key={article.id}
              className={`group relative rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 ${
                isVisible ? animationVariants.visible : animationVariants.fadeUp
              }`}
              style={{ transitionDelay: `${(index + 2) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

                {/* Category badge */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium bg-primary/90 text-primary-foreground backdrop-blur-sm">
                  {article.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>

                <Link to={`/blog/${article.slug}`}>
                  <h3 className="font-display font-bold text-lg mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                </Link>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {article.excerpt}
                </p>

                {/* Author & Link */}
                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <User className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-sm text-muted-foreground">{article.author}</span>
                  </div>

                  <Link 
                    to={`/blog/${article.slug}`}
                    className="flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all"
                  >
                    Ler mais
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className={`mt-16 text-center transition-all duration-700 delay-500 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          <Button variant="hero" size="lg">
            Ver todos os artigos
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};
