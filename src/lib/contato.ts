export const EMAIL = "contato@emanuelmaestre.com.br";

/** Link do WhatsApp com mensagem pronta. Aceita o número com ou sem símbolos. */
export function linkWhatsapp(telefone: string, mensagem: string): string {
  const digitos = telefone.replace(/\D/g, "");
  if (digitos.length < 10) throw new Error("TELEFONE_CONTATO inválido: use o formato internacional, só dígitos.");
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}`;
}

export function linkEmail(assunto: string, email = EMAIL): string {
  return `mailto:${email}?subject=${encodeURIComponent(assunto)}`;
}

export function linkGmail(assunto: string, email = EMAIL): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(assunto)}`;
}

export function linkOutlook(assunto: string, email = EMAIL): string {
  return `https://outlook.office.com/mail/deeplink/compose?to=${email}&subject=${encodeURIComponent(assunto)}`;
}
