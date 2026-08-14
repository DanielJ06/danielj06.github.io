const TRANSLATIONS = {
  en: {
    // Bio
    section_about: "About",
    bio1: "<strong>Mobile engineer with 6+ years of experience</strong> building native and cross-platform apps. I've built and shipped production apps across the full mobile spectrum: <strong>React Native</strong> with TypeScript, native <strong>iOS</strong> with SwiftUI, and native <strong>Android</strong> with Kotlin.",

    // Highlights section
    section_highlights: "Highlights",

    inhotim_role: "Inhotim",
    inhotim_badge: "Design Award",
    inhotim_tag: "Official app for one of the world's largest open-air museums · Silver at the Brazilian Design Award",
    inhotim_detail: "The official app for Inhotim, one of the <strong>world's largest</strong> open-air contemporary art museums. I worked across both platforms to build a visitor experience with multilingual content, audio and video playback, interactive maps, and analytics instrumentation. The app reached <strong>15k+ downloads</strong> and was recognized at the <strong>15th Brazilian Design Award</strong>: 4 shortlist nominations, a silver medal, and the popular vote award.",

    pagou_facil_role: "Pagou Fácil",
    pagou_facil_tag: "iOS · Payments and debt negotiation",
    pagou_facil_detail: "A financial product for payments and debt negotiation, built for Paschoalotto. I was the <strong>solo iOS engineer</strong>, responsible for the full app architecture in SwiftUI, security implementation with certificate pinning and pentest hardening, and a component-driven design system. I also built automation workflows that turn the base template into new client-ready projects.",

    px_bank_role: "PX Bank",
    px_bank_tag: "Android · Digital banking for drivers",
    px_bank_detail: "A driver-focused banking app where I led Android development from architecture definition to production delivery. Designed a modularized codebase with offline-first capabilities, CameraX, and custom UI components. Implemented Baseline Profiles that improved cold start time by <strong>50%+</strong>, and contributed to security with App Check, ProGuard, and reCAPTCHA. The app reached <strong>50k+ downloads</strong>.",

    vr_role: "VR Benefícios",
    vr_tag: "React Native · Employee benefits",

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
    journey_ioasys_meta: "ioasys · Present",
    journey_ioasys_dates: "2021",
    journey_ioasys_detail: "I've grown into a mobile developer who covers the whole ecosystem, from Android to iOS to React Native, and into a stronger professional too: leading projects, mentoring, and working alongside some of Brazil's biggest brands for over 5 years. Across different contexts, challenges, and markets, I've expanded not just my technical skills, but my product thinking and client experience.",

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
    article1_title: "How Baseline Profile can make your app fly",
    article2_title: "Jetpack Compose — Getting started with Canvas",
    camp_title: "ioasys CAMP — Instructor &amp; Mentor",
    tag_article: "Article",
    tag_teaching: "Teaching",
    tag_video: "Video",

    cta_email: "Copy email",
    cta_email_copied: "Copied!",
    cta_cv: "Download CV",
  },

  pt: {
    // Bio
    section_about: "Sobre",
    bio1: "<strong>Engenheiro mobile com mais de 6 anos de experiência</strong> construindo apps nativos e cross-platform. Já construí e entreguei apps em produção em todo o espectro mobile: <strong>React Native</strong> com TypeScript, <strong>iOS</strong> nativo com SwiftUI e <strong>Android</strong> nativo com Kotlin.",

    // Seção Destaques
    section_highlights: "Destaques",

    inhotim_role: "Inhotim",
    inhotim_badge: "Prêmio de Design",
    inhotim_tag: "App oficial de um dos maiores museus a céu aberto do mundo · Prata no Prêmio Brasileiro de Design",
    inhotim_detail: "O app oficial do Inhotim, um dos <strong>maiores museus</strong> de arte contemporânea a céu aberto do mundo. Atuei em ambas as plataformas para construir uma experiência de visita com conteúdo multilíngue, reprodução de áudio e vídeo, mapas interativos e instrumentação de analytics. O app alcançou <strong>15k+ downloads</strong> e foi reconhecido no <strong>15º Prêmio de Design Brasileiro</strong>: 4 indicações na shortlist, medalha de prata e medalha de voto popular.",

    pagou_facil_role: "Pagou Fácil",
    pagou_facil_tag: "iOS · Pagamentos e negociação de dívidas",
    pagou_facil_detail: "Um produto financeiro de pagamentos e negociação de dívidas, construído para a Paschoalotto. Fui o <strong>único engenheiro iOS</strong>, responsável por toda a arquitetura do app em SwiftUI, implementação de segurança com certificate pinning e hardening para pentest, e um design system baseado em componentes. Também construí fluxos de automação que transformam o template base em novos projetos prontos para clientes.",

    px_bank_role: "PX Bank",
    px_bank_tag: "Android · Banco digital para motoristas",
    px_bank_detail: "Um app bancário para motoristas onde liderei o desenvolvimento Android da definição de arquitetura à entrega em produção. Projetei um codebase modularizado com capacidades offline-first, CameraX e componentes de UI customizados. Implementei Baseline Profiles que melhoraram o cold start em <strong>mais de 50%</strong>, e contribuí com segurança via App Check, ProGuard e reCAPTCHA. O app alcançou <strong>50k+ downloads</strong>.",

    vr_role: "VR Benefícios",
    vr_tag: "React Native · Super-app de benefícios",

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
    journey_ioasys_meta: "ioasys · Atual",
    journey_ioasys_dates: "2021",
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
    camp_title: "ioasys CAMP — Instrutor &amp; Mentor",
    tag_article: "Artigo",
    tag_teaching: "Ensino",
    tag_video: "Vídeo",

    cta_email: "Copiar email",
    cta_email_copied: "Copiado!",
    cta_cv: "Baixar CV",
  },
};
