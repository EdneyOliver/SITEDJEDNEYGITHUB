
import { DJConfig, SocialMediaItem, YouTubeShortItem, FaqItem, DifferentialItem } from './types';

/**
 * CONFIGURAÇÃO GLOBAL DO APP
 * djedney.com.br
 */
export const APP_CONFIG: DJConfig = {
  name: "DJ Edney",
  phone: "+55 (019) 9.9226-8163",
  appUrl: "https://www.djedney.com.br", 
  instagram: "https://www.instagram.com/djedneyoliver/",
  facebook: "https://www.facebook.com/djedneyoliver",
  youtube: "https://www.youtube.com/@djedneyoliver",
  youtubeChannelId: "UCF2V46ZnlIHBQwKS5CdQYPg",
  tiktok: "https://www.tiktok.com/@djedneyoliver",
  email: "edney_oliver@hotmail.com",
  googleCalendarId: "edney.and@gmail.com", 
  googleApiKey: "AIzaSyBo8hopTJPtZpxRYW0E-3oCtOGv3spfR4c",
  facebookAccessToken: "1796210094399363|F9q3fGV4QVQFtTBl2bJ55zTOlhA",
  facebookPixelId: "25591008083842856",
  manualBookedDates: [
    "2026-12-31"
  ]
};

export const EVENT_TYPES = [
  { name: "Casamentos", icon: "fas fa-heart", description: "Cerimônia e festa com trilha sonora emocionante e pista animada." },
  { name: "Aniversários", icon: "fas fa-cake-candles", description: "Comemorações com clima contagiante para todas as idades." },
  { name: "Debutantes", icon: "fas fa-crown", description: "15 Anos inesquecíveis com protocolo elegante e muita balada." },
  { name: "Eventos Corporativos", icon: "fas fa-briefcase", description: "Confraternizações e lançamentos com postura e som profissional." }
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    icon: "fas fa-sliders",
    title: "Curadoria musical personalizada",
    description: "Repertório planejado junto com você, respeitando o seu gosto e a proposta da festa."
  },
  {
    icon: "fas fa-bolt",
    title: "Leitura de pista",
    description: "Sensibilidade e técnica para sentir a energia dos convidados e manter a pista cheia."
  },
  {
    icon: "fas fa-volume-high",
    title: "Som profissional",
    description: "Equipamentos de alta fidelidade acústica com som claro, limpo e bem distribuído."
  },
  {
    icon: "fas fa-wand-magic-sparkles",
    title: "Iluminação para pista",
    description: "Cenografia de luz e efeitos visuais que transformam o espaço em uma verdadeira balada."
  },
  {
    icon: "fas fa-clock",
    title: "Pontualidade",
    description: "Chegada com antecedência para montagem completa e passagem de som sem atrasos."
  },
  {
    icon: "fas fa-file-contract",
    title: "Contrato e segurança",
    description: "Compromisso formal e total tranquilidade jurídica em todas as etapas do evento."
  },
  {
    icon: "fas fa-award",
    title: "Experiência em diferentes eventos",
    description: "Domínio e adaptação para casamentos, debutantes, aniversários e corporativos."
  }
];

export const ALL_PACKAGES_INCLUDE = [
  "DJ Edney presente no evento",
  "Até 5 horas de evento",
  "Curadoria musical personalizada",
  "Playlist planejada junto ao cliente",
  "Leitura de pista em tempo real",
  "Microfone sem fio para interações e homenagens"
];

