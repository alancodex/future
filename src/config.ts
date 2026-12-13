/**
 * Dados de contato da Future. Preencha apenas com informações reais:
 * o que ficar vazio não aparece no site.
 */
export const CONTATO = {
  /** Só números, com DDI e DDD. Ex.: 55 + DDD + número */
  whatsapp: '558182087214', // +55 81 8208-7214
  email: '',
  /** URL completa do perfil */
  instagram: '',
  linkedin: '',
}

export const whatsappUrl = (mensagem: string) =>
  CONTATO.whatsapp ? `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(mensagem)}` : ''
