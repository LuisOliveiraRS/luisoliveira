export const WHATSAPP_MESSAGES = {
  general: "Olá, Luis! Vi seu site e quero um orçamento para minha empresa.",
  webDesign: "Olá, Luis! Vi seu site e quero um orçamento de site para minha empresa.",
  ecommerce: "Olá, Luis! Vi seu site e quero um orçamento de loja virtual para minha empresa.",
  branding: "Olá, Luis! Vi seu site e quero um orçamento de identidade visual para minha empresa.",
  socialMedia: "Olá, Luis! Vi seu site e quero um orçamento de gestão de redes sociais para minha empresa.",
  marketing: "Olá, Luis! Vi seu site e quero um orçamento de marketing digital para minha empresa.",
  webSystems: "Olá, Luis! Vi seu site e quero um orçamento de sistema web para minha empresa.",
  automation: "Olá, Luis! Vi seu site e quero saber como automação com IA pode ajudar minha empresa.",
  diagnosis: "Olá, Luis! Quero o diagnóstico gratuito do meu site/Instagram.",
} as const;

export const whatsappUrl = (message: string = WHATSAPP_MESSAGES.general) =>
  `https://wa.me/5551981772612?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL = whatsappUrl();