export const DJ_PACKAGES = [
  {
    id: "eventos-sociais",
    tag: "01 · EVENTOS SOCIAIS",
    name: "Eventos Sociais",
    subtitle: "Celebrações e encontros",
    description: "Aniversários, confraternizações, churrascos e comemorações particulares.",
    detail: "Sonorização, iluminação e seleção musical adequadas ao espaço e ao perfil dos convidados.",
    imageUrl: "/images/essencial.webp", 
    fallbackUrl: "https://i.postimg.cc/xjbn4pNH/essencial-02-sem-moving.png",
    imagePosition: "center 80%",
    whatsappMessage: "Olá DJ Edney! Gostaria de solicitar uma proposta para Eventos Sociais (aniversário / confraternização).",
    highlight: false
  },
  {
    id: "casamentos",
    tag: "02 · CASAMENTOS",
    name: "Casamentos",
    subtitle: "Uma festa com a sua identidade",
    description: "Cerimônias e recepções planejadas de acordo com os momentos do evento.",
    detail: "Curadoria musical personalizada, estrutura adequada e atenção aos detalhes.",
    imageUrl: "/images/experiencia.webp",
    fallbackUrl: "https://i.postimg.cc/FK5NHB46/PACOTE-EXPERIENCIA.png",
    imagePosition: "center 55%",
    whatsappMessage: "Olá DJ Edney! Gostaria de solicitar uma proposta para Casamento (cerimônia / recepção).",
    badge: "MAIS ESCOLHIDO",
    highlight: true
  },
  {
    id: "eventos-festas",
    tag: "03 · EVENTOS E FESTAS",
    name: "Eventos e Festas",
    subtitle: "Som, luz e pista de dança",
    description: "Festas de debutante, eventos corporativos, bares e inaugurações.",
    detail: "Montagem definida conforme o ambiente, o público e a proposta musical.",
    imageUrl: "/images/impacto.webp",
    fallbackUrl: "https://i.postimg.cc/wMZTcxSk/PACOTE-IMAPCTO-AR-LIVRE.png",
    imagePosition: "center 30%",
    whatsappMessage: "Olá DJ Edney! Gostaria de solicitar uma proposta para Eventos e Festas (debutante / corporativo).",
    highlight: false
  }
];

