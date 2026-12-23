import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";
import { Users, Target, Award, Heart, Lightbulb, Rocket, Calendar, MapPin, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCounterAnimation } from "@/hooks/useCounterAnimation";
import { WHATSAPP_URL } from "@/lib/whatsapp";

const timeline = [
  {
    year: "2014",
    title: "O Início",
    description: "Luis Oliveira inicia sua jornada no mundo digital, criando os primeiros websites para pequenos negócios locais.",
  },
  {
    year: "2016",
    title: "Expansão de Serviços",
    description: "Ampliação do portfólio com e-commerce e marketing digital, atendendo clientes em todo o Rio Grande do Sul.",
  },
  {
    year: "2018",
    title: "Especialização em UX/UI",
    description: "Foco em experiência do usuário e design de interfaces, elevando a qualidade dos projetos entregues.",
  },
  {
    year: "2020",
    title: "Transformação Digital",
    description: "Auxílio a dezenas de empresas na transição para o digital durante a pandemia, com soluções rápidas e eficientes.",
  },
  {
    year: "2023",
    title: "Integração com IA",
    description: "Incorporação de inteligência artificial nos processos de desenvolvimento, oferecendo soluções mais inteligentes.",
  },
  {
    year: "2024",
    title: "Inovação Contínua",
    description: "Lançamento de novas soluções com IA generativa e automação, liderando a transformação digital no sul do Brasil.",
  },
  {
    year: "2025",
    title: "IA Avançada & Agentes",
    description: "Desenvolvimento de agentes de IA autônomos e integração de modelos multimodais, revolucionando a interação digital dos nossos clientes.",
  },
  {
    year: "2026",
    title: "Liderança em IA & Automação",
    description: "Consolidação como referência em soluções inteligentes no Brasil, com projetos que combinam IA generativa, automação e experiência do usuário.",
  },
];

const values = [
  {
    icon: Target,
    title: "Foco no Resultado",
    description: "Cada projeto é desenvolvido com objetivos claros e métricas de sucesso definidas.",
  },
  {
    icon: Heart,
    title: "Paixão pelo Design",
    description: "Criamos interfaces que encantam e proporcionam experiências memoráveis.",
  },
  {
    icon: Lightbulb,
    title: "Inovação Constante",
    description: "Estamos sempre atualizados com as últimas tendências e tecnologias do mercado.",
  },
  {
    icon: Award,
    title: "Excelência",
    description: "Comprometimento com a qualidade em cada linha de código e pixel desenhado.",
  },
];

const team = [
  {
    name: "Luis Oliveira",
    role: "Fundador & CEO",
    bio: "Mais de 12 anos de experiência em desenvolvimento web e design digital. Apaixonado por criar soluções que transformam negócios.",
    image: "/team/luis-oliveira.jpg",
    linkedin: "https://www.linkedin.com/in/luis-oliveira-virtualview/",
    email: "luis@luisoliveira.com.br",
  },
  {
    name: "Ana Costa",
    role: "Designer UX/UI",
    bio: "Especialista em experiência do usuário com foco em criar interfaces intuitivas e visualmente impactantes.",
    image: "/team/ana-costa.jpg",
    linkedin: "#",
    email: "ana@luisoliveira.com.br",
  },
  {
    name: "Samuel Oliveira",
    role: "Desenvolvedor Full Stack",
    bio: "Expert em tecnologias modernas de desenvolvimento, construindo aplicações robustas e escaláveis.",
    image: "/team/samuel-oliveira.jpg",
    linkedin: "#",
    email: "samuel@luisoliveira.com.br",
  },
  {
    name: "Mariana Silva",
    role: "Especialista em IA",
    bio: "Pioneira na integração de inteligência artificial em projetos web, otimizando processos e resultados.",
    image: "/team/mariana-silva.jpg",
    linkedin: "#",
    email: "mariana@luisoliveira.com.br",
  },
];

const stats = [
  { value: 12, suffix: "+", label: "Anos de Experiência" },
  { value: 250, suffix: "+", label: "Projetos Entregues" },
  { value: 180, suffix: "+", label: "Clientes Satisfeitos" },
  { value: 98, suffix: "%", label: "Taxa de Satisfação" },
];

