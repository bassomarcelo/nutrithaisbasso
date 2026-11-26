// Conteúdo central do site.
// Altere aqui textos, links e valores para atualizar todas as páginas.

export const WHATSAPP_NUMBER = "5554997119446";
export const PHONE_DISPLAY = "(54) 99711-9446";
export const EMAIL = "nutricionistathaisb@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/nutrithaisbasso";
export const ADDRESS = {
    street: "Rua Humberto Accorsi, n° 230 - Sala 02",
    building: "Edifício Rádio Estação, bairro Aurora",
    city: "CEP 95185-000 - Carlos Barbosa/RS",
    maps: "https://www.google.com/maps/place/Tha%C3%ADs+Basso+Nutricionista+Funcional+e+comportamental/@-29.2939876,-51.4989672,17z/data=!4m8!3m7!1s0x951c195e1b1bb64f:0x5e8468a758137428!8m2!3d-29.2939923!4d-51.4963869!9m1!1b1!16s%2Fg%2F11p0_77cs2?hl=pt-BR&entry=ttu",
};

export const whatsappLink = (message = "Olá, Thaís! Quero agendar uma consulta avaliativa.") =>
    `https://api.whatsapp.com/send?1=pt_BR&phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;

export const GOOGLE_PLACE_ID = "ChIJT7YbG14ZHJURKHQTWKdohF4";

export const SOCIAL_LINKS = [
    { icon: "fa-instagram", href: INSTAGRAM, label: "Instagram" },
    { icon: "fa-facebook", href: "https://www.facebook.com/nutricionistathaisb", label: "Facebook" },
    { icon: "fa-whatsapp", href: whatsappLink(), label: "WhatsApp" },
    { icon: "fa-youtube", href: "https://www.youtube.com/channel/UCACMTraiEAeIf0pZ552PNZg", label: "YouTube" },
];

export const NAV_LINKS = [
    { name: "Início", to: "/" },
    { name: "Tratamento", to: "/tratamento-nutricional" },
    { name: "Método", to: "/metodo-seja-real-nao-perfeito" },
    { name: "Sobre", to: "/sobre" },
    { name: "Mentoria", to: "/mentoria" },
    { name: "Contato", to: "/contato" },
];

// Jornada do paciente: consulta avaliativa -> escolha do acompanhamento.
// Os valores não são publicados no site: apresentados via WhatsApp.
export const PLANS = [
    {
        name: "Consulta Avaliativa",
        label: "Primeiro passo",
        meta: "Consulta de 90 minutos",
        tone: "neutral",
        description:
            "Um primeiro encontro para compreender sua saúde, identificar prioridades e estabelecer os próximos passos. Pode ser um atendimento pontual ou o início de um acompanhamento nutricional.",
        includes: [
            "Questionário pré-consulta",
            "Avaliação clínica e nutricional individualizada",
            "Investigação dos hábitos e do perfil comportamental alimentar",
            "Análise da rotina, objetivos e dificuldades",
            "Orientações iniciais e definição do plano de tratamento",
            "Duração: 90 minutos",
        ],
        cta: "Quero iniciar minha avaliação",
        message: "Olá, Thaís! Quero iniciar minha avaliação (consulta avaliativa).",
    },
    {
        name: "Acompanhamento Evolução",
        label: "Orientação contínua",
        meta: "5 consultas nutricionais",
        tone: "violet",
        featured: true,
        description:
            "Um acompanhamento estruturado para quem precisa de orientação contínua, organização alimentar e ajustes progressivos para alcançar seus objetivos.",
        includes: [
            "Avaliações nutricionais periódicas",
            "Estratégias alimentares personalizadas",
            "Acompanhamento da evolução e dos indicadores de saúde",
            "Ajustes do tratamento conforme a resposta individual",
            "Materiais educativos e ferramentas de apoio",
            "Desenvolvimento de hábitos e autonomia alimentar",
        ],
        cta: "Saber mais",
        message: "Olá, Thaís! Quero conhecer o acompanhamento Evolução (5 consultas).",
    },
    {
        name: "Acompanhamento Plenitude",
        label: "Jornada completa",
        meta: "10 consultas nutricionais",
        tone: "green",
        featured: true,
        description:
            "Uma jornada mais completa para quem deseja aprofundar mudanças de comportamento, trabalhar diferentes pilares da saúde e consolidar resultados a longo prazo.",
        includes: [
            "Acompanhamento nutricional longitudinal",
            "Avaliação e reavaliação da composição corporal, quando indicada",
            "Planejamento de metas e estratégias por fases",
            "Materiais exclusivos e ferramentas de organização",
            "Ajustes nutricionais e comportamentais contínuos",
            "Trabalho progressivo dos pilares do estilo de vida",
            "Etapa dedicada à manutenção e autonomia",
        ],
        cta: "Saber mais",
        message: "Olá, Thaís! Quero conhecer o acompanhamento Plenitude (10 consultas).",
    },
];

export const MODALITIES = [
    {
        key: "presencial",
        icon: "fa-map-marker-alt",
        title: "Atendimento presencial",
        meta: "Carlos Barbosa/RS",
        text: "Um encontro no consultório, com avaliação antropométrica e de composição corporal por bioimpedância, quando indicada, escuta individualizada e acompanhamento próximo.",
        items: ["Avaliação antropométrica e bioimpedância", "Escuta individualizada", "Acompanhamento próximo"],
    },
    {
        key: "online",
        icon: "fa-video",
        title: "Atendimento online",
        meta: "Brasil e exterior",
        tag: "Onde você estiver",
        text: "Um atendimento por videochamada, com avaliação clínica, análise de histórico, exames, medidas e informações fornecidas por você. O planejamento nutricional e os acompanhamentos são individualizados, com ferramentas digitais de apoio.",
        items: ["Avaliação clínica por videochamada", "Análise de histórico, exames e medidas", "Ferramentas digitais de apoio"],
    },
];

// As quatro fases orientam todo o tratamento (Seja Real, Não Perfeito).
export const METHOD_PHASES = [
    {
        number: "01",
        title: "Avaliar e compreender",
        text: "Antes de mudar, precisamos entender. Conhecemos sua história, seus objetivos, seu histórico de saúde, sua rotina e sua relação com a alimentação, com questionários e investigação das dificuldades, crenças e hábitos.",
        goal: "identificar o que precisa mudar e quais são as prioridades do seu tratamento.",
        icon: "fa-magnifying-glass-chart",
    },
    {
        number: "02",
        title: "Nutrir e personalizar",
        text: "Com a avaliação em mãos, construímos um plano de tratamento nutricional individualizado, com estratégias alimentares, combinações, quantidades e possibilidades de substituição, considerando suas necessidades clínicas, preferências e objetivos.",
        icon: "fa-seedling",
    },
    {
        number: "03",
        title: "Ajustar e aprimorar",
        text: "É na prática que aprendemos o que funciona. Nos encontros de acompanhamento, avaliamos sua evolução, identificamos dificuldades, ajustamos estratégias e trabalhamos os comportamentos que precisam ser desenvolvidos.",
        icon: "fa-sliders",
    },
    {
        number: "04",
        title: "Manter e conquistar autonomia",
        text: "O resultado não termina quando você atinge seu objetivo. Nesta etapa, trabalhamos a manutenção dos resultados e a consolidação dos hábitos, mesmo diante de mudanças na rotina, viagens, eventos e imprevistos.",
        icon: "fa-compass",
    },
];

// Os pilares da saúde que orientam o método (fotos em src/images/guia).
export const PILLARS = [
    {
        title: "Nutrição e microbioma",
        text: "Alimentação, saúde oral e intestinal, diversidade alimentar e equilíbrio.",
        image: "guia/pilar-nutricao.jpg",
        alt: "Prato completo com vegetais, grãos, legumes e salmão",
    },
    {
        title: "Movimento",
        text: "Atividade física, força, mobilidade e movimento diário.",
        image: "guia/pilar-movimento.jpg",
        alt: "Pessoa correndo por um caminho em um parque ensolarado",
    },
    {
        title: "Sono e luz",
        text: "Ritmo circadiano, descanso, exposição à luz natural e recuperação.",
        image: "guia/pilar-sono.jpg",
        alt: "Quarto claro e aconchegante com luz natural entrando pela janela",
    },
    {
        title: "Gestão do estresse",
        text: "Regulação emocional, pausas e estratégias de enfrentamento.",
        image: "guia/pilar-estresse.jpg",
        alt: "Pessoa meditando em silêncio à beira de um lago",
    },
    {
        title: "Relacionamentos",
        text: "Conexões sociais, pertencimento e apoio.",
        image: "guia/pilar-relacionamentos.jpg",
        alt: "Pessoas compartilhando uma refeição à mesa",
    },
    {
        title: "Criatividade e propósito",
        text: "Expressão, motivação, propósito e atividades significativas.",
        image: "guia/pilar-criatividade.jpg",
        alt: "Pessoa pintando em um caderno de arte sobre a mesa",
    },
    {
        title: "Autoconhecimento e aprendizado",
        text: "Consciência, neuroplasticidade, aprendizado e desenvolvimento de hábitos.",
        image: "guia/pilar-autoconhecimento.jpg",
        alt: "Pessoa escrevendo em um caderno em uma sala com luz natural",
    },
    {
        title: "Motivação e direção",
        text: "Foco, metas possíveis, constância e escolhas conscientes.",
        image: "guia/pilar-motivacao.jpg",
        alt: "Pessoa caminhando ao nascer do sol, acima das nuvens",
    },
];

export const HOME_FAQ = [
    {
        question: "Vou receber um plano alimentar na primeira consulta?",
        answer:
            "Depende das suas necessidades e da avaliação realizada. Em muitos casos, você recebe um planejamento alimentar personalizado, com quantidades, combinações e possibilidades de substituição. Porém, nem todo tratamento começa com um cardápio quantitativo: na presença de transtornos alimentares ou resistência à mudança, podemos iniciar com organização alimentar, educação nutricional e estratégias de manejo. O plano é definido individualmente.",
    },
    {
        question: "Preciso fechar um plano de acompanhamento antes da primeira consulta?",
        answer:
            "Não. O primeiro passo é sempre a consulta avaliativa individual. Depois de conhecer suas necessidades e objetivos, apresento a indicação de acompanhamento mais adequada — você terá clareza sobre as possibilidades antes de tomar sua decisão.",
    },
    {
        question: "Como sei se preciso de 5 ou 10 consultas?",
        answer:
            "Isso depende da complexidade do seu caso, dos seus objetivos e da quantidade de mudanças necessárias. O acompanhamento de 5 consultas permite trabalhar objetivos e ajustes ao longo do processo; o de 10 possibilita um trabalho mais aprofundado, com mais tempo para desenvolver comportamentos, consolidar hábitos e trabalhar a manutenção. A indicação é feita após a avaliação.",
    },
    {
        question: "Qual é o investimento do tratamento?",
        answer:
            "Os valores são apresentados pelo WhatsApp, após compreendermos sua necessidade e identificarmos a modalidade de atendimento e o acompanhamento indicado. Nosso primeiro passo é agendar a consulta avaliativa.",
    },
    {
        question: "O atendimento online funciona tão bem quanto o presencial?",
        answer:
            "Sim. O atendimento online permite realizar uma avaliação nutricional individualizada, com análise do histórico, exames, medidas e informações fornecidas por você. A modalidade é definida conforme as necessidades clínicas e as possibilidades de avaliação de cada caso.",
    },
    {
        question: "Quanto tempo leva para alcançar resultados?",
        answer:
            "Cada pessoa tem um ritmo e responde de maneira diferente ao tratamento. O tempo depende dos objetivos, das condições de saúde, do histórico e da aplicação das estratégias no dia a dia. Mais importante do que buscar resultados rápidos é construir mudanças que possam ser mantidas.",
    },
    {
        question: "Vou precisar fazer dieta para sempre?",
        answer:
            "Não. O objetivo do método Seja Real, Não Perfeito é desenvolver conhecimento, consciência e autonomia. O tratamento pode envolver um planejamento alimentar estruturado em determinados momentos, mas também trabalha habilidades para que você faça escolhas conscientes e cuide da sua saúde de forma independente.",
    },
];

// Recursos complementares de investigação (Saúde de Precisão).
export const PRECISION_ITEMS = [
    "Testes genéticos e nutrigenética",
    "Avaliações laboratoriais complementares",
    "Investigação dos aspectos relacionados ao metabolismo e às necessidades nutricionais",
    "Recursos especializados para aprofundar a avaliação da saúde intestinal e outros aspectos da saúde, quando indicados",
];

// Mentoria para nutricionistas.
export const MENTORSHIP_TOPICS = [
    {
        icon: "fa-clipboard-list",
        title: "Estruturação da consulta e da jornada do paciente",
        text: "Do primeiro contato ao acompanhamento: um percurso que faz sentido.",
    },
    {
        icon: "fa-user-check",
        title: "Avaliação nutricional e comportamento alimentar",
        text: "Avaliações que vão além do prato e orientam a conduta.",
    },
    {
        icon: "fa-diagram-project",
        title: "Construção de planos de tratamento e metodologia própria",
        text: "Sua prática organizada em processo — como o Seja Real, Não Perfeito.",
    },
    {
        icon: "fa-comments",
        title: "Comunicação acolhedora e posicionamento profissional",
        text: "Falar com clareza, acolher e se posicionar com autenticidade.",
    },
    {
        icon: "fa-heart",
        title: "Experiência do paciente e estratégias de acompanhamento",
        text: "Um cuidado que gera confiança e resultados.",
    },
    {
        icon: "fa-handshake",
        title: "Fidelização, continuidade do tratamento e relacionamento",
        text: "Planos de acompanhamento com continuidade e presença.",
    },
    {
        icon: "fa-gear",
        title: "Organização de processos e gestão do consultório",
        text: "Agenda, financeiro e rotinas em ordem para crescer com saúde.",
    },
    {
        icon: "fa-bullhorn",
        title: "Posicionamento digital e desenvolvimento de produtos",
        text: "Ser encontrada, ser reconhecida e criar novas fontes de valor.",
    },
];
