/**
 * Two languages: English at the root ("/research/") and Portuguese under "/pt/" ("/pt/research/").
 * Content strings can be written as `{ en: ..., pt: ... }`; see README.md.
 */
export const LOCALES = ["en", "pt"] as const;
export type Locale = (typeof LOCALES)[number];

export const HTML_LANG: Record<Locale, string> = { en: "en", pt: "pt-BR" };
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", pt: "pt_BR" };

/** "/research/" -> "/pt/research/" in Portuguese. External URLs and files (/docs/x.pdf) are left alone. */
export function localize(href: string, locale: Locale) {
  if (locale === "en" || !href.startsWith("/") || href.startsWith("//")) return href;
  if (href === "/pt" || href.startsWith("/pt/")) return href;
  const path = href.split(/[?#]/)[0];
  if (/\.[a-z0-9]+$/i.test(path)) return href;
  return `/pt${href}`;
}

/** "/pt/research/" -> "/research/" */
export function delocalize(pathname: string) {
  return pathname === "/pt" || pathname.startsWith("/pt/") ? pathname.slice(3) || "/" : pathname;
}

export const localeOf = (pathname: string): Locale => (delocalize(pathname) === pathname ? "en" : "pt");

const en = {
  nav: { research: "Research", projects: "Projects", writing: "Writing", talks: "Talks", cv: "CV" },
  switchTo: { label: "Português", short: "PT", aria: "Ver este site em português" },
  skip: "Skip to content",
  theme: { light: "Switch to light theme", dark: "Switch to dark theme" },
  at: "at",
  resume: "Resume",
  viewAll: "View all",
  draft: "draft",
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  present: "Present",
  now: "now",
  status: { published: null, accepted: "accepted", "under-review": "under review", "in-preparation": "in preparation" },
  home: {
    news: "News",
    research: "Selected research",
    allResearch: "All publications",
    projects: "Selected projects",
    allProjects: "All projects",
    writing: "Writing",
  },
  research: {
    title: "Research",
    description:
      "Publications by Leonardo Grupioni on deep learning for environmental monitoring in the Amazon, mining detection from satellite imagery and model robustness.",
    intro:
      "I study how well deep learning models hold up outside the benchmark. Most of my work is on detecting mining in the Amazon from satellite images, and much of it asks what a model has really learned behind a good score.",
    areas: {
      amazon: {
        title: "Mining in the Amazon",
        intro:
          "One line of work in three steps: a first detector, a dataset that shows where detectors fail, and an analysis of why. It continues in my M.Sc. at POLI-USP, funded by a CAPES fellowship, where I compare deep learning and classical machine learning for detecting environmental impacts in the rainforest.",
      },
      security: {
        title: "Network security",
        intro: "A collaboration on detecting attacks in industrial sensor networks.",
      },
    },
    empty: "No publications yet.",
    cite: "Cite",
  },
  projects: {
    title: "Projects",
    description:
      "Projects by Leonardo Grupioni: hardware, IoT and high-performance computing.",
    intro: "Hardware and high-performance computing projects from my undergraduate research at PUC-SP.",
    empty: "No projects yet.",
    facts: { when: "When", context: "Context", role: "Role", stack: "Tools", result: "Result" },
  },
  writing: {
    title: "Writing",
    description: "Notes and articles by Leonardo Grupioni on deep learning, software and building products.",
    intro: "Notes and articles on deep learning, software and building products.",
    empty: "Nothing published yet.",
  },
  talks: {
    title: "Talks & events",
    description: "Talks, paper presentations, hackathons and events with Leonardo Grupioni.",
    intro: "Presentations, conferences, hackathons and events I took part in.",
    empty: "Nothing here yet.",
  },
  cv: {
    title: "Curriculum Vitae",
    metaTitle: "CV",
    description:
      "Curriculum vitae of Leonardo Grupioni: co-founder and CPO at Peacore, M.Sc. student at POLI-USP, B.S. in Computer Science from PUC-SP.",
    download: "Download PDF",
    resumeNote: "",
    experience: "Experience",
    education: "Education",
    awards: "Honors & awards",
    activities: "Activities",
    skills: "Skills",
    languages: "Spoken languages",
  },
  notFound: { title: "Page not found", text: "This page doesn't exist, or it moved.", back: "Back home" },
  translationNote: "",
};

export type Dictionary = typeof en;

const pt: Dictionary = {
  nav: { research: "Pesquisa", projects: "Projetos", writing: "Textos", talks: "Palestras", cv: "Currículo" },
  switchTo: { label: "English", short: "EN", aria: "View this site in English" },
  skip: "Pular para o conteúdo",
  theme: { light: "Mudar para o tema claro", dark: "Mudar para o tema escuro" },
  at: "na",
  resume: "Currículo (PDF)",
  viewAll: "Ver tudo",
  draft: "rascunho",
  months: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
  present: "Atual",
  now: "hoje",
  status: { published: null, accepted: "aceito", "under-review": "em avaliação", "in-preparation": "em preparação" },
  home: {
    news: "Novidades",
    research: "Pesquisa em destaque",
    allResearch: "Todas as publicações",
    projects: "Projetos em destaque",
    allProjects: "Todos os projetos",
    writing: "Textos",
  },
  research: {
    title: "Pesquisa",
    description:
      "Publicações de Leonardo Grupioni sobre deep learning para monitoramento ambiental na Amazônia, detecção de mineração em imagens de satélite e robustez de modelos.",
    intro:
      "Estudo até que ponto modelos de deep learning continuam funcionando bem fora dos benchmarks. A maior parte do meu trabalho trata da detecção de mineração na Amazônia em imagens de satélite, e boa parte investiga o que o modelo realmente aprendeu por trás de um bom resultado.",
    areas: {
      amazon: {
        title: "Mineração na Amazônia",
        intro:
          "Uma linha de pesquisa em três etapas: um primeiro detector, um dataset que mostra onde os detectores falham e uma análise dos motivos. Ela continua no meu mestrado na POLI-USP, com bolsa CAPES, em que comparo deep learning e machine learning clássico na detecção de impactos ambientais na floresta.",
      },
      security: {
        title: "Segurança de redes",
        intro: "Uma colaboração sobre a detecção de ataques em redes de sensores industriais.",
      },
    },
    empty: "Nenhuma publicação ainda.",
    cite: "Como citar",
  },
  projects: {
    title: "Projetos",
    description:
      "Projetos de Leonardo Grupioni: hardware, IoT e computação de alto desempenho.",
    intro: "Projetos de hardware e de computação de alto desempenho que desenvolvi na iniciação científica, na PUC-SP.",
    empty: "Nenhum projeto ainda.",
    facts: { when: "Quando", context: "Contexto", role: "Função", stack: "Tecnologias", result: "Resultado" },
  },
  writing: {
    title: "Textos",
    description: "Notas e artigos de Leonardo Grupioni sobre deep learning, software e desenvolvimento de produtos.",
    intro: "Notas e artigos sobre deep learning, software e desenvolvimento de produtos.",
    empty: "Nada publicado ainda.",
  },
  talks: {
    title: "Palestras e eventos",
    description: "Palestras, apresentações de artigos, hackathons e eventos com Leonardo Grupioni.",
    intro: "Apresentações, conferências, hackathons e eventos de que participei.",
    empty: "Nada aqui ainda.",
  },
  cv: {
    title: "Currículo",
    metaTitle: "Currículo",
    description:
      "Currículo de Leonardo Grupioni: cofundador e CPO da Peacore, mestrando na POLI-USP e bacharel em Ciência da Computação pela PUC-SP.",
    download: "Baixar PDF",
    resumeNote: "(em inglês)",
    experience: "Experiência",
    education: "Formação",
    awards: "Prêmios",
    activities: "Atividades",
    skills: "Habilidades",
    languages: "Idiomas",
  },
  notFound: { title: "Página não encontrada", text: "Esta página não existe ou mudou de endereço.", back: "Voltar ao início" },
  translationNote: "Este conteúdo ainda não foi traduzido e aparece em inglês.",
};

const DICTIONARIES: Record<Locale, Dictionary> = { en, pt };
export const t = (locale: Locale) => DICTIONARIES[locale];
