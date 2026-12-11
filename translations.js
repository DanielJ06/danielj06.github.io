const TRANSLATIONS = {
  en: {
    // Bio
    section_about: "About",
    bio1: "<strong>Mobile engineer with 6+ years of experience</strong> building native and cross-platform apps. I’ve built and shipped production apps across the full mobile spectrum: <strong>React Native</strong> with TypeScript, native <strong>iOS</strong> with SwiftUI, and native <strong>Android</strong> with Kotlin.",

    // Highlights section
    section_highlights: "Highlights",

    inhotim_role: "Inhotim",
    inhotim_badge: "Design award",
    inhotim_tag: "Official app of Latin America’s largest open-air museum",
    inhotim_downloads: "50k+ downloads",
    inhotim_context: "Inhotim is one of the <strong>world’s largest</strong> open-air contemporary art museums: 140 hectares in Brumadinho, 335 thousand visitors in 2024. The official app is there so a visit fits in your pocket, from buying a ticket to reading the map, with routes that change with the weather and with how far someone can walk.",
    inhotim_detail: "I worked across both platforms to build that visit: the home, the full tickets section, multilingual content, audio and video playback, interactive maps, and analytics instrumentation.",
    inhotim_insight: "In the first month the app passed <strong>10 thousand downloads</strong>. At the <strong>15th Brazilian Design Award</strong> the product made four shortlists, took silver in Digital Design (App), and won the popular vote.",

    pagou_facil_role: "Pagou Fácil",
    pagou_facil_tag: "iOS · Payments and debt negotiation",
    pagou_facil_downloads: "5k+ downloads",
    pagou_facil_context: "Pagou Fácil is Paschoalotto’s app for checking a CPF, negotiating debt, and following an agreement. It is a sensitive financial product: people open it to see a restriction, close a deal, and pay. The company already ran this at scale on the web. The native app is the new channel.",
    pagou_facil_detail: "I was the <strong>solo iOS engineer</strong>. I owned the full SwiftUI architecture, a component-driven design system, certificate pinning, and the hardening the pentest required. I also built the automation workflows that turn the internal template into a client-ready project.",
    pagou_facil_insight: "This app was also proof of that starter kit. The same components and scripts I used here are what cut a new project’s setup from days to hours.",

    px_bank_role: "PX Bank",
    px_bank_tag: "Android · Digital banking for truck drivers",
    px_bank_downloads: "50k+ downloads",
    px_bank_context: "PX Bank is a digital bank built for truck drivers. Freight comes in, and PIX, TED, and boletos go out, in the same app, so the driver does not get paid in one bank and pay bills in another.",
    px_bank_detail: "I led Android from architecture to production. I designed a modularized codebase with CameraX and custom UI components. I shipped Baseline Profiles that improved cold start by <strong>more than 50%</strong>, and I worked on security with App Check, ProGuard, and reCAPTCHA.",

    vr_role: "VR Benefícios",
    vr_tag: "React Native · Brazil’s largest benefits card",
    vr_downloads: "10M+ downloads",
    vr_context: "SuperApp VR is VR’s national benefits app: meal and food balances, clock-in, offers, credit, and a virtual card in one place. It has been in the store since 2013. It is Brazil’s largest worker benefits card.",
    vr_detail: "I work on SuperApp VR in React Native, on the benefits squad, which owns the card and benefits-balance management.",

    template_role: "Internal Starter Kit — SwiftUI, Automation",
    template_detail: "An internal foundation for faster mobile delivery at ioasys. I built reusable SwiftUI components, defined project conventions, and created automation scripts that transform a base template into production-ready client apps using exported design tokens — reducing new project setup from days to hours.",

    // Genesys section
    section_genesys: "Genesys*",
    genesys_intro: "My independent studio. Where craft and extreme attention to detail are non-negotiable, every micro-interaction is a deliberate choice, and taste is the baseline — not the goal.",

    scheduling_saas_role: "Loomis",
    scheduling_saas_detail: "A booking platform built with <strong>Next.js</strong> and <strong>Supabase</strong>, currently serving 2 barbershops and an aesthetics clinic. Built end-to-end, from database design and auth to the client-facing booking flow.",

    psych_saas_role: "Synapse",
    psych_saas_detail: "A practice management tool for independent psychologists, built with <strong>Next.js</strong> and <strong>Supabase</strong>. Currently in development, with plans to evolve into a <strong>React Native</strong> mobile-first experience.",

    leaf_role: "Leaf",
    leaf_detail: "A minimal, markdown-first note-taking app for macOS, built in <strong>SwiftUI</strong> with <strong>AppKit</strong>. Currently being ported to <strong>iOS and iPadOS</strong>. Focused on craft, interaction design, and delivering a premium native experience.",

    // Journey section
    section_journey: "Journey",

    journey_ioasys_title: "Mobile Developer",
    journey_ioasys_meta: "ioasys",
    journey_ioasys_dates: "2021 — Present",
    journey_ioasys_detail: "I’ve grown into a mobile developer who covers the whole ecosystem, from Android to iOS to React Native, and into a stronger professional too: leading projects, mentoring, and working alongside some of Brazil’s biggest brands for over 5 years. Across different contexts, challenges, and markets, I’ve expanded not just my technical skills, but my product thinking and client experience.",

    journey_kangwru_title: "Mobile Developer",
    journey_kangwru_meta: "Kangwru",
    journey_kangwru_dates: "2021",
    journey_kangwru_detail: "At Kangwru, a European startup operating across Africa, I shipped mobile features with TypeScript, Apollo Client, Reanimated 2, internationalization, and real-time operations. This is where I learned to balance developer experience, performance, and product velocity in cross-platform work.",

    journey_rwtech_title: "React Native Developer",
    journey_rwtech_meta: "RWTECH",
    journey_rwtech_dates: "2020",
    journey_rwtech_detail: "At RWTECH, I <strong>rewrote a native Java app in React Native</strong>, delivering geolocation, maps, camera, authentication, and offline support. It was my first deep dive into cross-platform architecture.",

    journey_vendergas_title: "Full Stack Developer",
    journey_vendergas_meta: "Vendergás Soluções",
    journey_vendergas_dates: "2020",
    journey_vendergas_detail: "I started building products in JavaScript across web and mobile. At Vendergás I worked on a Next.js content platform and a React Native app for gas store management with real-time orders and inventory workflows. This is where I developed a <strong>product-first mindset</strong> and learned to think in systems.",

    // Writing section
    section_writing: "Writing",
    section_community: "Community",
    article1_title: "How Baseline Profile can make your app fly (Portuguese)",
    article2_title: "Jetpack Compose — Getting started with Canvas (Portuguese)",
    video1_title: "Why use Compose, anyway?",
    video2_title: "Getting started with Kotlin — Variables",
    video3_title: "Inspecting your apps with Reactotron",
    camp_title: "ioasys CAMP — Instructor &amp; Mentor",
    tag_article: "Article",
    tag_teaching: "Teaching",
    tag_video: "Video",

    page_title: "Daniel de Jesus — Mobile Engineer",
    hero_role: "Mobile engineer · React Native, iOS &amp; Android",
    page_description: "Mobile engineer with 6+ years shipping React Native, iOS (SwiftUI), and Android (Kotlin) products. Deep native platform knowledge applied to cross-platform architecture.",
    nav_language: "Language",
    nav_contact: "Contact",

    cta_email: "Copy email",
    cta_email_copied: "Copied",
    cta_email_failed: "Unable to copy. Use the mail icon instead.",
    cta_cv: "Download CV",

    case_close: "Close",
    case_open: "Open",
  },

  pt: {
    // Bio
    section_about: "Sobre",
    bio1: "<strong>Engenheiro mobile com mais de 6 anos de experiência</strong> construindo apps nativos e cross-platform. Já construí e entreguei apps em produção em todo o espectro mobile: <strong>React Native</strong> com TypeScript, <strong>iOS</strong> nativo com SwiftUI e <strong>Android</strong> nativo com Kotlin.",

    // Seção Destaques
    section_highlights: "Destaques",

    inhotim_role: "Inhotim",
    inhotim_badge: "Prêmio de design",
    inhotim_tag: "App oficial do maior museu a céu aberto da América Latina",
    inhotim_downloads: "50 mil+ downloads",
    inhotim_context: "O Inhotim é um dos <strong>maiores museus</strong> de arte contemporânea a céu aberto do mundo: 140 hectares em Brumadinho, 335 mil visitantes em 2024. O app oficial existe para a visita caber no bolso, da compra do ingresso ao mapa, com roteiros que mudam com o clima e com o quanto a pessoa consegue caminhar.",
    inhotim_detail: "Atuei nas duas plataformas para construir essa visita: a home, toda a seção de ingressos, conteúdo multilíngue, reprodução de áudio e vídeo, mapas interativos e instrumentação de analytics.",
    inhotim_insight: "No primeiro mês o app passou de <strong>10 mil downloads</strong>. No <strong>15º Prêmio Brasileiro de Design</strong>, o produto entrou na shortlist em quatro categorias, levou prata em Design Digital (App) e a medalha de voto popular.",

    pagou_facil_role: "Pagou Fácil",
    pagou_facil_tag: "iOS · Pagamentos e negociação de dívidas",
    pagou_facil_downloads: "5 mil+ downloads",
    pagou_facil_context: "Pagou Fácil é o app da Paschoalotto para consultar CPF, negociar dívida e acompanhar acordo. É um produto financeiro sensível: a pessoa abre para ver restrição, fechar um acordo e pagar. A marca já fazia isso em escala na web. O app nativo é o canal novo.",
    pagou_facil_detail: "Fui o <strong>único engenheiro iOS</strong>. Toquei a arquitetura inteira em SwiftUI, um design system por componentes, certificate pinning e o hardening que o pentest exigiu. Também construí os fluxos de automação que transformam o template interno em um projeto pronto para o próximo cliente.",
    pagou_facil_insight: "Este app também foi prova desse starter kit. Os mesmos componentes e scripts que usei aqui são o que reduzem o setup do próximo projeto de dias para horas.",

    px_bank_role: "PX Bank",
    px_bank_tag: "Android · Banco digital para caminhoneiros",
    px_bank_downloads: "50 mil+ downloads",
    px_bank_context: "O PX Bank é um banco digital feito para caminhoneiros. O frete entra, e PIX, TED e boleto saem, no mesmo app, para o motorista não receber num banco e pagar conta em outro.",
    px_bank_detail: "Liderei o Android da definição de arquitetura à entrega em produção. Projetei um codebase modularizado com CameraX e componentes de UI customizados. Implementei Baseline Profiles que melhoraram o cold start em <strong>mais de 50%</strong>, e trabalhei segurança com App Check, ProGuard e reCAPTCHA.",

    vr_role: "VR Benefícios",
    vr_tag: "React Native · O maior cartão de benefícios do Brasil",
    vr_downloads: "10 mi+ downloads",
    vr_context: "O SuperApp VR é o app nacional de benefícios da VR: saldo de refeição e alimentação, ponto, ofertas, crédito e cartão virtual no mesmo lugar. Está na loja desde 2013. É o maior cartão de benefícios dos trabalhadores do Brasil.",
    vr_detail: "Trabalho no SuperApp VR em React Native, no squad de benefícios, que cuida do cartão e da gestão de saldo dos benefícios.",

    template_role: "Starter Kit Interno — SwiftUI, Automação",
    template_detail: "Uma fundação interna para entregas mobile mais rápidas na ioasys. Construí componentes reutilizáveis em SwiftUI, defini convenções de projeto e criei scripts de automação que transformam um template base em apps prontos para produção usando design tokens exportados — reduzindo o setup de novos projetos de dias para horas.",

    // Seção Genesys
    section_genesys: "Genesys*",
    genesys_intro: "Meu estúdio independente. Onde craft e atenção extrema aos detalhes são inegociáveis, cada micro-interação é uma escolha deliberada e bom gosto é a base — não o objetivo.",

    scheduling_saas_role: "Loomis",
    scheduling_saas_detail: "Uma plataforma de agendamentos construída com <strong>Next.js</strong> e <strong>Supabase</strong>, que hoje atende 2 barbearias e uma clínica de estética. Construída de ponta a ponta, do design do banco de dados e autenticação ao fluxo de reserva para o cliente final.",

    psych_saas_role: "Synapse",
    psych_saas_detail: "Uma ferramenta de gestão de consultório para psicólogos autônomos, construída com <strong>Next.js</strong> e <strong>Supabase</strong>. Em desenvolvimento, com planos de evoluir para uma experiência <strong>React Native</strong> mobile-first.",

    leaf_role: "Leaf",
    leaf_detail: "Um app de anotações minimalista e markdown-first para macOS, construído em <strong>SwiftUI</strong> com <strong>AppKit</strong>. Atualmente sendo portado para <strong>iOS e iPadOS</strong>. Focado em craft, design de interação e entregar uma experiência nativa premium.",

    // Seção Trajetória
    section_journey: "Trajetória",

    journey_ioasys_title: "Mobile Developer",
    journey_ioasys_meta: "ioasys",
    journey_ioasys_dates: "2021 — Atual",
    journey_ioasys_detail: "Me consolidei como desenvolvedor mobile em todo o ecossistema, do Android ao iOS ao React Native, e também como profissional: liderei projetos, fui mentor e, ao longo de mais de 5 anos, atuei junto de algumas das maiores marcas do Brasil. Em diferentes contextos, desafios e mercados, expandi não só minhas habilidades técnicas, mas também visão de produto e experiência com clientes.",

    journey_kangwru_title: "Mobile Developer",
    journey_kangwru_meta: "Kangwru",
    journey_kangwru_dates: "2021",
    journey_kangwru_detail: "Na Kangwru, uma startup europeia operando na África, entreguei features mobile com TypeScript, Apollo Client, Reanimated 2, internacionalização e operações em tempo real. Foi onde aprendi a equilibrar experiência de desenvolvimento, performance e velocidade de produto em trabalho cross-platform.",

    journey_rwtech_title: "React Native Developer",
    journey_rwtech_meta: "RWTECH",
    journey_rwtech_dates: "2020",
    journey_rwtech_detail: "Na RWTECH, <strong>reescrevi um app nativo Java em React Native</strong>, entregando geolocalização, mapas, câmera, autenticação e suporte offline. Foi meu primeiro mergulho profundo em arquitetura cross-platform.",

    journey_vendergas_title: "Full Stack Developer",
    journey_vendergas_meta: "Vendergás Soluções",
    journey_vendergas_dates: "2020",
    journey_vendergas_detail: "Comecei construindo produtos em JavaScript para web e mobile. Na Vendergás trabalhei em uma plataforma de conteúdo Next.js e um app React Native para gestão de lojas de gás com pedidos em tempo real e fluxos de estoque. Foi onde desenvolvi uma <strong>mentalidade product-first</strong> e aprendi a pensar em sistemas.",

    // Seção Escrita
    section_writing: "Escrita",
    section_community: "Comunidade",
    article1_title: "Como Baseline Profile pode fazer seu app voar",
    article2_title: "Jetpack Compose — Começando com Canvas",
    video1_title: "Afinal, por que utilizar o Compose?",
    video2_title: "Começando com o Kotlin — Variáveis",
    video3_title: "Inspecionando seus apps com Reactotron",
    camp_title: "ioasys CAMP — Instrutor &amp; Mentor",
    tag_article: "Artigo",
    tag_teaching: "Ensino",
    tag_video: "Vídeo",

    page_title: "Daniel de Jesus — Engenheiro Mobile",
    hero_role: "Engenheiro mobile · React Native, iOS e Android",
    page_description: "Engenheiro mobile com mais de 6 anos entregando produtos em React Native, iOS (SwiftUI) e Android (Kotlin). Conhecimento nativo profundo aplicado à arquitetura cross-platform.",
    nav_language: "Idioma",
    nav_contact: "Contato",

    cta_email: "Copiar email",
    cta_email_copied: "Copiado",
    cta_email_failed: "Não foi possível copiar. Use o ícone de email.",
    cta_cv: "Baixar CV",

    case_close: "Fechar",
    case_open: "Abrir",
  },
};
