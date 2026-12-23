import { describe, expect, it } from "vitest";
import { WHATSAPP_MESSAGES, WHATSAPP_URL, whatsappUrl } from "./whatsapp";

const expectWhatsAppUrl = (url: string, message: string) => {
  expect(url).toBe(`https://wa.me/5551981772612?text=${encodeURIComponent(message)}`);
  expect(new URL(url).searchParams.get("text")).toBe(message);
};

describe("links de WhatsApp", () => {
  it("usa a mensagem geral por padrão", () => {
    expectWhatsAppUrl(WHATSAPP_URL, WHATSAPP_MESSAGES.general);
  });

  it.each([
    ["Web Design", WHATSAPP_MESSAGES.webDesign],
    ["E-commerce", WHATSAPP_MESSAGES.ecommerce],
    ["Branding", WHATSAPP_MESSAGES.branding],
    ["Redes Sociais", WHATSAPP_MESSAGES.socialMedia],
    ["Marketing Digital", WHATSAPP_MESSAGES.marketing],
    ["Sistemas Web", WHATSAPP_MESSAGES.webSystems],
    ["Automação com IA", WHATSAPP_MESSAGES.automation],
  ])("preenche a mensagem contextual de %s", (_service, message) => {
    expectWhatsAppUrl(whatsappUrl(message), message);
  });

  it("usa a mensagem específica do diagnóstico gratuito", () => {
    expectWhatsAppUrl(whatsappUrl(WHATSAPP_MESSAGES.diagnosis), WHATSAPP_MESSAGES.diagnosis);
  });
});
