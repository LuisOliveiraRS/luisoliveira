import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";

const faqs = [
  {
    question: "Quanto tempo leva para criar um site?",
    answer: "O prazo varia de acordo com a complexidade do projeto. Um site institucional simples leva de 7 a 15 dias. Projetos mais complexos como e-commerce ou sistemas web podem levar de 30 a 60 dias. Sempre definimos prazos realistas no início do projeto.",
  },
  {
    question: "Vocês oferecem suporte após a entrega do site?",
    answer: "Sim! Oferecemos suporte técnico 24/7 para todos os nossos clientes. Incluímos 30 dias de suporte gratuito após a entrega, e depois oferecemos planos de manutenção mensal que incluem atualizações, backups e suporte contínuo.",
  },
  {
    question: "O site será responsivo e funcionará em celulares?",
    answer: "Absolutamente! Todos os nossos sites são desenvolvidos com design responsivo, garantindo uma experiência perfeita em qualquer dispositivo - desktop, tablet ou smartphone. Isso é fundamental para SEO e experiência do usuário.",
  },
  {
    question: "Vocês ajudam com hospedagem e domínio?",
    answer: "Sim, cuidamos de toda a infraestrutura. Auxiliamos na escolha e registro do domínio, configuramos a hospedagem em servidores de alta performance, certificado SSL, e-mails profissionais e tudo mais que você precisar.",
  },
  {
    question: "Como funciona o processo de criação?",
    answer: "Nosso processo é dividido em etapas: 1) Briefing e entendimento das necessidades; 2) Proposta e orçamento; 3) Criação do layout; 4) Aprovação e ajustes; 5) Desenvolvimento; 6) Testes e revisões; 7) Entrega e treinamento. Você participa de cada etapa!",
  },
  {
    question: "Qual a forma de pagamento?",
    answer: "Trabalhamos com condições flexíveis: 50% na aprovação do projeto e 50% na entrega, ou parcelamento em até 12x no cartão. Para projetos maiores, podemos negociar condições especiais. Emitimos nota fiscal para todos os serviços.",
  },
  {
    question: "Vocês fazem otimização para Google (SEO)?",
    answer: "Sim! Todos os nossos sites são desenvolvidos seguindo as melhores práticas de SEO. Isso inclui estrutura semântica, meta tags, velocidade de carregamento, sitemap, e muito mais. Também oferecemos serviços adicionais de SEO avançado.",
  },
  {
    question: "Posso atualizar o site sozinho depois?",
    answer: "Claro! Desenvolvemos sites com painéis administrativos intuitivos que permitem você atualizar textos, imagens, produtos e conteúdos sem conhecimento técnico. Também oferecemos treinamento completo na entrega do projeto.",
  },
];

export const FAQSection = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-card" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

      {/* Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[150px]" />

      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">FAQ</span>
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mt-4 mb-6">
            Perguntas{" "}
            <span className="gradient-text">Frequentes</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Tire suas dúvidas sobre nossos serviços. Se não encontrar o que procura, entre em contato pelo WhatsApp.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className={`rounded-xl bg-background/50 border border-border/50 px-6 data-[state=open]:border-primary/30 transition-all duration-500 ${
                  isVisible ? animationVariants.visible : animationVariants.fadeUp
                }`}
                style={{ transitionDelay: `${(index + 1) * 75}ms` }}
              >
                <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:text-primary py-5 [&[data-state=open]>svg]:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Bottom CTA */}
        <div className={`mt-12 text-center transition-all duration-700 delay-500 ${isVisible ? animationVariants.visible : animationVariants.fadeUp}`}>
          <p className="text-muted-foreground mb-4">
            Ainda tem dúvidas? Estamos aqui para ajudar!
          </p>
          <a
            href="https://wa.me/5551981772612"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Fale conosco pelo WhatsApp
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};
