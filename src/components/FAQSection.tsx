import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollAnimation, animationVariants } from "@/hooks/useScrollAnimation";
import { WHATSAPP_URL } from "@/lib/whatsapp";

const faqs = [
  {
    question: "Quanto tempo leva para criar um site?",
    answer: "O prazo depende do escopo, dos recursos necessários e da aprovação de cada etapa. Depois de entender sua necessidade, apresento uma proposta com o prazo definido antes do início do projeto.",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer: "As formas e condições de pagamento são apresentadas na proposta, de acordo com o serviço contratado. Fale comigo pelo WhatsApp para receber as opções disponíveis para o seu projeto.",
  },
  {
    question: "Há atendimento presencial em São Leopoldo e região?",
    answer: "Para consultar a possibilidade de atendimento presencial em São Leopoldo, Vale do Sinos ou Litoral, fale comigo pelo WhatsApp. O atendimento online também está disponível.",
  },
  {
    question: "Você oferece suporte após a entrega?",
    answer: "Sim. As condições de suporte após a entrega são definidas na proposta de cada projeto. O atendimento é realizado em horário comercial pelo WhatsApp.",
  },
  {
    question: "Como peço um orçamento?",
    answer: "Clique em um dos botões de WhatsApp do site e envie a mensagem já preparada. Conte qual serviço você procura e qual é o objetivo do projeto para receber uma proposta.",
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
                <AccordionContent forceMount className="text-muted-foreground pb-5 leading-relaxed">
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
            href={WHATSAPP_URL}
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
