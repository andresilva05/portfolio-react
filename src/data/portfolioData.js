import devburguerImg from "../assets/img-devburguer.jpg";
import swapiImg from "../assets/swapiImg.png";
import gestaoEstoqueImg from "../assets/gestaoEstoque.png";
import bibliotecaImg from "../assets/biblioteca.png";
import coverConsultorIa from "../assets/cover-consultor-ia.jpg";
import coverGamestore from "../assets/cover-gamestore.jpg";
import coverParksys from "../assets/cover-parksys.jpg";
import coverSpringApi from "../assets/cover-spring-api.jpg";

// Dados centralizados do portfólio para facilitar manutenção sem alterar os componentes visuais
export const profile = {
  name: "André Silva",
  role: "Desenvolvedor de Software · Estudante de TSI (IFSP)",
  badge: "Del Match Delivery · TSI — IFSP Araraquara",
  headline:
    "Código limpo, boas práticas e sistemas preparados para produção.",
  subheadline:
    "Desenvolvedor de Software na Del Match Delivery e estudante de Sistemas para Internet no IFSP Araraquara. Atuação prática em plataformas SaaS multi-tenant, automação com IA, core financeiro (ledger append-only / BaaS), PostgreSQL/Supabase e CI/CD.",
  email: "andresilva9657@gmail.com",
  cvUrl: "/CV-FRONT-END-WS.pdf",
  cvDownloadName: "CV-Andre-Silva.pdf",
  socials: {
    github: "https://github.com/andresilva05",
    linkedin:
      "https://www.linkedin.com/in/wilson-andr%C3%A9-de-melo-silva-9b9b39235/",
    whatsapp: "https://wa.me/5514998467362",
    instagram: "https://www.instagram.com/__andre.silva17/",
  },
  terminalHighlights: [
    { key: "current_role", value: '"Desenvolvedor de Software @ Del Match"' },
    { key: "education", value: '"CST Sistemas p/ Internet — IFSP Araraquara"' },
    {
      key: "core_stack",
      value: '["TypeScript", "React/Next.js", "PostgreSQL", "Supabase/Deno"]',
    },
    {
      key: "infra_ci",
      value: '["GitHub Actions", "AWS EC2", "Docker/Nginx", "RLS / RBAC"]',
    },
  ],
};

export const experiences = [
  {
    current: true,
    role: "Desenvolvedor de Software",
    company: "Del Match Delivery · Tempo integral",
    period: "Set 2026 – Atual",
    location: "Araraquara, SP · Presencial",
    summary:
      "Desenvolvimento de módulos críticos em produção em um ecossistema SaaS multi-tenant de delivery e atendimento:",
    bullets: [
      "Plataforma omnichannel WhatsApp com sistema de chamados (RBAC por papel e departamento), módulo de campanhas e agentes de IA configuráveis por perfil.",
      "SaaS de delivery com PDV, emissão fiscal (NFC-e), integração com hardware (impressoras térmicas) e módulo financeiro integrado a BaaS.",
      "Core financeiro baseado em ledger imutável (append-only), split de pagamentos e conciliação bancária (BaaS / Asaas).",
    ],
    stack: [
      "React 18",
      "TypeScript",
      "Supabase (PostgreSQL / RLS)",
      "Edge Functions (Deno)",
      "Node.js",
      "Python",
      "GitHub Actions",
      "AWS EC2",
    ],
  },
  {
    current: false,
    role: "Desenvolvedor de Sistemas | Automação, IA e Suporte",
    company: "Del Match Delivery · Tempo integral",
    period: "Jan 2026 – Set 2026",
    location: "Araraquara, SP · Presencial",
    summary:
      "Atuação na plataforma interna de delivery focada em automações, eficiência operacional e integração com IA:",
    bullets: [
      "Criação e manutenção de agentes de IA de atendimento com bases de conhecimento segmentadas por perfil (motoboys e lojistas).",
      "Estruturação de fluxos internos, automações e melhorias técnicas com foco em segurança, qualidade e boas práticas.",
      "Suporte técnico operacional em cenários reais de produção, fortalecendo diagnóstico rápido e visão de produto.",
    ],
    stack: ["JavaScript", "TypeScript", "Supabase", "Agentes de IA", "Automação"],
  },
  {
    current: false,
    role: "Técnico de Instalação e Suporte de Redes",
    company: "Vero Internet · Tempo integral",
    period: "Out 2024 – Out 2025",
    location: "Dois Córregos, SP · Presencial",
    summary:
      "Vivência prática em infraestrutura de telecomunicações e diagnóstico de conectividade em campo:",
    bullets: [
      "Configuração de roteadores, manutenção de conectores de fibra óptica e otimização de redes wireless.",
      "Resolução de problemas técnicos presenciais aliando diagnóstico de rede e comunicação clara com o cliente.",
    ],
    stack: ["Redes & Wireless", "Fibra Óptica", "Roteadores", "Diagnóstico Técnico"],
  },
  {
    current: false,
    role: "Desenvolvedor Web Freelancer & Manutenção de Hardware/Software",
    company: "Projetos Independentes & WordTec",
    period: "2023 – 2024",
    location: "Mineiros do Tietê, SP",
    summary:
      "Base prática inicial combinando desenvolvimento de interfaces web responsivas para projetos independentes e diagnóstico/manutenção de computadores, notebooks e dispositivos móveis na WordTec.",
    bullets: [],
    stack: ["HTML5", "CSS3", "JavaScript", "React", "Git/GitHub", "Hardware & SO"],
  },
];

