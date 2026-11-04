/**
 * Toda a copy do site, transcrita do arquivo
 * "Copy_LP_Maria_Teresa_Costa_Veit_Final.md".
 *
 * Trechos entre *asteriscos* são exibidos na fonte serifada de destaque
 * (os asteriscos não aparecem no site). Não altere o texto em si sem
 * aprovação da cliente.
 */

export const contact = {
  whatsappDisplay: "(12) 99769-2224",
  whatsappNumber: "5512997692224",
  whatsappMessage:
    "Olá, Dra. Maria Teresa. Acessei seu site e gostaria de obter informações sobre o agendamento de uma consulta.",
  whatsappAriaLabel: "Entrar em contato com Maria Teresa Costa Veit pelo WhatsApp",
  email: "advogada.mariateresacosta@gmail.com",
  address: "Rua Capitão João Ramos, 35, Centro - Caçapava/SP",
  serviceArea: "Atendimento em todo o estado de São Paulo.",
  instagram: { label: "@adv.mariateresacosta", url: "https://www.instagram.com/adv.mariateresacosta" },
  // [CONFIRMAR] URL da página do Facebook. Enquanto vazio, o nome aparece sem link.
  facebook: { label: "Advogada Maria Teresa Costa Veit", url: "" },
  // [INSERIR LINK] da Política de Privacidade (link do rodapé).
  privacyPolicyUrl: "#",
};

