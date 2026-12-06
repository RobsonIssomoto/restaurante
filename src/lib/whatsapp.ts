/**
 * Monta o link do WhatsApp com mensagem pré-preenchida.
 * Aceita o número com ou sem máscara: "(11) 91234-5678" vira "5511912345678".
 */
export function whatsappLink(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, "");
  const withCountry = digits.startsWith("55") && digits.length > 11 ? digits : `55${digits}`;
  const url = `https://wa.me/${withCountry}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}
