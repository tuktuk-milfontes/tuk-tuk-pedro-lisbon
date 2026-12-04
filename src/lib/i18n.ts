import { useParams } from "@tanstack/react-router";

export const LANGS = ["pt", "en", "es", "fr"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_LABEL: Record<Lang, string> = { pt: "PT", en: "EN", es: "ES", fr: "FR" };
export const HTML_LANG: Record<Lang, string> = { pt: "pt-PT", en: "en", es: "es", fr: "fr" };

export function isLang(v: unknown): v is Lang {
  return typeof v === "string" && (LANGS as readonly string[]).includes(v);
}
export function toLang(v: unknown): Lang {
  return isLang(v) ? v : "pt";
}
/** Router params for the optional language prefix: Portuguese has none. */
export function langParams(lang: Lang): { lang?: string } {
  return lang === "pt" ? {} : { lang };
}
export function useLang(): Lang {
  const p = useParams({ strict: false }) as { lang?: string };
  return toLang(p.lang);
}
export function useT() {
  const lang = useLang();
  return { lang, t: dict[lang] };
}

const pt = {
  nav: {
    home: "Início", about: "Sobre nós", tours: "Passeios", fleet: "Frota", gallery: "Galeria",
    reviews: "Avaliações", booking: "Reservas", contact: "Contactos", bookNow: "Reservar agora",
    menu: "Menu", language: "Idioma",
  },
  common: {
    certifiedGuide: "Guia certificado", private: "Passeios privados", electric: "TukTuk elétrico",
    upTo6: "Até 6 passageiros", duration: "Duração", price: "Preço", capacity: "Capacidade",
    languages: "Idiomas", meeting: "Partida e chegada", langList: "Português, Inglês, Espanhol e Francês",
    details: "Ver detalhes", placeholder: "Foto provisória", priceNote: "Preço indicado, a confirmar pelo operador.",
    onRequest: "Sob consulta", hours: "Todos os dias, 08h00 – 18h00", viewMap: "Ver localização no mapa",
    whatsappMsg: "Olá Pedro! Gostaria de obter informações sobre os passeios privados de TukTuk em Lisboa.",
    whatsapp: "Falar no WhatsApp", passengers: "passageiros",
  },
  home: {
    seoTitle: "Tuktukpedrolisbon | Passeios privados de Tuk Tuk em Lisboa",
    seoDesc: "Passeios privados de TukTuk elétrico em Lisboa com guia local certificado. Alfama, Mouraria e Graça. RNAAT 67/2026.",
    heroSub: "Conheça e sinta Lisboa através dos olhos de um guia local certificado.",
    ctaBook: "Reservar Passeio Privado", ctaTours: "Descobrir os Passeios",
    expKicker: "A experiência", expTitle: "Lisboa ao seu ritmo, de uma forma diferente",
    expText: "Calçadas que contam séculos de história, miradouros onde a luz muda a cada hora, ruas onde ainda se ouve o fado. Num TukTuk elétrico, confortável e silencioso, descobre Lisboa num passeio só seu — sem grupos, sem pressa, com quem conhece a cidade por dentro.",
    featuredKicker: "Passeio em destaque", discoverTour: "Descobrir este passeio",
    whyKicker: "Porque escolher a Tuktukpedrolisbon?", whyTitle: "Uma experiência pensada para si",
    why: [
      ["Privado e personalizado", "O passeio é só para si e para quem o acompanha, adaptado ao vosso interesse e ritmo."],
      ["Guia local certificado", "Certificado Profissional de Animação Turística e atividade registada no RNAAT 67/2026."],
      ["Veículo elétrico confortável", "TukTuk Factory Limo elétrico, com proteção contra chuva e vento."],
      ["Lisboa autêntica", "Histórias, recantos e miradouros dos bairros históricos, contados por quem cá vive."],
    ],
    guideKicker: "Conheça o seu guia", guideText: "Pedro Azevedo Lemos é guia local certificado e conduz pessoalmente cada passeio. Fala português, inglês, espanhol e francês e partilha Lisboa com a proximidade de quem a conhece de perto.",
    guideCta: "Conhecer o Pedro",
    reviewsKicker: "Avaliações", reviewsText: "5 estrelas em 43 avaliações no Google, segundo dados indicados pelo operador.",
    reviewsCta: "Ver avaliações",
    galleryKicker: "Galeria", galleryCta: "Ver galeria completa",
    finalTitle: "Pronto para descobrir a verdadeira Lisboa?", finalCta: "Reservar o seu passeio privado",
  },
  tour1: {
    name: "Alfama, Mouraria & Graça", duration: "1h30", price: "150 €",
    short: "Um passeio privado pelos três bairros mais emblemáticos de Lisboa, com paragens para fotografias nos miradouros.",
    long: "Suba pelas colinas mais antigas de Lisboa. Em Alfama, as ruelas sinuosas guardam a alma do fado; na Mouraria, o bairro multicultural onde a cidade nasceu e se reinventa; na Graça, os miradouros abrem-se sobre os telhados e o Tejo. Um percurso privado, conduzido por um guia local certificado, com tempo para parar, fotografar e sentir.",
    route: "Percurso", routeItems: ["Alfama", "Mouraria", "Graça", "Miradouros e locais de interesse dos bairros históricos"],
    features: "Características", featureItems: ["Passeio privado", "Visita guiada", "Paragens para fotografias", "Guia local certificado"],
    included: "Incluído", includedItems: ["Visita guiada"], notIncluded: "Não incluído", notIncludedItems: ["Despesas pessoais"],
    availability: "Disponibilidade", seoDesc: "Passeio privado de TukTuk por Alfama, Mouraria e Graça, 1h30, até 6 passageiros, com guia local certificado.",
  },
  tours: {
    seoTitle: "Passeios de Tuk Tuk em Lisboa | Tuktukpedrolisbon",
    seoDesc: "Passeios privados de TukTuk em Lisboa: Alfama, Mouraria & Graça, passeios personalizados e experiências especiais.",
    title: "Passeios e experiências", intro: "Experiências privadas pelos bairros históricos de Lisboa, conduzidas por um guia local certificado.",
    customName: "Passeios personalizados", customShort: "Diga-nos o que gostaria de ver e criamos um percurso à sua medida.",
    customTitle: "Um passeio desenhado para si", customText: "Cada visitante tem curiosidades diferentes. Indique a duração, os locais que gostaria de conhecer e o idioma, e o Pedro responde com uma proposta adaptada.",
    customCta: "Solicitar uma experiência personalizada", customSeoDesc: "Passeios de TukTuk personalizados em Lisboa, adaptados às suas preferências.",
    specialName: "Experiências especiais", specialShort: "Experiências românticas, gastronómicas, eventos e serviços para hotéis, agências e cruzeiros.",
    specialText: "Serviços disponibilizados sob consulta. Contacte-nos para conhecer condições e disponibilidade.",
    specialItems: ["Experiências românticas", "Experiências gastronómicas", "Eventos especiais", "Serviços para hotéis e agências", "Serviços para passageiros de cruzeiros"],
    specialCta: "Consultar disponibilidade", specialSeoDesc: "Experiências especiais de TukTuk em Lisboa sob consulta: românticas, gastronómicas, eventos, hotéis e cruzeiros.",
  },
  about: {
    seoTitle: "Sobre nós | Pedro Azevedo Lemos, guia local em Lisboa",
    seoDesc: "Conheça Pedro Azevedo Lemos, guia local certificado que conduz os passeios privados de TukTuk da Tuktukpedrolisbon em Lisboa.",
    title: "Lisboa não é apenas uma cidade para visitar. É uma cidade para sentir.",
    intro: "Por trás de cada passeio está uma pessoa: Pedro Azevedo Lemos, guia local certificado e condutor do seu TukTuk.",
    storyTitle: "A ligação a Lisboa", storyText: "[Texto a fornecer pelo Pedro: a sua história pessoal com Lisboa e a experiência como guia.]",
    philosophyTitle: "A filosofia dos passeios privados", philosophyText: "Sem grupos e sem roteiros rígidos. Cada passeio é privado e adaptado a quem o faz, para que conheça Lisboa com tempo, conforto e autenticidade, pelos bairros históricos que o Pedro conhece de perto.",
    certTitle: "Certificação e identificação", certItems: ["Certificado Profissional de Animação Turística", "Registo Nacional de Agentes de Animação Turística: RNAAT 67/2026", "Responsável: Pedro Azevedo Lemos"],
    languagesTitle: "Idiomas falados",
  },
  fleet: {
    seoTitle: "A nossa frota | TukTuk Factory Limo elétrico em Lisboa",
    seoDesc: "TukTuk Factory Limo elétrico com capacidade até 6 passageiros e proteção contra chuva e vento.",
    title: "A nossa frota", intro: "Um único veículo, cuidado ao pormenor: o TukTuk Factory Limo.",
    specs: [["Motorização elétrica", "Silencioso e sem emissões no centro histórico."], ["Até 6 passageiros", "Espaço para famílias e pequenos grupos."], ["Proteção contra chuva e vento", "Conforto em qualquer estação."], ["Manutenção trimestral", "Revisões periódicas a cada três meses."]],
    comfort: "Conforto para descobrir os bairros históricos de Lisboa de perto, com toda a privacidade.",
    exterior: "Exterior do TukTuk", interior: "Interior do TukTuk",
  },
  gallery: {
    seoTitle: "Galeria | Tuktukpedrolisbon", seoDesc: "Fotografias do TukTuk, do guia e dos bairros históricos de Lisboa.",
    title: "Galeria", intro: "As fotografias reais dos passeios serão publicadas aqui em breve.",
    all: "Todas", cats: ["O nosso TukTuk", "O nosso guia", "Lisboa histórica", "Miradouros", "Experiências e passageiros"],
    video: "Vídeos", videoSoon: "Espaço reservado para vídeos promocionais.", close: "Fechar",
  },
  reviews: {
    seoTitle: "Avaliações | Tuktukpedrolisbon", seoDesc: "Avaliações dos passeios privados de TukTuk da Tuktukpedrolisbon em Lisboa.",
    title: "Avaliações", rating: "5,0", count: "43 avaliações no Google",
    note: "Classificação e número de avaliações indicados pelo operador. Consulte as avaliações originais no Google.",
    cta: "Ver avaliações no Google", testimonials: "Testemunhos", testimonialsSoon: "Os testemunhos de clientes serão publicados aqui, com autorização dos próprios.",
  },
  booking: {
    seoTitle: "Reservas | Passeio privado de Tuk Tuk em Lisboa", seoDesc: "Peça a reserva do seu passeio privado de TukTuk em Lisboa. O operador confirma disponibilidade e pagamento.",
    title: "Pedido de reserva", intro: "Preencha o pedido. O Pedro confirma a disponibilidade e envia as instruções de pagamento.",
    conditionsTitle: "Condições de reserva",
    conditions: [["Antecedência recomendada", "48 horas."], ["Cancelamento", "Devolução até 48 horas antes do passeio."], ["Mau tempo", "Cancelamento apenas em condições extremas, com sugestão de alteração de data."], ["Pagamento", "Antecipado, valor total."], ["Métodos aceites", "Numerário, MB WAY, cartões Multibanco/Visa/Mastercard e link de pagamento Stripe."], ["Crianças", "Condições especiais para crianças dos 3 aos 10 anos — valor a confirmar."]],
  },
  form: {
    tour: "Passeio", date: "Data pretendida", time: "Hora pretendida", passengers: "Número de passageiros",
    language: "Idioma pretendido", name: "Nome", email: "Email", phone: "Telefone", pickup: "Pretende recolha no hotel?",
    yes: "Sim", no: "Não", pickupLocation: "Local de recolha", notes: "Observações adicionais", duration: "Duração pretendida",
    places: "Locais que gostaria de conhecer", message: "Mensagem", submit: "Enviar pedido", send: "Enviar mensagem",
    sending: "A enviar…", select: "Selecionar", required: "Campo obrigatório", invalidEmail: "Email inválido",
    successTitle: "Pedido enviado", successText: "Obrigado! Recebemos o seu pedido. Isto não é ainda uma confirmação: o Pedro vai verificar a disponibilidade e responder-lhe com a confirmação e as instruções de pagamento.",
    contactSuccess: "Obrigado! A sua mensagem foi enviada. Responderemos com a maior brevidade.",
    error: "Não foi possível enviar. Tente novamente ou contacte-nos por WhatsApp.", privacy: "Os seus dados são usados apenas para responder ao pedido.",
    langOptions: ["Português", "Inglês", "Espanhol", "Francês"],
  },
  contact: {
    seoTitle: "Contactos | Tuktukpedrolisbon", seoDesc: "Contacte a Tuktukpedrolisbon: telefone, WhatsApp, email e ponto de encontro na Rua do Comércio, 39, Lisboa.",
    title: "Contactos", intro: "Fale diretamente com o Pedro.", phone: "Telefone / WhatsApp", meeting: "Ponto de encontro",
    hoursTitle: "Horário", formTitle: "Envie uma mensagem",
  },
  footer: {
    tagline: "Passeios privados de TukTuk em Lisboa com guia local certificado.", navigation: "Navegação", legal: "Informação legal",
    terms: "Termos e Condições", privacy: "Política de Privacidade", cookies: "Política de Cookies", complaints: "Livro de Reclamações Eletrónico",
    social: "Redes sociais", rights: "Todos os direitos reservados.",
  },
  legal: {
    draft: "Texto-base sujeito a validação pelo operador antes da publicação.",
    termsTitle: "Termos e Condições", privacyTitle: "Política de Privacidade", cookiesTitle: "Política de Cookies",
    termsBody: ["Os serviços são prestados por Pedro Azevedo Lemos, RNAAT 67/2026, Lisboa.", "Os pedidos de reserva enviados pelo site não constituem confirmação. A reserva fica confirmada após resposta do operador e pagamento antecipado do valor total.", "Cancelamentos com devolução até 48 horas antes do passeio. Em caso de mau tempo extremo, é sugerida uma alteração de data."],
    privacyBody: ["Responsável pelo tratamento: Pedro Azevedo Lemos — pedroazevedolemos@gmail.com.", "Recolhemos apenas os dados necessários para responder a pedidos de reserva e contacto (nome, email, telefone e detalhes do passeio).", "Os dados não são vendidos nem partilhados com terceiros para fins de marketing. Pode pedir o acesso, retificação ou eliminação dos seus dados por email."],
    cookiesBody: ["Este site utiliza apenas armazenamento técnico essencial, como a memória da sua escolha sobre este aviso.", "O mapa incorporado é fornecido por um serviço externo, que pode definir os seus próprios cookies ao ser carregado."],
  },
  cookie: { text: "Usamos apenas armazenamento essencial para o funcionamento do site.", ok: "Aceitar", more: "Saber mais" },
  notFound: "Página não encontrada",
};

type Dict = typeof pt;

const en: Dict = {
  nav: { home: "Home", about: "About us", tours: "Tours", fleet: "Fleet", gallery: "Gallery", reviews: "Reviews", booking: "Booking", contact: "Contact", bookNow: "Book now", menu: "Menu", language: "Language" },
  common: {
    certifiedGuide: "Certified guide", private: "Private tours", electric: "Electric TukTuk", upTo6: "Up to 6 passengers",
    duration: "Duration", price: "Price", capacity: "Capacity", languages: "Languages", meeting: "Departure & return",
    langList: "Portuguese, English, Spanish and French", details: "View details", placeholder: "Placeholder photo",
    priceNote: "Indicative price, to be confirmed by the operator.", onRequest: "On request", hours: "Every day, 8 am – 6 pm",
    viewMap: "View location on map", whatsappMsg: "Hi Pedro! I'd like some information about your private TukTuk tours in Lisbon.",
    whatsapp: "Chat on WhatsApp", passengers: "passengers",
  },
  home: {
    seoTitle: "Tuktukpedrolisbon | Private Tuk Tuk Tours in Lisbon",
    seoDesc: "Private electric TukTuk tours in Lisbon with a certified local guide. Alfama, Mouraria and Graça. RNAAT 67/2026.",
    heroSub: "Discover Lisbon through the eyes of a certified local guide.", ctaBook: "Book a Private Tour", ctaTours: "Explore the Tours",
    expKicker: "The experience", expTitle: "Lisbon at your own pace, seen differently",
    expText: "Cobbled lanes holding centuries of stories, viewpoints where the light changes by the hour, streets where fado still drifts from open windows. In a quiet, comfortable electric TukTuk, you explore Lisbon on a tour that is yours alone — no groups, no rush, with someone who knows the city from the inside.",
    featuredKicker: "Featured tour", discoverTour: "Discover this tour",
    whyKicker: "Why Tuktukpedrolisbon?", whyTitle: "An experience designed around you",
    why: [["Private & tailored", "The tour is just for you and your companions, shaped around your interests and pace."], ["Certified local guide", "Professional Tourism Activity Certificate, officially registered under RNAAT 67/2026."], ["Comfortable electric vehicle", "Electric TukTuk Factory Limo with rain and wind protection."], ["Authentic Lisbon", "Stories, hidden corners and viewpoints of the old quarters, told by a local."]],
    guideKicker: "Meet your guide", guideText: "Pedro Azevedo Lemos is a certified local guide who personally drives every tour. He speaks Portuguese, English, Spanish and French and shares Lisbon with the warmth of someone who knows it closely.",
    guideCta: "Meet Pedro", reviewsKicker: "Reviews", reviewsText: "5 stars from 43 Google reviews, as reported by the operator.", reviewsCta: "See reviews",
    galleryKicker: "Gallery", galleryCta: "See the full gallery", finalTitle: "Ready to discover the real Lisbon?", finalCta: "Book Your Private Tour",
  },
  tour1: {
    name: "Alfama, Mouraria & Graça", duration: "1h30", price: "€150",
    short: "A private tour through Lisbon's three most iconic quarters, with photo stops at the viewpoints.",
    long: "Climb Lisbon's oldest hills. In Alfama, winding alleys keep the soul of fado; in Mouraria, the multicultural quarter where the city was born and keeps reinventing itself; in Graça, viewpoints open over the rooftops and the Tagus. A private route led by a certified local guide, with time to stop, photograph and take it all in.",
    route: "Route", routeItems: ["Alfama", "Mouraria", "Graça", "Viewpoints and points of interest in the historic quarters"],
    features: "Highlights", featureItems: ["Private tour", "Guided visit", "Photo stops", "Certified local guide"],
    included: "Included", includedItems: ["Guided visit"], notIncluded: "Not included", notIncludedItems: ["Personal expenses"],
    availability: "Availability", seoDesc: "Private TukTuk tour of Alfama, Mouraria and Graça, 1h30, up to 6 passengers, with a certified local guide.",
  },
  tours: {
    seoTitle: "Lisbon Tuk Tuk Tours | Tuktukpedrolisbon", seoDesc: "Private TukTuk tours in Lisbon: Alfama, Mouraria & Graça, tailor-made tours and special experiences.",
    title: "Tours & experiences", intro: "Private experiences through Lisbon's historic quarters, led by a certified local guide.",
    customName: "Tailor-made tours", customShort: "Tell us what you'd love to see and we'll design a route around you.",
    customTitle: "A tour designed for you", customText: "Every traveller is curious about different things. Share the duration, places and language you'd like, and Pedro will reply with a tailored proposal.",
    customCta: "Request a tailor-made experience", customSeoDesc: "Tailor-made TukTuk tours in Lisbon, shaped around your preferences.",
    specialName: "Special experiences", specialShort: "Romantic and food experiences, events, and services for hotels, agencies and cruise passengers.",
    specialText: "Available on request. Get in touch for conditions and availability.",
    specialItems: ["Romantic experiences", "Food experiences", "Special events", "Services for hotels and agencies", "Services for cruise passengers"],
    specialCta: "Check availability", specialSeoDesc: "Special TukTuk experiences in Lisbon on request: romantic, food, events, hotels and cruises.",
  },
  about: {
    seoTitle: "About us | Pedro Azevedo Lemos, Lisbon local guide", seoDesc: "Meet Pedro Azevedo Lemos, the certified local guide behind Tuktukpedrolisbon's private TukTuk tours in Lisbon.",
    title: "Lisbon isn't just a city to visit. It's a city to feel.", intro: "Behind every tour is one person: Pedro Azevedo Lemos, certified local guide and the driver of your TukTuk.",
    storyTitle: "A bond with Lisbon", storyText: "[Text to be provided by Pedro: his personal story with Lisbon and experience as a guide.]",
    philosophyTitle: "The private tour philosophy", philosophyText: "No groups, no rigid scripts. Every tour is private and shaped around you, so you get to know Lisbon with time, comfort and authenticity, through the historic quarters Pedro knows by heart.",
    certTitle: "Certification & registration", certItems: ["Professional Tourism Activity Certificate", "National Register of Tourism Activity Operators: RNAAT 67/2026", "Operator: Pedro Azevedo Lemos"], languagesTitle: "Languages spoken",
  },
  fleet: {
    seoTitle: "Our fleet | Electric TukTuk Factory Limo in Lisbon", seoDesc: "Electric TukTuk Factory Limo for up to 6 passengers, with rain and wind protection.",
    title: "Our fleet", intro: "One vehicle, looked after in every detail: the TukTuk Factory Limo.",
    specs: [["Electric motor", "Quiet and emission-free in the historic centre."], ["Up to 6 passengers", "Room for families and small groups."], ["Rain & wind protection", "Comfort in every season."], ["Quarterly servicing", "Regular maintenance every three months."]],
    comfort: "Comfort to explore Lisbon's historic quarters up close, in complete privacy.", exterior: "TukTuk exterior", interior: "TukTuk interior",
  },
  gallery: {
    seoTitle: "Gallery | Tuktukpedrolisbon", seoDesc: "Photos of the TukTuk, the guide and Lisbon's historic quarters.", title: "Gallery", intro: "Real photos from the tours will be published here soon.",
    all: "All", cats: ["Our TukTuk", "Your guide", "Historic Lisbon", "Viewpoints", "Experiences & guests"], video: "Videos", videoSoon: "Reserved space for promotional videos.", close: "Close",
  },
  reviews: {
    seoTitle: "Reviews | Tuktukpedrolisbon", seoDesc: "Reviews of Tuktukpedrolisbon's private TukTuk tours in Lisbon.", title: "Reviews", rating: "5.0", count: "43 Google reviews",
    note: "Rating and review count as reported by the operator. See the original reviews on Google.", cta: "See reviews on Google", testimonials: "Testimonials",
    testimonialsSoon: "Guest testimonials will be published here, with their permission.",
  },
  booking: {
    seoTitle: "Booking | Private Tuk Tuk Tour in Lisbon", seoDesc: "Request your private TukTuk tour in Lisbon. The operator confirms availability and payment.",
    title: "Booking request", intro: "Fill in your request. Pedro will confirm availability and send payment instructions.", conditionsTitle: "Booking conditions",
    conditions: [["Recommended notice", "48 hours."], ["Cancellation", "Refund up to 48 hours before the tour."], ["Bad weather", "Cancelled only in extreme conditions, with a new date suggested."], ["Payment", "Full amount in advance."], ["Accepted methods", "Cash, MB WAY, Multibanco/Visa/Mastercard cards and Stripe payment link."], ["Children", "Special conditions for children aged 3 to 10 — amount to be confirmed."]],
  },
  form: {
    tour: "Tour", date: "Preferred date", time: "Preferred time", passengers: "Number of passengers", language: "Preferred language", name: "Name", email: "Email", phone: "Phone",
    pickup: "Would you like hotel pick-up?", yes: "Yes", no: "No", pickupLocation: "Pick-up location", notes: "Additional notes", duration: "Preferred duration",
    places: "Places you'd like to see", message: "Message", submit: "Send request", send: "Send message", sending: "Sending…", select: "Select", required: "Required field", invalidEmail: "Invalid email",
    successTitle: "Request sent", successText: "Thank you! We've received your request. This is not yet a confirmation: Pedro will check availability and reply with confirmation and payment instructions.",
    contactSuccess: "Thank you! Your message has been sent. We'll reply as soon as possible.", error: "We couldn't send it. Please try again or reach us on WhatsApp.",
    privacy: "Your details are only used to reply to your request.", langOptions: ["Portuguese", "English", "Spanish", "French"],
  },
  contact: { seoTitle: "Contact | Tuktukpedrolisbon", seoDesc: "Contact Tuktukpedrolisbon: phone, WhatsApp, email and meeting point at Rua do Comércio, 39, Lisbon.", title: "Contact", intro: "Talk to Pedro directly.", phone: "Phone / WhatsApp", meeting: "Meeting point", hoursTitle: "Hours", formTitle: "Send a message" },
  footer: { tagline: "Private TukTuk tours in Lisbon with a certified local guide.", navigation: "Navigation", legal: "Legal", terms: "Terms & Conditions", privacy: "Privacy Policy", cookies: "Cookie Policy", complaints: "Electronic Complaints Book", social: "Social", rights: "All rights reserved." },
  legal: {
    draft: "Draft text, subject to the operator's review before publication.", termsTitle: "Terms & Conditions", privacyTitle: "Privacy Policy", cookiesTitle: "Cookie Policy",
    termsBody: ["Services are provided by Pedro Azevedo Lemos, RNAAT 67/2026, Lisbon.", "Booking requests sent through this site are not confirmations. A booking is confirmed once the operator replies and the full amount is paid in advance.", "Cancellations are refunded up to 48 hours before the tour. In extreme weather a new date is suggested."],
    privacyBody: ["Data controller: Pedro Azevedo Lemos — pedroazevedolemos@gmail.com.", "We only collect the data needed to answer booking and contact requests (name, email, phone and tour details).", "Your data is never sold or shared for marketing. You can request access, correction or deletion by email."],
    cookiesBody: ["This site only uses essential storage, such as remembering your choice on this notice.", "The embedded map is provided by an external service, which may set its own cookies when loaded."],
  },
  cookie: { text: "We only use essential storage to make this site work.", ok: "Accept", more: "Learn more" },
  notFound: "Page not found",
};

const es: Dict = {
  nav: { home: "Inicio", about: "Sobre nosotros", tours: "Tours", fleet: "Flota", gallery: "Galería", reviews: "Opiniones", booking: "Reservas", contact: "Contacto", bookNow: "Reservar ahora", menu: "Menú", language: "Idioma" },
  common: {
    certifiedGuide: "Guía certificado", private: "Tours privados", electric: "TukTuk eléctrico", upTo6: "Hasta 6 pasajeros", duration: "Duración", price: "Precio", capacity: "Capacidad",
    languages: "Idiomas", meeting: "Salida y llegada", langList: "Portugués, inglés, español y francés", details: "Ver detalles", placeholder: "Foto provisional",
    priceNote: "Precio orientativo, pendiente de confirmación por el operador.", onRequest: "Bajo consulta", hours: "Todos los días, 08:00 – 18:00", viewMap: "Ver ubicación en el mapa",
    whatsappMsg: "¡Hola Pedro! Me gustaría recibir información sobre los tours privados en TukTuk por Lisboa.", whatsapp: "Escribir por WhatsApp", passengers: "pasajeros",
  },
  home: {
    seoTitle: "Tuktukpedrolisbon | Tours privados en Tuk Tuk por Lisboa", seoDesc: "Tours privados en TukTuk eléctrico por Lisboa con guía local certificado. Alfama, Mouraria y Graça. RNAAT 67/2026.",
    heroSub: "Descubre Lisboa a través de los ojos de un guía local certificado.", ctaBook: "Reservar tour privado", ctaTours: "Descubrir los tours",
    expKicker: "La experiencia", expTitle: "Lisboa a tu ritmo, de otra manera",
    expText: "Calles empedradas con siglos de historia, miradores donde la luz cambia cada hora, rincones donde aún suena el fado. En un TukTuk eléctrico, cómodo y silencioso, recorres Lisboa en un tour solo para ti — sin grupos, sin prisas, con alguien que conoce la ciudad por dentro.",
    featuredKicker: "Tour destacado", discoverTour: "Descubrir este tour", whyKicker: "¿Por qué Tuktukpedrolisbon?", whyTitle: "Una experiencia pensada para ti",
    why: [["Privado y personalizado", "El tour es solo para ti y tus acompañantes, adaptado a vuestros intereses y ritmo."], ["Guía local certificado", "Certificado Profesional de Animación Turística y actividad registrada en el RNAAT 67/2026."], ["Vehículo eléctrico cómodo", "TukTuk Factory Limo eléctrico con protección contra lluvia y viento."], ["Lisboa auténtica", "Historias, rincones y miradores de los barrios históricos, contados por alguien de aquí."]],
    guideKicker: "Conoce a tu guía", guideText: "Pedro Azevedo Lemos es guía local certificado y conduce personalmente cada tour. Habla portugués, inglés, español y francés y comparte Lisboa con la cercanía de quien la conoce bien.",
    guideCta: "Conocer a Pedro", reviewsKicker: "Opiniones", reviewsText: "5 estrellas en 43 opiniones de Google, según datos indicados por el operador.", reviewsCta: "Ver opiniones",
    galleryKicker: "Galería", galleryCta: "Ver la galería completa", finalTitle: "¿Listo para descubrir la verdadera Lisboa?", finalCta: "Reserva tu tour privado",
  },
  tour1: {
    name: "Alfama, Mouraria & Graça", duration: "1h30", price: "150 €", short: "Un tour privado por los tres barrios más emblemáticos de Lisboa, con paradas para fotos en los miradores.",
    long: "Sube por las colinas más antiguas de Lisboa. En Alfama, las callejuelas guardan el alma del fado; en Mouraria, el barrio multicultural donde nació la ciudad y donde se reinventa; en Graça, los miradores se abren sobre los tejados y el Tajo. Un recorrido privado con un guía local certificado, con tiempo para parar, fotografiar y sentir.",
    route: "Recorrido", routeItems: ["Alfama", "Mouraria", "Graça", "Miradores y lugares de interés de los barrios históricos"], features: "Características", featureItems: ["Tour privado", "Visita guiada", "Paradas para fotos", "Guía local certificado"],
    included: "Incluido", includedItems: ["Visita guiada"], notIncluded: "No incluido", notIncludedItems: ["Gastos personales"], availability: "Disponibilidad",
    seoDesc: "Tour privado en TukTuk por Alfama, Mouraria y Graça, 1h30, hasta 6 pasajeros, con guía local certificado.",
  },
  tours: {
    seoTitle: "Tours en Tuk Tuk por Lisboa | Tuktukpedrolisbon", seoDesc: "Tours privados en TukTuk por Lisboa: Alfama, Mouraria & Graça, tours a medida y experiencias especiales.",
    title: "Tours y experiencias", intro: "Experiencias privadas por los barrios históricos de Lisboa, con un guía local certificado.", customName: "Tours a medida", customShort: "Cuéntanos qué te gustaría ver y diseñamos una ruta para ti.",
    customTitle: "Un tour diseñado para ti", customText: "Cada viajero tiene curiosidades distintas. Indica la duración, los lugares y el idioma, y Pedro te responderá con una propuesta a medida.",
    customCta: "Solicitar una experiencia a medida", customSeoDesc: "Tours en TukTuk a medida por Lisboa, adaptados a tus preferencias.", specialName: "Experiencias especiales",
    specialShort: "Experiencias románticas y gastronómicas, eventos y servicios para hoteles, agencias y cruceros.", specialText: "Disponibles bajo consulta. Contáctanos para conocer condiciones y disponibilidad.",
    specialItems: ["Experiencias románticas", "Experiencias gastronómicas", "Eventos especiales", "Servicios para hoteles y agencias", "Servicios para pasajeros de cruceros"], specialCta: "Consultar disponibilidad",
    specialSeoDesc: "Experiencias especiales en TukTuk por Lisboa bajo consulta: románticas, gastronómicas, eventos, hoteles y cruceros.",
  },
  about: {
    seoTitle: "Sobre nosotros | Pedro Azevedo Lemos, guía local en Lisboa", seoDesc: "Conoce a Pedro Azevedo Lemos, el guía local certificado detrás de los tours privados en TukTuk de Tuktukpedrolisbon.",
    title: "Lisboa no es solo una ciudad para visitar. Es una ciudad para sentir.", intro: "Detrás de cada tour hay una persona: Pedro Azevedo Lemos, guía local certificado y conductor de tu TukTuk.",
    storyTitle: "Su vínculo con Lisboa", storyText: "[Texto a facilitar por Pedro: su historia personal con Lisboa y su experiencia como guía.]", philosophyTitle: "La filosofía de los tours privados",
    philosophyText: "Sin grupos ni guiones rígidos. Cada tour es privado y adaptado a ti, para que conozcas Lisboa con tiempo, comodidad y autenticidad, por los barrios históricos que Pedro conoce de memoria.",
    certTitle: "Certificación e identificación", certItems: ["Certificado Profesional de Animación Turística", "Registro Nacional de Agentes de Animación Turística: RNAAT 67/2026", "Responsable: Pedro Azevedo Lemos"], languagesTitle: "Idiomas",
  },
  fleet: {
    seoTitle: "Nuestra flota | TukTuk Factory Limo eléctrico en Lisboa", seoDesc: "TukTuk Factory Limo eléctrico para hasta 6 pasajeros, con protección contra lluvia y viento.",
    title: "Nuestra flota", intro: "Un único vehículo, cuidado al detalle: el TukTuk Factory Limo.",
    specs: [["Motor eléctrico", "Silencioso y sin emisiones en el centro histórico."], ["Hasta 6 pasajeros", "Espacio para familias y grupos pequeños."], ["Protección contra lluvia y viento", "Comodidad en cualquier estación."], ["Mantenimiento trimestral", "Revisiones periódicas cada tres meses."]],
    comfort: "Comodidad para descubrir de cerca los barrios históricos de Lisboa, con total privacidad.", exterior: "Exterior del TukTuk", interior: "Interior del TukTuk",
  },
  gallery: {
    seoTitle: "Galería | Tuktukpedrolisbon", seoDesc: "Fotos del TukTuk, del guía y de los barrios históricos de Lisboa.", title: "Galería", intro: "Pronto publicaremos aquí las fotos reales de los tours.",
    all: "Todas", cats: ["Nuestro TukTuk", "Tu guía", "Lisboa histórica", "Miradores", "Experiencias y pasajeros"], video: "Vídeos", videoSoon: "Espacio reservado para vídeos promocionales.", close: "Cerrar",
  },
  reviews: {
    seoTitle: "Opiniones | Tuktukpedrolisbon", seoDesc: "Opiniones sobre los tours privados en TukTuk de Tuktukpedrolisbon en Lisboa.", title: "Opiniones", rating: "5,0", count: "43 opiniones en Google",
    note: "Valoración y número de opiniones indicados por el operador. Consulta las opiniones originales en Google.", cta: "Ver opiniones en Google", testimonials: "Testimonios",
    testimonialsSoon: "Aquí se publicarán testimonios de clientes, con su autorización.",
  },
  booking: {
    seoTitle: "Reservas | Tour privado en Tuk Tuk por Lisboa", seoDesc: "Solicita tu tour privado en TukTuk por Lisboa. El operador confirma disponibilidad y pago.", title: "Solicitud de reserva",
    intro: "Completa la solicitud. Pedro confirmará la disponibilidad y te enviará las instrucciones de pago.", conditionsTitle: "Condiciones de reserva",
    conditions: [["Antelación recomendada", "48 horas."], ["Cancelación", "Reembolso hasta 48 horas antes del tour."], ["Mal tiempo", "Cancelación solo en condiciones extremas, con propuesta de cambio de fecha."], ["Pago", "Por adelantado, importe total."], ["Métodos aceptados", "Efectivo, MB WAY, tarjetas Multibanco/Visa/Mastercard y enlace de pago Stripe."], ["Niños", "Condiciones especiales para niños de 3 a 10 años — importe por confirmar."]],
  },
  form: {
    tour: "Tour", date: "Fecha deseada", time: "Hora deseada", passengers: "Número de pasajeros", language: "Idioma deseado", name: "Nombre", email: "Email", phone: "Teléfono",
    pickup: "¿Desea recogida en el hotel?", yes: "Sí", no: "No", pickupLocation: "Lugar de recogida", notes: "Observaciones", duration: "Duración deseada", places: "Lugares que te gustaría conocer",
    message: "Mensaje", submit: "Enviar solicitud", send: "Enviar mensaje", sending: "Enviando…", select: "Seleccionar", required: "Campo obligatorio", invalidEmail: "Email no válido",
    successTitle: "Solicitud enviada", successText: "¡Gracias! Hemos recibido tu solicitud. Aún no es una confirmación: Pedro comprobará la disponibilidad y te responderá con la confirmación y las instrucciones de pago.",
    contactSuccess: "¡Gracias! Tu mensaje se ha enviado. Responderemos lo antes posible.", error: "No se ha podido enviar. Inténtalo de nuevo o escríbenos por WhatsApp.",
    privacy: "Tus datos solo se usan para responder a tu solicitud.", langOptions: ["Portugués", "Inglés", "Español", "Francés"],
  },
  contact: { seoTitle: "Contacto | Tuktukpedrolisbon", seoDesc: "Contacta con Tuktukpedrolisbon: teléfono, WhatsApp, email y punto de encuentro en Rua do Comércio, 39, Lisboa.", title: "Contacto", intro: "Habla directamente con Pedro.", phone: "Teléfono / WhatsApp", meeting: "Punto de encuentro", hoursTitle: "Horario", formTitle: "Envía un mensaje" },
  footer: { tagline: "Tours privados en TukTuk por Lisboa con guía local certificado.", navigation: "Navegación", legal: "Información legal", terms: "Términos y condiciones", privacy: "Política de privacidad", cookies: "Política de cookies", complaints: "Libro de Reclamaciones Electrónico", social: "Redes sociales", rights: "Todos los derechos reservados." },
  legal: {
    draft: "Texto base sujeto a validación por el operador antes de su publicación.", termsTitle: "Términos y condiciones", privacyTitle: "Política de privacidad", cookiesTitle: "Política de cookies",
    termsBody: ["Los servicios los presta Pedro Azevedo Lemos, RNAAT 67/2026, Lisboa.", "Las solicitudes enviadas por esta web no son confirmaciones. La reserva se confirma tras la respuesta del operador y el pago anticipado del importe total.", "Cancelaciones con reembolso hasta 48 horas antes del tour. En caso de mal tiempo extremo, se propone un cambio de fecha."],
    privacyBody: ["Responsable del tratamiento: Pedro Azevedo Lemos — pedroazevedolemos@gmail.com.", "Solo recogemos los datos necesarios para responder a solicitudes de reserva y contacto (nombre, email, teléfono y detalles del tour).", "Tus datos no se venden ni se comparten con fines de marketing. Puedes solicitar acceso, rectificación o eliminación por email."],
    cookiesBody: ["Esta web solo usa almacenamiento técnico esencial, como recordar tu elección sobre este aviso.", "El mapa integrado lo proporciona un servicio externo, que puede instalar sus propias cookies al cargarse."],
  },
  cookie: { text: "Solo usamos almacenamiento esencial para el funcionamiento de la web.", ok: "Aceptar", more: "Más información" },
  notFound: "Página no encontrada",
};

const fr: Dict = {
  nav: { home: "Accueil", about: "À propos", tours: "Visites", fleet: "Véhicule", gallery: "Galerie", reviews: "Avis", booking: "Réservation", contact: "Contact", bookNow: "Réserver", menu: "Menu", language: "Langue" },
  common: {
    certifiedGuide: "Guide certifié", private: "Visites privées", electric: "TukTuk électrique", upTo6: "Jusqu'à 6 passagers", duration: "Durée", price: "Prix", capacity: "Capacité",
    languages: "Langues", meeting: "Départ et arrivée", langList: "Portugais, anglais, espagnol et français", details: "Voir les détails", placeholder: "Photo provisoire",
    priceNote: "Prix indicatif, à confirmer par l'opérateur.", onRequest: "Sur demande", hours: "Tous les jours, 8h – 18h", viewMap: "Voir sur la carte",
    whatsappMsg: "Bonjour Pedro ! J'aimerais avoir des informations sur vos visites privées en TukTuk à Lisbonne.", whatsapp: "Écrire sur WhatsApp", passengers: "passagers",
  },
  home: {
    seoTitle: "Tuktukpedrolisbon | Visites privées en Tuk Tuk à Lisbonne", seoDesc: "Visites privées en TukTuk électrique à Lisbonne avec un guide local certifié. Alfama, Mouraria et Graça. RNAAT 67/2026.",
    heroSub: "Découvrez Lisbonne à travers les yeux d'un guide local certifié.", ctaBook: "Réserver une visite privée", ctaTours: "Découvrir les visites",
    expKicker: "L'expérience", expTitle: "Lisbonne à votre rythme, autrement",
    expText: "Des ruelles pavées chargées de siècles d'histoire, des belvédères où la lumière change d'heure en heure, des rues où l'on entend encore le fado. À bord d'un TukTuk électrique, confortable et silencieux, vous découvrez Lisbonne lors d'une visite rien qu'à vous — sans groupe, sans hâte, avec quelqu'un qui connaît la ville de l'intérieur.",
    featuredKicker: "Visite à la une", discoverTour: "Découvrir cette visite", whyKicker: "Pourquoi Tuktukpedrolisbon ?", whyTitle: "Une expérience pensée pour vous",
    why: [["Privée et sur mesure", "La visite est réservée à vous et vos proches, adaptée à vos envies et à votre rythme."], ["Guide local certifié", "Certificat professionnel d'animation touristique, activité enregistrée au RNAAT 67/2026."], ["Véhicule électrique confortable", "TukTuk Factory Limo électrique, protégé de la pluie et du vent."], ["Lisbonne authentique", "Histoires, recoins et belvédères des quartiers historiques, racontés par un habitant."]],
    guideKicker: "Votre guide", guideText: "Pedro Azevedo Lemos est guide local certifié et conduit lui-même chaque visite. Il parle portugais, anglais, espagnol et français et partage Lisbonne avec la proximité de celui qui la connaît intimement.",
    guideCta: "Rencontrer Pedro", reviewsKicker: "Avis", reviewsText: "5 étoiles sur 43 avis Google, selon les données communiquées par l'opérateur.", reviewsCta: "Voir les avis",
    galleryKicker: "Galerie", galleryCta: "Voir toute la galerie", finalTitle: "Prêt à découvrir la vraie Lisbonne ?", finalCta: "Réservez votre visite privée",
  },
  tour1: {
    name: "Alfama, Mouraria & Graça", duration: "1h30", price: "150 €", short: "Une visite privée des trois quartiers les plus emblématiques de Lisbonne, avec des arrêts photo aux belvédères.",
    long: "Gravissez les plus anciennes collines de Lisbonne. À Alfama, les ruelles sinueuses gardent l'âme du fado ; à Mouraria, quartier multiculturel où la ville est née et se réinvente ; à Graça, les belvédères s'ouvrent sur les toits et le Tage. Un parcours privé avec un guide local certifié, avec le temps de s'arrêter, photographier et ressentir.",
    route: "Parcours", routeItems: ["Alfama", "Mouraria", "Graça", "Belvédères et lieux d'intérêt des quartiers historiques"], features: "Points forts", featureItems: ["Visite privée", "Visite guidée", "Arrêts photo", "Guide local certifié"],
    included: "Inclus", includedItems: ["Visite guidée"], notIncluded: "Non inclus", notIncludedItems: ["Dépenses personnelles"], availability: "Disponibilité",
    seoDesc: "Visite privée en TukTuk d'Alfama, Mouraria et Graça, 1h30, jusqu'à 6 passagers, avec un guide local certifié.",
  },
  tours: {
    seoTitle: "Visites en Tuk Tuk à Lisbonne | Tuktukpedrolisbon", seoDesc: "Visites privées en TukTuk à Lisbonne : Alfama, Mouraria & Graça, visites sur mesure et expériences spéciales.",
    title: "Visites et expériences", intro: "Des expériences privées dans les quartiers historiques de Lisbonne, avec un guide local certifié.", customName: "Visites sur mesure", customShort: "Dites-nous ce que vous aimeriez voir et nous créons un parcours pour vous.",
    customTitle: "Une visite conçue pour vous", customText: "Chaque voyageur a ses propres curiosités. Indiquez la durée, les lieux et la langue souhaités, et Pedro vous répondra avec une proposition sur mesure.",
    customCta: "Demander une expérience sur mesure", customSeoDesc: "Visites en TukTuk sur mesure à Lisbonne, adaptées à vos envies.", specialName: "Expériences spéciales",
    specialShort: "Expériences romantiques et gastronomiques, événements et services pour hôtels, agences et croisiéristes.", specialText: "Sur demande. Contactez-nous pour connaître les conditions et disponibilités.",
    specialItems: ["Expériences romantiques", "Expériences gastronomiques", "Événements spéciaux", "Services pour hôtels et agences", "Services pour passagers de croisière"], specialCta: "Vérifier les disponibilités",
    specialSeoDesc: "Expériences spéciales en TukTuk à Lisbonne sur demande : romantiques, gastronomiques, événements, hôtels et croisières.",
  },
  about: {
    seoTitle: "À propos | Pedro Azevedo Lemos, guide local à Lisbonne", seoDesc: "Rencontrez Pedro Azevedo Lemos, le guide local certifié derrière les visites privées en TukTuk de Tuktukpedrolisbon.",
    title: "Lisbonne n'est pas seulement une ville à visiter. C'est une ville à ressentir.", intro: "Derrière chaque visite, une personne : Pedro Azevedo Lemos, guide local certifié et conducteur de votre TukTuk.",
    storyTitle: "Un lien avec Lisbonne", storyText: "[Texte à fournir par Pedro : son histoire personnelle avec Lisbonne et son expérience de guide.]", philosophyTitle: "La philosophie des visites privées",
    philosophyText: "Pas de groupe ni de scénario figé. Chaque visite est privée et adaptée à vous, pour découvrir Lisbonne avec du temps, du confort et de l'authenticité, dans les quartiers historiques que Pedro connaît par cœur.",
    certTitle: "Certification et identification", certItems: ["Certificat professionnel d'animation touristique", "Registre national des opérateurs d'animation touristique : RNAAT 67/2026", "Responsable : Pedro Azevedo Lemos"], languagesTitle: "Langues parlées",
  },
  fleet: {
    seoTitle: "Notre véhicule | TukTuk Factory Limo électrique à Lisbonne", seoDesc: "TukTuk Factory Limo électrique jusqu'à 6 passagers, protégé de la pluie et du vent.",
    title: "Notre véhicule", intro: "Un seul véhicule, soigné dans les moindres détails : le TukTuk Factory Limo.",
    specs: [["Moteur électrique", "Silencieux et sans émissions dans le centre historique."], ["Jusqu'à 6 passagers", "De la place pour les familles et petits groupes."], ["Protection pluie et vent", "Confortable en toute saison."], ["Entretien trimestriel", "Révisions régulières tous les trois mois."]],
    comfort: "Le confort pour découvrir de près les quartiers historiques de Lisbonne, en toute intimité.", exterior: "Extérieur du TukTuk", interior: "Intérieur du TukTuk",
  },
  gallery: {
    seoTitle: "Galerie | Tuktukpedrolisbon", seoDesc: "Photos du TukTuk, du guide et des quartiers historiques de Lisbonne.", title: "Galerie", intro: "Les vraies photos des visites seront bientôt publiées ici.",
    all: "Toutes", cats: ["Notre TukTuk", "Votre guide", "Lisbonne historique", "Belvédères", "Expériences et passagers"], video: "Vidéos", videoSoon: "Espace réservé aux vidéos promotionnelles.", close: "Fermer",
  },
  reviews: {
    seoTitle: "Avis | Tuktukpedrolisbon", seoDesc: "Avis sur les visites privées en TukTuk de Tuktukpedrolisbon à Lisbonne.", title: "Avis", rating: "5,0", count: "43 avis Google",
    note: "Note et nombre d'avis communiqués par l'opérateur. Consultez les avis originaux sur Google.", cta: "Voir les avis sur Google", testimonials: "Témoignages",
    testimonialsSoon: "Les témoignages de clients seront publiés ici, avec leur accord.",
  },
  booking: {
    seoTitle: "Réservation | Visite privée en Tuk Tuk à Lisbonne", seoDesc: "Demandez votre visite privée en TukTuk à Lisbonne. L'opérateur confirme la disponibilité et le paiement.", title: "Demande de réservation",
    intro: "Remplissez votre demande. Pedro confirmera la disponibilité et vous enverra les instructions de paiement.", conditionsTitle: "Conditions de réservation",
    conditions: [["Délai recommandé", "48 heures."], ["Annulation", "Remboursement jusqu'à 48 heures avant la visite."], ["Mauvais temps", "Annulation uniquement en cas de conditions extrêmes, avec proposition d'une autre date."], ["Paiement", "Intégral, à l'avance."], ["Moyens acceptés", "Espèces, MB WAY, cartes Multibanco/Visa/Mastercard et lien de paiement Stripe."], ["Enfants", "Conditions spéciales pour les enfants de 3 à 10 ans — montant à confirmer."]],
  },
  form: {
    tour: "Visite", date: "Date souhaitée", time: "Heure souhaitée", passengers: "Nombre de passagers", language: "Langue souhaitée", name: "Nom", email: "Email", phone: "Téléphone",
    pickup: "Souhaitez-vous une prise en charge à l'hôtel ?", yes: "Oui", no: "Non", pickupLocation: "Lieu de prise en charge", notes: "Remarques", duration: "Durée souhaitée", places: "Lieux que vous aimeriez découvrir",
    message: "Message", submit: "Envoyer la demande", send: "Envoyer le message", sending: "Envoi…", select: "Choisir", required: "Champ obligatoire", invalidEmail: "Email invalide",
    successTitle: "Demande envoyée", successText: "Merci ! Nous avons bien reçu votre demande. Ce n'est pas encore une confirmation : Pedro va vérifier la disponibilité et vous répondre avec la confirmation et les instructions de paiement.",
    contactSuccess: "Merci ! Votre message a été envoyé. Nous vous répondrons au plus vite.", error: "L'envoi a échoué. Réessayez ou contactez-nous sur WhatsApp.",
    privacy: "Vos données servent uniquement à répondre à votre demande.", langOptions: ["Portugais", "Anglais", "Espagnol", "Français"],
  },
  contact: { seoTitle: "Contact | Tuktukpedrolisbon", seoDesc: "Contactez Tuktukpedrolisbon : téléphone, WhatsApp, email et point de rendez-vous Rua do Comércio, 39, Lisbonne.", title: "Contact", intro: "Parlez directement avec Pedro.", phone: "Téléphone / WhatsApp", meeting: "Point de rendez-vous", hoursTitle: "Horaires", formTitle: "Envoyer un message" },
  footer: { tagline: "Visites privées en TukTuk à Lisbonne avec un guide local certifié.", navigation: "Navigation", legal: "Informations légales", terms: "Conditions générales", privacy: "Politique de confidentialité", cookies: "Politique de cookies", complaints: "Livre de réclamations électronique", social: "Réseaux sociaux", rights: "Tous droits réservés." },
  legal: {
    draft: "Texte de base soumis à la validation de l'opérateur avant publication.", termsTitle: "Conditions générales", privacyTitle: "Politique de confidentialité", cookiesTitle: "Politique de cookies",
    termsBody: ["Les services sont fournis par Pedro Azevedo Lemos, RNAAT 67/2026, Lisbonne.", "Les demandes envoyées via ce site ne valent pas confirmation. La réservation est confirmée après réponse de l'opérateur et paiement intégral à l'avance.", "Annulation remboursée jusqu'à 48 heures avant la visite. En cas de météo extrême, une autre date est proposée."],
    privacyBody: ["Responsable du traitement : Pedro Azevedo Lemos — pedroazevedolemos@gmail.com.", "Nous ne collectons que les données nécessaires pour répondre aux demandes de réservation et de contact (nom, email, téléphone et détails de la visite).", "Vos données ne sont ni vendues ni partagées à des fins marketing. Vous pouvez demander l'accès, la rectification ou la suppression par email."],
    cookiesBody: ["Ce site n'utilise que le stockage technique essentiel, comme le souvenir de votre choix sur cet avis.", "La carte intégrée est fournie par un service externe, qui peut déposer ses propres cookies au chargement."],
  },
  cookie: { text: "Nous utilisons uniquement le stockage essentiel au fonctionnement du site.", ok: "Accepter", more: "En savoir plus" },
  notFound: "Page introuvable",
};

export const dict: Record<Lang, Dict> = { pt, en, es, fr };