export const academicJourney = {
  course: "CST em Sistemas para Internet (TSI)",
  institution: "IFSP — Campus Araraquara",
  status: "Mar 2025 – Dez 2027 (Em andamento)",
  summary:
    "Formação tecnológica pública onde aprofundo engenharia de software, redes, sistemas operacionais, orientação a objetos e bancos de dados — aplicando a teoria diretamente na resolução de problemas em produção.",
  semesters: [
    {
      period: "1º Semestre",
      title: "Fundamentos & Web",
      description:
        "Lógica de programação em C, desenvolvimento web responsivo (HTML5/CSS3), Interação Humano-Computador e projeto prático de Sistema de Biblioteca em C.",
      topics: ["C & Lógica", "HTML5 / CSS3", "IHC", "Biblioteca em C"],
    },
    {
      period: "2º Semestre",
      title: "Estruturas & POO",
      description:
        "Estruturas de Dados com ponteiros e algoritmos, Java com Programação Orientada a Objetos, Engenharia de Software, Arquitetura de Computadores e Interfaces Web (JS).",
      topics: [
        "Estruturas de Dados",
        "Java & POO",
        "Engenharia de Software",
        "JavaScript / UI",
      ],
    },
    {
      period: "3º Semestre",
      title: "Sistemas, Dados & Padrões",
      description:
        "Sistemas Operacionais (arquitetura e processos), Java OO Avançado (concorrência, networking cliente-servidor e padrões de projeto/Observer — ParkSys), Banco de Dados 1 (ER/Relacional, SQL/MySQL) e Web 1 (JSP/Servlets).",
      topics: [
        "Sistemas Operacionais",
        "Concorrência & Sockets",
        "Padrões (ParkSys)",
        "SQL / MySQL & ER",
      ],
    },
    {
      period: "4º Semestre",
      title: "Redes, Banco Avançado & Arquitetura",
      description:
        "Redes de Computadores (OSI/TCP-IP, IP/Máscara, Packet Tracer), Banco de Dados 2 (Oracle, PL/SQL, privilégios, views, índices e triggers), Web 2 (Java EE / Jakarta EE, JDBC, DAO, transações e pool), Análise e Projeto (Requisitos, UML), Estatística e pesquisa em Clean Architecture.",
      topics: [
        "TCP/IP & Packet Tracer",
        "Oracle / PL/SQL",
        "Jakarta EE, JDBC & DAO",
        "UML & Clean Architecture",
      ],
    },
  ],
  complementary: [
    {
      title: "CI&T — Backend com Java & AWS (Spring Boot, REST APIs, Cloud)",
      provider: "DIO · Dez 2025",
    },
    {
      title: "Programador Full Stack PRO (140h — React, Node.js, React Native)",
      provider: "DevClub / UNYPÚBLICA · Dez 2024",
    },
    {
      title: "Bootcamp Santander — Cibersegurança & Fundamentos de IA / Agentes",
      provider: "Santander · DIO",
    },
  ],
};

