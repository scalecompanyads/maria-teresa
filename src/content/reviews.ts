/**
 * Avaliações do Perfil da Empresa no Google.
 *
 * Textos copiados exatamente como os clientes escreveram (sem edição),
 * com nome e origem preservados, conforme a orientação da OAB sobre
 * divulgação de avaliações. Atualize manualmente quando quiser
 * trocar/adicionar avaliações ou atualizar a nota e o total.
 *
 * Coletadas em 03/11/2026.
 */

export const googleProfile = {
  rating: 5.0,
  total: 53,
  url: "https://www.google.com/maps?cid=4215760560130543692",
};

export type Review = {
  name: string;
  rating: number;
  text: string;
};

export const reviews: Review[] = [
  {
    name: "Natasha Galioti",
    rating: 5,
    text: "Profissional excelente e super dedicada.\nSuper indico seus serviços prestados à amigos, familiares e conhecidos.",
  },
  {
    name: "Victor Araujo",
    rating: 5,
    text: "Excelente profissional, sempre que precisei foi pontual e atenciosa! Recomendo a todos.",
  },
  {
    name: "Rosemeire Rodrigues Pacheco",
    rating: 5,
    text: "Escritório aconchegante e atendimento exemplar. Procura todos os meios para encontrar uma saída favorável para o cliente super indico a doutora",
  },
  {
    name: "Miliane Nogueira - Alvorada",
    rating: 5,
    text: "A melhor advogada que já conheci, super me ajudou quando precisei. Podem confiar de olhos fechados!",
  },
  {
    name: "Bruna Andrade",
    rating: 5,
    text: "A Dra Maria foi super atenciosa e cuidadosa comigo durante todo o processo. Me deu todo o suporte necessário e sempre muito disposta em me ajudar.  Super recomendo!!",
  },
];

/** Textos da seção (não constam na copy original — revisar com a cliente). */
export const reviewsSection = {
  title: "Avaliações *no Google*",
  totalLabel: (n: number) => `${n} avaliações`,
  source: "Avaliação no Google",
  cta: "Ver todas as avaliações no Google",
};