export const YOUTUBE_SHORTS: YouTubeShortItem[] = [
  {
    id: "redH6XGdX7M",
    title: "2026 está chegando ao fim, e que ano especial foi esse!",
    thumbnailUrl: "https://i.ytimg.com/vi/redH6XGdX7M/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/redH6XGdX7M",
    pubDate: "2026-12-23 12:00:00"
  },
  {
    id: "trYSsi1FJ1Y",
    title: "Sábado, 19/12, foi dia de celebrar o amor e viver momentos especiais! ❤️",
    thumbnailUrl: "https://i.ytimg.com/vi/trYSsi1FJ1Y/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/trYSsi1FJ1Y",
    pubDate: "2026-12-22 17:15:24"
  },
  {
    id: "H_ECZpWZr2k",
    title: "No dia 12 de dezembro, tive a alegria de fazer parte de um momento muito especial",
    thumbnailUrl: "https://i.ytimg.com/vi/H_ECZpWZr2k/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/H_ECZpWZr2k",
    pubDate: "2026-12-14 23:28:05"
  },
  {
    id: "p7o39pyLyKI",
    title: "Confraternização da @casa.cambui",
    thumbnailUrl: "https://i.ytimg.com/vi/p7o39pyLyKI/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/p7o39pyLyKI",
    pubDate: "2026-12-09 21:23:57"
  },
  {
    id: "hPbfq-rcwmQ",
    title: "Sábado dia 05/12/26 foi dia de levar música, alegria e diversão para mais um evento corporativo! 🎧",
    thumbnailUrl: "https://i.ytimg.com/vi/hPbfq-rcwmQ/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/hPbfq-rcwmQ",
    pubDate: "2026-12-09 13:08:43"
  },
  {
    id: "R5s908Ks3i8",
    title: "🎧 Sua festa merece uma trilha sonora especial!",
    thumbnailUrl: "https://i.ytimg.com/vi/R5s908Ks3i8/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/R5s908Ks3i8",
    pubDate: "2026-11-30 14:00:00"
  },
  {
    id: "Ja2B0bb8gI8",
    title: "Mais uma noite de muita música, energia e diversão! 🎧🔥",
    thumbnailUrl: "https://i.ytimg.com/vi/Ja2B0bb8gI8/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/Ja2B0bb8gI8",
    pubDate: "2026-11-29 21:07:34"
  },
  {
    id: "y-fjtxXj8Xo",
    title: "Sábado, 22 de novembro, foi dia de celebrar o amor de Cleverton e Victoria! 🥂❤️",
    thumbnailUrl: "https://i.ytimg.com/vi/y-fjtxXj8Xo/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/y-fjtxXj8Xo",
    pubDate: "2026-11-23 12:00:00"
  },
  {
    id: "H21k9nmkyDM",
    title: "No dia 7 de novembro, foi dia de celebrar os 15 anos da Luíza! 🎉",
    thumbnailUrl: "https://i.ytimg.com/vi/H21k9nmkyDM/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/H21k9nmkyDM",
    pubDate: "2026-11-09 18:00:00"
  },
  {
    id: "ZBXbiILhFOc",
    title: "Uma noite muito especial! 🎧❤️",
    thumbnailUrl: "https://i.ytimg.com/vi/ZBXbiILhFOc/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/ZBXbiILhFOc",
    pubDate: "2026-11-08 19:00:00"
  },
  {
    id: "PrDfJ4iPLoM",
    title: "Um dia especial merece uma trilha sonora à altura! ❤️🎧",
    thumbnailUrl: "https://i.ytimg.com/vi/PrDfJ4iPLoM/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/PrDfJ4iPLoM",
    pubDate: "2026-11-05 10:00:00"
  },
  {
    id: "yAXVI00WDxA",
    title: "Um pouquinho de como foi essa festa especial! 🎶❤️ Marina, muito obrigado pelo convite e pelo carinho!",
    thumbnailUrl: "https://i.ytimg.com/vi/yAXVI00WDxA/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/yAXVI00WDxA",
    pubDate: "2026-11-04 02:08:02"
  },
  {
    id: "tpzcrg3f7wY",
    title: "🎧🎉 Um dia especial, cheio de música, alegria e sorrisos!",
    thumbnailUrl: "https://i.ytimg.com/vi/tpzcrg3f7wY/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/tpzcrg3f7wY",
    pubDate: "2026-10-25 15:00:00"
  },
  {
    id: "AsUYWufsACE",
    title: "Sábado foi dia de celebrar o amor no casamento da Débora e do João! ❤️🎧",
    thumbnailUrl: "https://i.ytimg.com/vi/AsUYWufsACE/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/AsUYWufsACE",
    pubDate: "2026-10-18 16:30:00"
  },
  {
    id: "nNh5KIFo0z8",
    title: "Agenda 2027 já está aberta!!! 2026 ainda tem data disponível!!!",
    thumbnailUrl: "https://i.ytimg.com/vi/nNh5KIFo0z8/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/nNh5KIFo0z8",
    pubDate: "2026-09-28 14:34:22"
  },
  {
    id: "mvxwFZv7LDM",
    title: "Bodas de Prata da Selma & Bertinho",
    thumbnailUrl: "https://i.ytimg.com/vi/mvxwFZv7LDM/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/mvxwFZv7LDM",
    pubDate: "2026-09-28 13:27:22"
  },
  {
    id: "6nYcpigqXsk",
    title: "🎧 Precisa de um DJ para a sua festa?",
    thumbnailUrl: "https://i.ytimg.com/vi/6nYcpigqXsk/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/6nYcpigqXsk",
    pubDate: "2026-09-20 21:07:44"
  },
  {
    id: "9fxOe5jII2U",
    title: "💍 Casamento Débora & Diego | 05.09.2026",
    thumbnailUrl: "https://i.ytimg.com/vi/9fxOe5jII2U/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/9fxOe5jII2U",
    pubDate: "2026-09-09 18:10:00"
  },
  {
    id: "sEwEJzJs6kU",
    title: "Do clássico ao groove atual! 🔥🎧",
    thumbnailUrl: "https://i.ytimg.com/vi/sEwEJzJs6kU/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/sEwEJzJs6kU",
    pubDate: "2026-09-09 14:53:16"
  },
  {
    id: "WDO-zMme3yA",
    title: "Essa transição ficou boa? 👀🎧 | Weekend Sessions",
    thumbnailUrl: "https://i.ytimg.com/vi/WDO-zMme3yA/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/WDO-zMme3yA",
    pubDate: "2026-09-08 15:23:52"
  },
  {
    id: "u8I3zOSSwz8",
    title: "Aniversário Vanessa - Pista Animada",
    thumbnailUrl: "https://i.ytimg.com/vi/u8I3zOSSwz8/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/u8I3zOSSwz8",
    pubDate: "2026-08-24 20:42:46"
  },
  {
    id: "dBVgAvi8TNM",
    title: "Aniversário Paula - Momentos Especiais",
    thumbnailUrl: "https://i.ytimg.com/vi/dBVgAvi8TNM/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/dBVgAvi8TNM",
    pubDate: "2026-08-02 16:28:22"
  },
  {
    id: "OyB3lHrt00U",
    title: "Festa de 15 Anos - Lara",
    thumbnailUrl: "https://i.ytimg.com/vi/OyB3lHrt00U/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/OyB3lHrt00U",
    pubDate: "2026-07-06 17:19:10"
  },
  {
    id: "ErZpFVgzf0g",
    title: "Festa Temática - Muita Energia",
    thumbnailUrl: "https://i.ytimg.com/vi/ErZpFVgzf0g/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/ErZpFVgzf0g",
    pubDate: "2026-07-01 20:45:55"
  },
  {
    id: "JguYy1VSVdw",
    title: "15 Anos da Ana - Pista Cheia",
    thumbnailUrl: "https://i.ytimg.com/vi/JguYy1VSVdw/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/JguYy1VSVdw",
    pubDate: "2026-07-01 14:57:31"
  },
  {
    id: "0CGzcAumco8",
    title: "DJ Set & Pista em Alta Energia",
    thumbnailUrl: "https://i.ytimg.com/vi/0CGzcAumco8/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/0CGzcAumco8",
    pubDate: "2026-06-26 11:36:54"
  },
  {
    id: "Vj1wUYybyQs",
    title: "15 Anos da Rafa - Momento Inesquecível",
    thumbnailUrl: "https://i.ytimg.com/vi/Vj1wUYybyQs/maxresdefault.jpg",
    youtubeUrl: "https://www.youtube.com/shorts/Vj1wUYybyQs",
    pubDate: "2026-06-22 18:00:00"
  }
];