export const engineeringPillars = [
  {
    id: "architecture",
    tag: "DATABASE-FIRST & ARQUITETURA",
    title: "Operações Atômicas, Ledger Imutável e Multi-Tenant",
    description:
      "Modelagem relacional em PostgreSQL com RPCs em PL/pgSQL, locks transacionais (FOR UPDATE) contra race conditions, core financeiro append-only, filas persistentes com pg_cron, chaves de idempotência e feature flags para rollout seguro.",
    highlights: [
      "RPCs Atômicas PL/pgSQL",
      "Ledger Append-Only",
      "Isolamento Multi-tenant",
      "Filas & Webhooks Fail-Closed",
    ],
    accent: "cyan",
    span: "wide",
  },
  {
    id: "security",
    tag: "SEGURANÇA & HARDENING",
    title: "Defesa em Profundidade no Código e no Banco",
    description:
      "Auditoria de políticas RLS e RBAC por papel e departamento, hardening de funções SECURITY DEFINER com search_path explícito, validação HMAC, criptografia AES-GCM/Vault, rate limiting e proteção de PII em logs.",
    highlights: [
      "RLS & RBAC Estrito",
      "Menor Privilégio SQL",
      "HMAC & AES-GCM",
      "CSP & Rate Limiting",
    ],
    accent: "emerald",
    span: "normal",
  },
  {
    id: "infra",
    tag: "INFRA, DEVOPS & OBSERVABILIDADE",
    title: "Pipelines Multi-Ambiente e Operação em Cloud",
    description:
      "Workflows no GitHub Actions segregados (DEV → HML → PROD), deploy em AWS EC2 com Docker/Nginx (CSP, wss://), migrations sem downtime (INDEX CONCURRENTLY, lock_timeout, pg_repack), Sentry com sourcemaps e logging estruturado.",
    highlights: [
      "GitHub Actions CI/CD",
      "AWS EC2, Docker & Nginx",
      "Migrations Sem Downtime",
      "Sentry & Logs Estruturados",
    ],
    accent: "violet",
    span: "normal",
  },
  {
    id: "quality",
    tag: "QUALIDADE & SHIFT-LEFT",
    title: "Testes em Múltiplas Camadas e Gates Automatizados",
    description:
      "Cobertura combinando Vitest + React Testing Library, Deno.test para handlers serverless, suítes SQL com PGlite e E2E com Playwright. Gates customizados de CI que barram ciclos de bundle, falhas de segurança SQL e schema drift antes do merge.",
    highlights: [
      "Vitest + Testing Library",
      "Deno.test & PGlite SQL",
      "Playwright E2E",
      "CI Security Gates & Rollback",
    ],
    accent: "amber",
    span: "wide",
  },
];

export const realWorldImpact = [
  {
    title: "Core Financeiro, BaaS & Fiscal",
    text: "Ledger imutável (append-only), split de pagamentos, conciliação assíncrona BaaS/Asaas, emissão NFC-e e impressão térmica.",
  },
  {
    title: "Omnichannel & Agentes de IA",
    text: "Atendimento WhatsApp com chamados RBAC, campanhas e agentes de IA configuráveis por perfil (lojistas e motoboys).",
  },
  {
    title: "Concorrência & Idempotência",
    text: "Eliminação de race conditions em pedidos, cotas, fechamento de caixa e replay de webhooks via locks e RPCs atômicas.",
  },
  {
    title: "Performance & Saúde Operacional",
    text: "Processamento assíncrono em lote, paginação server-side, mitigação de table bloat (pg_repack) e otimização de bundle.",
  },
];

