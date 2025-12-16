import { Star, Quote } from "lucide-react";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";

const testimonials = [
  {
    name: "Mariana Silva",
    role: "CEO, Boutique Fashion",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    content: "A equipe do Luis Oliveira transformou completamente nossa presença online. O novo site aumentou nossas vendas em 150% nos primeiros 3 meses!",
    rating: 5,
  },
  {
    name: "Carlos Eduardo",
    role: "Diretor, Tech Solutions",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    content: "Profissionalismo excepcional! Entregaram nosso sistema web no prazo e com qualidade superior ao esperado. Recomendo fortemente.",
    rating: 5,
  },
  {
    name: "Ana Paula Mendes",
    role: "Fundadora, Wellness Studio",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    content: "O branding que criaram para minha empresa foi incrível. Meus clientes sempre elogiam a identidade visual moderna e elegante.",
    rating: 5,
  },
  {
    name: "Roberto Santos",
    role: "Proprietário, Restaurante Sabor",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    content: "O site e as redes sociais que desenvolveram trouxeram um aumento de 200% nas reservas online. Trabalho impecável!",
    rating: 5,
  },
  {
    name: "Fernanda Costa",
    role: "Gerente, Imobiliária Prime",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
    content: "A plataforma de e-commerce que criaram é intuitiva e nossos clientes adoram a experiência de compra. Excelente investimento!",
    rating: 5,
  },
  {
    name: "Pedro Almeida",
    role: "Diretor de Marketing, StartupX",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    content: "Parceria incrível! Sempre disponíveis, criativos e com soluções que realmente funcionam. O suporte 24/7 faz toda diferença.",
    rating: 5,
  },
];

export const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card via-background to-card" />
      <div className="absolute inset-0 bg-grid opacity-20" />
      
      {/* Glow effects */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/10 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-accent/10 rounded-full blur-[120px] -translate-y-1/2" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm text-muted-foreground">Depoimentos</span>
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mt-4 mb-6">
            O que nossos{" "}
            <span className="gradient-text">Clientes</span> dizem
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Mais de 200 projetos entregues com sucesso. Veja o que alguns de nossos clientes têm a dizer sobre nossa parceria.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`group relative p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 ${
                isVisible ? animationVariants.visible : animationVariants.scale
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Quote icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20 group-hover:text-primary/40 transition-colors" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground/90 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20"
                />
                <div>
                  <h4 className="font-display font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 rounded-2xl glass transition-all duration-700 delay-500 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          <div className="text-center">
            <div className="font-display font-bold text-3xl md:text-4xl text-primary">200+</div>
            <div className="text-sm text-muted-foreground mt-1">Projetos Entregues</div>
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-3xl md:text-4xl text-primary">98%</div>
            <div className="text-sm text-muted-foreground mt-1">Clientes Satisfeitos</div>
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-3xl md:text-4xl text-primary">10+</div>
            <div className="text-sm text-muted-foreground mt-1">Anos de Experiência</div>
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-3xl md:text-4xl text-primary">24/7</div>
            <div className="text-sm text-muted-foreground mt-1">Suporte Disponível</div>
          </div>
        </div>
      </div>
    </section>
  );
};