export const DJ_ADDONS = [
  {
    name: "Pista Paris",
    description: "Pista de dança iluminada disponível nos tamanhos 4x4 e 3x3. O toque de luxo e sofisticação que seu evento merece.",
    imageUrl: "/images/pista-paris.webp",
    fallbackUrl: "https://i.postimg.cc/jjsjV609/paris-jat-11.jpg",
    icon: "fas fa-star",
    badge: "Destaque Luxo"
  },
  {
    name: "Projetor",
    description: "Projetor de alta definição para homenagens, retrospectivas com fotos e vídeos emocionantes.",
    imageUrl: "/images/projetor.webp",
    fallbackUrl: "https://i.postimg.cc/fb6p1MVv/VPL-DX130B.jpg",
    icon: "fas fa-video",
    badge: "Homenagens & Vídeos"
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Como funciona a reserva da data?",
    answer: "A reserva da data é formalizada com a assinatura do contrato de prestação de serviços e o pagamento de um adiantamento de 20% do valor total. O saldo restante pode ser quitado até o dia do evento."
  },
  {
    question: "Quanto preciso pagar para reservar minha data?",
    answer: "Para garantir o bloqueio da data na agenda, é solicitado o adiantamento de 20% do valor total do pacote contratado no momento da assinatura do contrato."
  },
  {
    question: "Posso escolher as músicas e personalizar a playlist?",
    answer: "Sim! A curadoria musical é feita em conjunto com você. Alinhamos seus gostos, músicas indispensáveis e momentos especiais da cerimônia ou recepção para criar a trilha sonora perfeita."
  },
  {
    question: "Quanto tempo dura o serviço do DJ?",
    answer: "Todos os nossos pacotes incluem um período de até 5 horas de evento. Esse tempo é dedicado exclusivamente à festa, já com toda a montagem pronta com antecedência."
  },
  {
    question: "É possível contratar horas adicionais?",
    answer: "Sim! Horas extras podem ser combinadas previamente na contratação ou solicitadas durante o próprio evento, caso a festa se estenda."
  },
  {
    question: "Vocês atendem outras cidades?",
    answer: "Sim! Atendemos Campinas, Paulínia e diversas cidades da região de Campinas. Entre em contato informando o local do evento para verificarmos a disponibilidade e os detalhes de deslocamento."
  },
  {
    question: "Quais são as formas de pagamento aceitas?",
    answer: "Trabalhamos com Pix à vista, parcelamento bancário até o dia do evento ou parcelamento no Cartão de Crédito (com as taxas da maquininha repassadas ao cliente)."
  },
  {
    question: "Como funciona a montagem e desmontagem dos equipamentos?",
    answer: "Chegamos ao local com bastante antecedência em relação ao horário de início do evento para realizar toda a montagem, alinhamento técnico e passagem de som com calma e pontualidade."
  },
  {
    question: "É possível personalizar um pacote ou montar uma estrutura sob medida?",
    answer: "Com certeza! Os pacotes apresentados são sugestões para facilitar sua escolha. Se você precisa de som para mais ambientes, iluminação específica ou projetor, montamos uma proposta personalizada para seu espaço."
  },
  {
    question: "O que o local do evento precisa disponibilizar para a instalação?",
    answer: "O local precisa apenas de pontos de energia elétrica (tomadas em bom estado e voltagem informada) próximos ao espaço reservado para a mesa do DJ, além de cobertura em caso de chuva ou sol direto."
  },
  {
    question: "Qual é a política de repertório do DJ Edney?",
    answer: "Nosso compromisso é com uma atmosfera musical de alta qualidade, respeitosa e envolvente para todos os convidados. Não tocamos faixas com conteúdo explícito, funk proibidão ou apologia, garantindo um ambiente agradável para a família e amigos."
  }
];