export const stackCategories = [
  {
    title: "Frontend & UI",
    tier: "Principal",
    items: [
      "TypeScript",
      "React 18/19",
      "Next.js (App Router)",
      "Vite + SWC / PWA",
      "Tailwind CSS",
      "shadcn/ui (Radix)",
      "TanStack Query",
      "Zustand",
      "React Hook Form + Zod",
      "Framer Motion",
      "Recharts",
    ],
  },
  {
    title: "Backend, Dados & Java",
    tier: "Principal & Acadêmica",
    items: [
      "PostgreSQL Avançado",
      "SQL / PL/pgSQL",
      "Supabase (Auth, Vault, Realtime)",
      "Edge Functions (Deno/TS)",
      "RLS / RBAC",
      "Node.js (Express / Fastify)",
      "Java 21 LTS",
      "Spring Boot 3",
      "Jakarta EE / JDBC / DAO",
      "Oracle / PL/SQL & MySQL",
    ],
  },
  {
    title: "Infraestrutura, CI/CD & Observabilidade",
    tier: "Operação",
    items: [
      "GitHub Actions (DEV/HML/PROD)",
      "AWS EC2",
      "Docker & Docker Compose",
      "Nginx (Proxy, CSP, wss://)",
      "Supabase CLI & Migrations",
      "pg_repack & Index Concurrently",
      "Sentry (Sourcemaps)",
      "Logging Estruturado",
      "Bash & PowerShell",
    ],
  },
  {
    title: "Testes, IA & Serviços Satélites",
    tier: "Qualidade & Automação",
    items: [
      "Vitest & Testing Library",
      "Deno.test & PGlite",
      "Playwright (E2E)",
      "Agentes de IA & LLMs",
      "Python (Agente Windows / PyInstaller)",
      "Impressão Térmica (Serial/USB)",
      "Leaflet & Geocoding",
      "XLSX / PDF / SMTP",
    ],
  },
];