export const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
  contact.whatsappMessage,
)}`;

export const seo = {
  title: "Maria Teresa Costa Veit | Advogada de Família e Sucessões em Caçapava",
  description:
    "Sou Maria Teresa Costa Veit, advogada de Família e Sucessões em Caçapava/SP. Atuo em guarda, visitas, pensão alimentícia, divórcio, inventário e herança.",
};

export const brand = {
  name: "Maria Teresa Costa Veit",
  identification: "Advogada de Família e Sucessões | OAB/SP 473.535",
  headerButton: "Falar comigo",
};

export const nav = [
  { label: "Início", href: "/" },
  { label: "Áreas de atuação", href: "/areas-de-atuacao" },
  { label: "Sobre mim", href: "/sobre-mim" },
  { label: "Como funciona", href: "/como-funciona" },
  { label: "Dúvidas frequentes", href: "/duvidas-frequentes" },
  { label: "Contato", href: "/contato" },
] as const;

export const hero = {
  kicker: "ADVOCACIA EM DIREITO DE FAMÍLIA E SUCESSÕES | ATENDIMENTO EM CAÇAPAVA E TODO ESTADO DE SP",
  title: "Orientação jurídica para decisões importantes *sobre sua família e seus direitos.*",
  text: "Sou Maria Teresa Costa Veit, advogada de Família e Sucessões em Caçapava/SP. Ofereço orientação jurídica com atenção à sua história, clareza sobre as possibilidades legais e respeito às particularidades de cada situação.",
  primaryCta: "Falar comigo pelo WhatsApp",
  secondaryCta: "Conhecer minhas áreas de atuação",
  note: "Atendimento jurídico mediante agendamento.",
};

export const intro = {
  title: "Cada situação familiar merece ser *compreendida com atenção.*",
  paragraphs: [
    "Sei que questões envolvendo filhos, separação, pensão alimentícia ou herança podem trazer dúvidas e exigir decisões delicadas. Meu papel é ajudar você a compreender seus direitos, as responsabilidades envolvidas e os caminhos que a legislação oferece.",
    "Por isso, procuro ouvir seu contexto, analisar as informações e os documentos necessários e explicar cada etapa de forma acessível, para que você possa tomar decisões com mais informação e segurança jurídica.",
  ],
};

export type Service = { title: string; text: string };

export const areas = {
  title: "Como posso *ajudar você*",
  lead: "Atuo em Direito de Família e Direito das Sucessões, com orientação e acompanhamento jurídico adequados às particularidades de cada caso.",
  family: {
    title: "Direito de Família",
    text: "Ofereço orientação jurídica em questões que envolvem vínculos familiares, responsabilidades parentais e direitos de crianças, adolescentes e adultos.",
    services: [
      {
        title: "Ações de guarda",
        text: "Oriento e acompanho questões relacionadas à guarda dos filhos, considerando as circunstâncias da família e o melhor interesse da criança ou do adolescente.",
      },
      {
        title: "Regulamentação de convivência familiar (visitas)",
        text: "Ajudo a esclarecer e formalizar como a convivência entre filhos e familiares poderá acontecer, com atenção à rotina e às necessidades das pessoas envolvidas.",
      },
      {
        title: "Fixação, revisão e exoneração de pensão alimentícia",
        text: "Atuo na análise e no acompanhamento de pedidos de fixação, alteração ou exoneração de pensão alimentícia, conforme os requisitos legais e a situação de quem paga e de quem recebe.",
      },
      {
        title: "Execução de alimentos (cobrança de pensão atrasada)",
        text: "Oriento sobre as medidas judiciais cabíveis quando há parcelas de pensão alimentícia em atraso, avaliando a documentação e as particularidades do caso.",
      },
      {
        title: "Investigação e reconhecimento de paternidade",
        text: "Presto orientação em questões relacionadas à apuração ou ao reconhecimento do vínculo de filiação e aos direitos e deveres decorrentes dele.",
      },
      {
        title: "Divórcio e dissolução de união estável",
        text: "Acompanho questões relativas ao encerramento do casamento ou da união estável, incluindo a análise dos procedimentos aplicáveis e de temas como filhos, alimentos e bens.",
      },
    ] as Service[],
    cta: "Conversar sobre uma questão de família",
  },
  succession: {
    title: "Direito das Sucessões",
    text: "Em momentos que envolvem a perda de um familiar e a organização da herança, ofereço orientação para esclarecer direitos, responsabilidades e etapas dos procedimentos sucessórios.",
    services: [
      {
        title: "Inventário judicial",
        text: "Oriento e acompanho o inventário realizado pela via judicial, esclarecendo a documentação, as etapas processuais e as questões que precisam ser analisadas no caso.",
      },
      {
        title: "Inventário extrajudicial (em cartório)",
        text: "Avalio a possibilidade de realizar o inventário em cartório, conforme os requisitos legais, e acompanho os procedimentos necessários quando essa via é adequada.",
      },
      {
        title: "Partilha de bens",
        text: "Auxilio na análise e na formalização da divisão dos bens deixados pela pessoa falecida, respeitando os direitos das partes e as regras sucessórias aplicáveis.",
      },
      {
        title: "Direitos dos herdeiros e questões relacionadas à herança",
        text: "Esclareço dúvidas sobre a condição de herdeiro, a participação na herança e outras situações jurídicas que podem surgir durante a sucessão.",
      },
    ] as Service[],
    cta: "Falar comigo sobre inventário e herança",
  },
  planning: {
    title: "Planejamento sucessório",
    text: "Também posso orientar você sobre formas juridicamente possíveis de organizar, com antecedência, questões patrimoniais e sucessórias. Avalio os objetivos da família e explico os instrumentos previstos em lei, considerando seus limites e os direitos dos herdeiros.",
    cta: "Conversar sobre planejamento sucessório",
  },
};

export const about = {
  title: "Prazer, sou *Maria Teresa Costa Veit.*",
  paragraphs: [
    "Sou advogada, inscrita na OAB/SP sob o nº 473.535, e atuo em Direito de Família e Sucessões em Caçapava/SP.",
    "Acredito que cada pessoa chega ao atendimento com uma história, dúvidas e necessidades próprias. Por isso, valorizo a escuta atenta, a análise cuidadosa dos fatos e uma comunicação clara sobre as possibilidades jurídicas.",
    "Meu compromisso é oferecer orientação responsável, com respeito, discrição e atenção às particularidades de cada situação.",
  ],
  cta: "Entrar em contato comigo",
};

export const process = {
  title: "Entenda como será *nosso primeiro contato*",
  steps: [
    {
      title: "Você entra em contato",
      text: "Envie uma mensagem e me conte, de forma breve, qual questão de família ou sucessões você gostaria de conversar comigo.",
    },
    {
      title: "Combinamos o atendimento",
      text: "Informarei as possibilidades de agendamento e as orientações necessárias para a consulta.",
    },
    {
      title: "Conversamos sobre sua situação",
      text: "Durante a consulta, ouvirei seu relato e analisarei as informações e os documentos relevantes para compreender a questão jurídica apresentada.",
    },
    {
      title: "Explico os possíveis próximos passos",
      text: "Apresentarei as alternativas cabíveis, as etapas que podem ser necessárias e, quando pertinente, as condições para o acompanhamento jurídico.",
    },
  ],
  cta: "Consultar disponibilidade",
};

export const faq = {
  title: "Algumas dúvidas que *posso esclarecer*",
  items: [
    {
      q: "Preciso ter todos os documentos antes de entrar em contato?",
      a: "Não necessariamente. Você pode me explicar brevemente sua situação no primeiro contato. A partir disso, indicarei quais informações e documentos poderão ser necessários para a análise.",
    },
    {
      q: "Como funciona uma ação de guarda ou a regulamentação de visitas?",
      a: "O procedimento depende das circunstâncias da família e da necessidade de definir ou rever responsabilidades e períodos de convivência. Posso analisar sua situação e explicar as medidas jurídicas possíveis, sempre considerando o melhor interesse da criança ou do adolescente.",
    },
    {
      q: "É possível revisar o valor de uma pensão alimentícia?",
      a: "Sim, desde que existam fundamentos jurídicos para o pedido, como mudanças relevantes nas necessidades de quem recebe ou na capacidade de quem paga. Preciso avaliar as circunstâncias e os documentos para orientar sobre o caso.",
    },
    {
      q: "O que posso fazer quando a pensão alimentícia está atrasada?",
      a: "Existem medidas judiciais para buscar o cumprimento da obrigação alimentar. Posso analisar o histórico dos pagamentos e a decisão ou o acordo existente para explicar as alternativas legalmente cabíveis.",
    },
    {
      q: "O divórcio sempre precisa ser feito pela Justiça?",
      a: "Não. Dependendo dos requisitos legais e das circunstâncias, o divórcio pode ser realizado pela via extrajudicial. Posso ajudar a avaliar qual procedimento é adequado à sua situação.",
    },
    {
      q: "É possível fazer inventário em cartório?",
      a: "Em determinadas situações, sim. Posso verificar os requisitos aplicáveis e orientar sobre a documentação e as etapas do inventário judicial ou extrajudicial.",
    },
    {
      q: "Como agendo uma consulta?",
      a: "Basta entrar em contato pelo WhatsApp ou pelos canais indicados nesta página. Informarei as orientações para o agendamento.",
    },
  ],
};

export const contactSection = {
  title: "Vamos conversar sobre *sua situação?*",
  text: "Se você precisa de orientação em Direito de Família ou Sucessões, entre em contato comigo. A partir de uma conversa inicial sobre sua demanda, posso informar como funciona o agendamento de uma consulta.",
  cta: "Falar comigo pelo WhatsApp",
  labels: {
    whatsapp: "WhatsApp",
    email: "E-mail",
    address: "Endereço",
    instagram: "Instagram",
    facebook: "Facebook",
  },
};

export const footer = {
  name: "Maria Teresa Costa Veit",
  role: "Advogada de Família e Sucessões em Caçapava",
  oab: "OAB/SP 473.535",
  contactLabel: "Contato",
  privacy: "Política de Privacidade",
  disclaimer:
    "As informações deste site têm caráter informativo. A análise dos direitos, das medidas e dos procedimentos cabíveis depende das particularidades de cada caso.",
  // "© {ano} {nome}. ..." — o ano é preenchido automaticamente no rodapé
  rights: "Todos os Direitos Reservados. Toda Honra e Toda Glória a Jesus Cristo.",
};