export const DJ_FEEDBACKS = [
  {
    id: "1",
    clientName: "Cliente Satisfeita",
    eventType: "Casamento",
    content: "Totalmente satisfeita com o atendimento, atenção e desenvoltura. Soube me ajudar a escolher as melhores músicas e repertório para o meu casamento, Edney te agradeço muito, tudo ocorreu perfeitamente como o combinado... Te indicaria 1.000 vezes",
    stars: 5,
    highlight: true
  },
  {
    id: "2",
    clientName: "Evento Social",
    eventType: "Festa Individual",
    content: "O trabalho do DJ Edney foi excelente, e o som estava impecável, criando uma atmosfera incrível durante todo o evento. Super indico.",
    stars: 5,
    highlight: false
  },
  {
    id: "3",
    clientName: "Feedback Pós-Evento",
    eventType: "Aniversário",
    content: "Uma excelente profissional, com um som de alta qualidade, atendeu nossas expectativas, pontual, muito educado, e dedicado a atender as necessidades do evento, nota 1000.",
    stars: 5,
    highlight: false
  },
  {
    id: "4",
    clientName: "Noivos",
    eventType: "Casamento",
    content: "Eu amei o dj, foi lindo os votos, as músicas foram todas maravilhosas, atendeu aos pedidos dos noivos, dos convidados.",
    stars: 5,
    highlight: true
  },
  {
    id: "5",
    clientName: "Cliente de Formulário",
    eventType: "Evento Especial",
    content: "Recomendo o DJ Edney. Desde o primeiro contato até o final do evento sempre foi muito solícito e claro quanto ao seu trabalho. Tudo que foi combinado foi cumprido de forma magnífica. A presença dele com certeza deixou nosso casamento mais especial.",
    stars: 5,
    highlight: false
  },
  {
    id: "6",
    clientName: "Confraternização",
    eventType: "Social",
    content: "Simplesmente gostamos de tudo, foi muito legal, nos divertimos além do esperado e todos elogiaram, parabéns pelo ótimo trabalho 👏",
    stars: 5,
    highlight: false
  }
];

export const MOCK_SOCIAL_FEED: SocialMediaItem[] = [
  {
    id: 'ig1',
    platform: 'instagram',
    type: 'image',
    thumbnailUrl: '/images/insta-1.webp',
    url: APP_CONFIG.instagram,
    caption: 'Equipamento de alta qualidade e tecnologia. #DjEdney'
  },
  {
    id: 'ig2',
    platform: 'instagram',
    type: 'video',
    thumbnailUrl: '/images/insta-2.webp',
    url: APP_CONFIG.instagram,
    caption: 'O som é o meio. A experiência é o resultado.'
  },
  {
    id: 'ig3',
    platform: 'instagram',
    type: 'image',
    thumbnailUrl: '/images/insta-3.webp',
    url: APP_CONFIG.instagram,
    caption: 'Repertório personalizado e leitura de pista.'
  }
];