export const projects = [
  {
    id: "financas-pessoais",
    featured: true,
    category: "Full-Stack & SaaS",
    title: "Finanças Pessoais SaaS",
    subtitle: "Gestão financeira inteligente com IA (OCR), PWA/Push e Webhooks",
    description:
      "Plataforma completa de controle financeiro pessoal em uso real. Inclui leitura automática de comprovantes e faturas via IA (Gemini), webhook resiliente para captura em tempo real (Apple Pay / Android), notificações Web Push nativas em PWA (iOS/Android), motor de parcelamento e detecção inteligente de duplicidades por competência/fatura.",
    architecturePoints: [
      "Supabase PostgreSQL com RLS, Edge Functions em Deno e migrations versionadas",
      "Pipeline CI/CD completo no GitHub Actions (ESLint, TypeCheck, DDL Lint e Deploy automático)",
      "Detecção de duplicidade em 3 camadas sensível a mês de referência, fatura e parcelas irmãs",
    ],
    techs: [
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Edge Functions",
      "Gemini AI",
      "PWA / Web Push",
      "GitHub Actions",
    ],
    repoUrls: [],
    isPrivateRepo: true,
    liveUrl: null,
    image: null,
  },
  {
    id: "consultor-delivery-ia",
    featured: false,
    category: "Full-Stack & SaaS",
    title: "Consultor Operacional com IA para Delivery",
    subtitle: "Agente de IA com análise semanal e aprovação human-in-the-loop",
    description:
      "Sistema em TypeScript onde lojistas acompanham indicadores operacionais em dashboard, conversam com um consultor de IA e recebem diagnósticos semanais (vendas, cardápio, avaliações e horários de pico/ociosidade), aprovando ações diretamente pelo painel ou WhatsApp.",
    techs: [
      "TypeScript",
      "Agentes de IA (LLMs)",
      "Human-in-the-Loop",
      "Dashboard & WhatsApp",
    ],
    repoUrls: [],
    isPrivateRepo: true,
    liveUrl: null,
    image: coverConsultorIa,
  },
  {
    id: "gamestore-jakarta",
    featured: false,
    category: "Java & Backend",
    title: "GameStore — Loja de Gift Cards",
    subtitle: "Aplicação Web Java 21 + Jakarta EE 10 com CI automatizado",
    description:
      "Loja virtual desenvolvida em Java 21 LTS e Jakarta EE 10 (Web 2 — IFSP) aplicando padrão DAO, JDBC, controle transacional, pool de conexões e pipeline de integração contínua (CI) configurado no GitHub Actions.",
    techs: ["Java 21 LTS", "Jakarta EE 10", "JDBC / DAO", "GitHub Actions CI"],
    repoUrls: [
      {
        label: "GitHub",
        url: "https://github.com/andresilva05/game-store",
      },
    ],
    liveUrl: null,
    image: coverGamestore,
  },
  {
    id: "devburguer",
    featured: false,
    category: "Full-Stack & SaaS",
    title: "DevBurguer",
    subtitle: "Plataforma full-stack de pedidos com pagamentos e Docker",
    description:
      "Sistema completo para gerenciamento de pedidos de restaurante com frontend em React e API REST em Node.js + Express. Integra autenticação JWT, PostgreSQL (Sequelize) e MongoDB, checkout com Stripe e containerização com Docker.",
    techs: [
      "React",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "JWT",
      "Stripe",
      "Docker",
    ],
    repoUrls: [
      {
        label: "Frontend",
        url: "https://github.com/andresilva05/devburguer-interface",
      },
      {
        label: "API",
        url: "https://github.com/andresilva05/devburguer-api",
      },
    ],
    liveUrl: null,
    image: devburguerImg,
  },
  {
    id: "parksys",
    featured: false,
    category: "Java & Backend",
    title: "ParkSys — Gestão de Estacionamento",
    subtitle: "POO avançada e Padrões de Projeto em Java",
    description:
      "Sistema desktop em Java Swing para controle de estacionamento (projeto integrador ARQDEOO — IFSP). Aplica padrão Observer, serialização, exceções customizadas, enums e validação de vagas consecutivas por porte de veículo.",
    techs: ["Java", "Design Patterns (Observer)", "Serialização", "Swing"],
    repoUrls: [
      {
        label: "GitHub",
        url: "https://github.com/andresilva05/parksys-junior-marques",
      },
    ],
    liveUrl: null,
    image: coverParksys,
  },
  {
    id: "spring-users-api",
    featured: false,
    category: "Java & Backend",
    title: "Users REST API — Spring Boot 3",
    subtitle: "API RESTful desenvolvida no Bootcamp CI&T Java & AWS",
    description:
      "API RESTful em Java 21 com Spring Boot 3.5 implementando CRUD completo de usuários, validação declarativa de payloads com Spring Validation, monitoramento de saúde com Spring Actuator e gerenciamento via Maven.",
    techs: ["Java 21", "Spring Boot 3.5", "Spring Validation", "Actuator", "Maven"],
    repoUrls: [
      {
        label: "GitHub",
        url: "https://github.com/andresilva05/my-first-web-api",
      },
    ],
    liveUrl: null,
    image: coverSpringApi,
  },
  {
    id: "gestao-estoque",
    featured: false,
    category: "Java & Backend",
    title: "Sistema de Gestão de Estoque",
    subtitle: "Arquitetura em camadas com Java e POO",
    description:
      "Sistema de controle de estoque, clientes PF/PJ com validação de documentos e vendas com baixa automática, estruturado em camadas (Models, Repositories, Services) com interface Java Swing.",
    techs: ["Java", "POO", "Camadas (Services/Repos)", "Swing"],
    repoUrls: [
      {
        label: "GitHub",
        url: "https://github.com/andresilva05/SistemadeGestaoDeEstoque",
      },
    ],
    liveUrl: null,
    image: gestaoEstoqueImg,
  },
  {
    id: "swapi-explorer",
    featured: false,
    category: "Frontend & C",
    title: "Star Wars Universe Explorer",
    subtitle: "Consumo de API REST com cache local e arquitetura modular",
    description:
      "Aplicação web para exploração de dados da SWAPI em JavaScript modular, com estratégia de cache em localStorage para reduzir latência e chamadas redundantes à API.",
    techs: ["JavaScript", "REST API", "Cache (localStorage)", "Bootstrap"],
    repoUrls: [
      {
        label: "GitHub",
        url: "https://github.com/andresilva05/swapi-project",
      },
    ],
    liveUrl: "https://swapiproject.netlify.app/",
    image: swapiImg,
  },
  {
    id: "biblioteca-c",
    featured: false,
    category: "Frontend & C",
    title: "Sistema de Biblioteca em C",
    subtitle: "Estruturas de dados e modularização em múltiplos arquivos",
    description:
      "Aplicação console em C para gerenciamento de acervo (cadastro, busca, remoção e relatórios de estoque/preços), estruturada em múltiplos módulos com foco em organização e controle de memória.",
    techs: ["C", "Estruturas de Dados", "Modularização"],
    repoUrls: [
      {
        label: "GitHub",
        url: "https://github.com/andresilva05/sistema-controle-biblioteca",
      },
    ],
    liveUrl: null,
    image: bibliotecaImg,
  },
];
