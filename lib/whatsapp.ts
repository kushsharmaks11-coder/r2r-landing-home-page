import { siteConfig } from "@/content/site";

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const message = customMessage ?? siteConfig.contact.whatsappDefaultMessage;
  const params = new URLSearchParams({ text: message });
  return `https://wa.me/${digits}?${params.toString()}`;
}