export default function AboutUs() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const { ref: timelineRef, isVisible: timelineVisible } = useScrollAnimation();
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation();
  const { ref: teamRef, isVisible: teamVisible } = useScrollAnimation();
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
          
          <div ref={heroRef} className="container mx-auto px-6 relative z-10">
            <div className={`max-w-4xl mx-auto text-center transition-all duration-700 ${heroVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Sobre Nós</span>
              </span>
              <h1 className="font-display font-bold text-4xl md:text-6xl mb-6">
                Conheça a{" "}
                <span className="gradient-text">Nossa História</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Há mais de 12 anos transformando ideias em soluções digitais inovadoras. 
                Somos movidos pela paixão de criar experiências que fazem a diferença.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section ref={statsRef} className="py-16 border-y border-border/30 bg-card/50">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <StatCard
                  key={stat.label}
                  {...stat}
                  isVisible={statsVisible}
                  delay={index * 100}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-20" />
          
          <div ref={timelineRef} className="container mx-auto px-6 relative z-10">
            <div className={`text-center mb-16 transition-all duration-700 ${timelineVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Nossa Jornada</span>
              </span>
              <h2 className="font-display font-bold text-3xl md:text-5xl">
                Uma Década de{" "}
                <span className="gradient-text">Inovação</span>
              </h2>
            </div>

            <div className="relative max-w-4xl mx-auto">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/30" />
              
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex items-center gap-8 mb-12 last:mb-0 transition-all duration-700 ${
                    timelineVisible ? animationVariants.visible : index % 2 === 0 ? animationVariants.fadeRight : animationVariants.fadeLeft
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 150}ms` }}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12'} pl-12 md:pl-0`}>
                    <div className="glass p-6 rounded-2xl hover:border-primary/50 transition-all duration-300 group">
                      <span className="text-primary font-display font-bold text-2xl">{item.year}</span>
                      <h3 className="font-display font-semibold text-xl mt-2 mb-2 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/50 z-10" />
                  
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-card/50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          
          <div ref={valuesRef} className="container mx-auto px-6">
            <div className={`text-center mb-16 transition-all duration-700 ${valuesVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Rocket className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Nossos Valores</span>
              </span>
              <h2 className="font-display font-bold text-3xl md:text-5xl">
                O Que Nos{" "}
                <span className="gradient-text">Move</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className={`glass p-8 rounded-2xl text-center hover:border-primary/50 transition-all duration-500 group hover:scale-105 ${
                    valuesVisible ? animationVariants.visible : animationVariants.scale
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-3 group-hover:text-primary transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
          
          <div ref={teamRef} className="container mx-auto px-6 relative z-10">
            <div className={`text-center mb-16 transition-all duration-700 ${teamVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Nossa Equipe</span>
              </span>
              <h2 className="font-display font-bold text-3xl md:text-5xl">
                Conheça Quem Faz{" "}
                <span className="gradient-text">Acontecer</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
                Uma equipe apaixonada e dedicada a transformar suas ideias em realidade digital.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div
                  key={member.name}
                  className={`group relative transition-all duration-700 ${
                    teamVisible ? animationVariants.visible : animationVariants.fadeUp
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 150}ms` }}
                >
                  <div className="glass rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
                    {/* Image */}
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                      
                      {/* Social overlay */}
                      <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 rounded-full bg-background/20 backdrop-blur flex items-center justify-center text-primary-foreground hover:bg-background/30 transition-colors"
                        >
                          <Linkedin className="w-5 h-5" />
                        </a>
                        <a
                          href={`mailto:${member.email}`}
                          className="w-12 h-12 rounded-full bg-background/20 backdrop-blur flex items-center justify-center text-primary-foreground hover:bg-background/30 transition-colors"
                        >
                          <Mail className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                    
                    {/* Info */}
                    <div className="p-6">
                      <h3 className="font-display font-bold text-xl group-hover:text-primary transition-colors">
                        {member.name}
                      </h3>
                      <span className="text-primary text-sm font-medium">{member.role}</span>
                      <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10" />
          <div className="absolute inset-0 bg-grid opacity-20" />
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="glass p-12 md:p-16 rounded-3xl text-center max-w-4xl mx-auto">
              <h2 className="font-display font-bold text-3xl md:text-5xl mb-6">
                Pronto para{" "}
                <span className="gradient-text">Começar?</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                Vamos transformar suas ideias em soluções digitais incríveis. 
                Entre em contato e descubra como podemos ajudar seu negócio a crescer.
              </p>
              <Button variant="hero" size="xl" asChild>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MapPin className="w-5 h-5" />
                  Fale Conosco
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function StatCard({ value, suffix, label, isVisible, delay }: { value: number; suffix: string; label: string; isVisible: boolean; delay: number }) {
  const count = useCounterAnimation(value, isVisible, 2000);
  
  return (
    <div
      className={`text-center transition-all duration-700 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="font-display font-bold text-4xl md:text-5xl text-primary">
        {count}{suffix}
      </div>
      <div className="text-muted-foreground mt-2">{label}</div>
    </div>
  );
}
