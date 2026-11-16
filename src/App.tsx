import { useEffect, useState } from "react";
import {
  GithubIcon,
  LinkedinIcon,
  Mail,
  MapPin,
  ExternalLink,
  Code2,
  Moon,
  Sun,
  Globe,
} from "lucide-react";

const documentTitles = {
  pt: "Eduardo DONATO | Desenvolvedor Full Stack",
  en: "Eduardo DONATO | Software Engineer & Full Stack Developer",
} as const;

export default function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [language, setLanguage] = useState<"pt" | "en">(() => {
    const params = new URLSearchParams(window.location.search);
    const lang = params.get("lang");
    if (lang === "pt" || lang === "en") return lang as "pt" | "en";

    const browserLang = navigator.language || "";
    return browserLang.toLowerCase().startsWith("pt") ? "pt" : "en";
  });

  useEffect(() => {
    // Animação de entrada — defer para o browser pintar o estado inicial (opacity-0) primeiro
    const frameId = requestAnimationFrame(() => setIsVisible(true));

    // Listener para reagir caso o usuário mude a preferência do SO enquanto navega
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener("change", handleChange);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelAnimationFrame(frameId);
      mediaQuery.removeEventListener("change", handleChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = documentTitles[language];
  }, [language]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const newLang = prev === "pt" ? "en" : "pt";
      const url = new URL(window.location.href);
      url.searchParams.set("lang", newLang);
      window.history.replaceState({}, "", url);
      return newLang;
    });
  };

  const content = {
    pt: {
      role: "Engenheiro Eletricista e de Planejamento | Engenheiro de Software na Dock",
      description: (
        <>
          Engenheiro de Software full stack com 5 anos na fintech{" "}
          <strong className="dark:text-white">Dock</strong>, onde desenvolvo
          produtos de backoffice financeiro de ponta a ponta (React,
          Node.js/TypeScript e Python) em microsserviços na AWS, e especialista
          em <strong className="dark:text-white">Go</strong> pela Full Cycle.
          São quase 20 anos de carreira em engenharia: antes de migrar para o
          software, gerenciei projetos industriais e contratos de empresas como
          Vale, Technip e EDP e liderei equipes de cerca de 100 pessoas. Essa
          trajetória se traduz em visão sistêmica, autonomia e foco em entregar
          resultados em ambientes de alta complexidade.
        </>
      ),
      location: "Cachoeiro de Itapemirim, ES",
      contact: "Contato",
      skillsTitle: "Habilidades Principais",
      skills: [
        "TypeScript",
        "Node.js",
        "React",
        "Vue.js",
        "Python",
        "Go",
        "PostgreSQL",
        "NoSQL",
        "Supabase",
        "GraphQL",
        "APIs REST",
        "AWS",
        "Microsserviços",
        "Arquitetura Orientada a Eventos",
        "DDD",
        "Testes Automatizados",
        "Infraestrutura como Código",
        "Engenharia de Software com IA",
        "Power BI",
        "C++",
        "VBA",
        "Gestão de Projetos",
      ],
      experienceTitle: "Experiência Recente",
      experiences: [
        {
          company: "Dock",
          role: "Engenheiro de Software",
          period: "Nov 2021 — Presente",
          description:
            "Desenvolvo e evoluo produtos de backoffice financeiro, usados por clientes internos e externos, no ecossistema da Caradhras, a plataforma de alta performance e escalabilidade da Dock, com frontend em React e backend em Node.js (JavaScript/TypeScript) ou Python. Construo e mantenho APIs REST e microsserviços nativos de nuvem na AWS, em arquitetura orientada a eventos, com sistemas de mensageria e bancos de dados PostgreSQL e NoSQL. Implemento e implanto novas funcionalidades com responsabilidade integral pelo código, garantindo a qualidade com testes automatizados, code reviews e testes de performance. Participo da concepção e da evolução dos produtos, com provas de conceito e apoio aos desenhos de arquitetura, em time ágil e 100% remoto, com cultura DevOps e infraestrutura como código (CloudFormation).",
          at: "na",
        },
        {
          company: "Eletromarquez",
          role: "Analista de Desenvolvimento",
          period: "Abr 2020 — Nov 2021",
          description:
            "Modelei, desenvolvi e implantei um Sistema Integrado de Gestão Empresarial (ERP) com tecnologias web modernas: HTML, CSS, JavaScript (Vue.js e Node.js) e banco de dados PostgreSQL. Automatizei processos rotineiros e repetitivos com aplicativos e scripts (robôs), incluindo aplicações em Excel (macro/VBA) que relacionavam planilhas internas e relatórios do SAP. Criei aplicativos para o usuário final com Microsoft Power Platform (Power Apps e SharePoint) e desenvolvi e mantive os relatórios gerenciais dos contratos em Power BI.",
          at: "na",
        },
      ],
      fullHistory: "Ver histórico completo no LinkedIn",
      builtinText: `© ${new Date().getFullYear()} Eduardo Donato. Construído com React & Tailwind por Gemini.`,
      themeLight: "Mudar para modo claro",
      themeDark: "Mudar para modo escuro",
    },
    en: {
      role: "Electrical and Planning Engineer | Software Engineer at Dock",
      description: (
        <>
          Full stack Software Engineer with 5 years at the fintech{" "}
          <strong className="dark:text-white">Dock</strong>, building financial
          backoffice products end to end (React, Node.js/TypeScript, and Python)
          on AWS microservices, with a{" "}
          <strong className="dark:text-white">Go</strong> specialization from
          Full Cycle. Nearly 20 years in engineering: before moving into
          software, managed industrial projects and contracts for companies like
          Vale, Technip, and EDP and led teams of about 100 people. This
          background translates into systemic vision, autonomy, and a focus on
          delivering results in high-complexity environments.
        </>
      ),
      location: "Cachoeiro de Itapemirim, ES - Brazil",
      contact: "Contact",
      skillsTitle: "Core Skills",
      skills: [
        "TypeScript",
        "Node.js",
        "React",
        "Vue.js",
        "Python",
        "Go",
        "PostgreSQL",
        "NoSQL",
        "Supabase",
        "GraphQL",
        "REST APIs",
        "AWS",
        "Microservices",
        "Event-Driven Architecture",
        "DDD",
        "Automated Testing",
        "Infrastructure as Code",
        "AI Software Engineering",
        "Power BI",
        "C++",
        "VBA",
        "Project Management",
      ],
      experienceTitle: "Recent Experience",
      experiences: [
        {
          company: "Dock",
          role: "Software Engineer",
          period: "Nov 2021 — Present",
          description:
            "Build and evolve financial backoffice products, used by internal and external clients, within the ecosystem of Caradhras, Dock's high-performance, highly scalable platform, with the frontend in React and the backend in Node.js (JavaScript/TypeScript) or Python. Build and maintain REST APIs and cloud-native microservices on AWS, in an event-driven architecture with messaging systems and PostgreSQL and NoSQL databases. Implement and deploy new features with full ownership of the code, ensuring quality through automated tests, code reviews, and performance testing. Take part in product conception and evolution, with proofs of concept and support for architecture design, in an agile, 100% remote team with a DevOps culture and infrastructure as code (CloudFormation).",
          at: "at",
        },
        {
          company: "Eletromarquez",
          role: "Development Analyst",
          period: "Apr 2020 — Nov 2021",
          description:
            "Modeled, developed, and deployed an Integrated Business Management System (ERP) with modern web technologies: HTML, CSS, JavaScript (Vue.js and Node.js), and a PostgreSQL database. Automated routine and repetitive processes with applications and scripts (bots), including Excel applications (macro/VBA) linking internal spreadsheets and SAP reports. Built end-user applications with Microsoft Power Platform (Power Apps and SharePoint) and developed and maintained the contracts' management reports in Power BI.",
          at: "at",
        },
      ],
      fullHistory: "View full history on LinkedIn",
      builtinText: `© ${new Date().getFullYear()} Eduardo Donato. Built with React & Tailwind by Gemini.`,
      themeLight: "Switch to light mode",
      themeDark: "Switch to dark mode",
    },
  };

  const t = content[language];

  return (
    // O wrapper principal recebe a classe 'dark' dinamicamente baseada no estado
    <div className={isDarkMode ? "dark" : ""}>
      <div className="min-h-screen bg-[#FAFAFA] dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 font-sans selection:bg-neutral-200 dark:selection:bg-neutral-800 selection:text-black dark:selection:text-white transition-colors duration-300">
        <main
          className={`max-w-2xl mx-auto px-6 py-12 sm:py-24${prefersReducedMotion ? "" : ` transition-all duration-1000 ease-out transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}`}
        >
          {/* Cabeçalho / Hero */}
          <header className="mb-16">
            <div className="flex items-center gap-6 mb-6">
              <div className="flex-1 min-w-0">
                <h1 className="text-[clamp(2.25rem,1.5rem_+_3.75vw,3rem)] leading-none font-bold tracking-tight text-neutral-900 dark:text-white mb-3">
                  Eduardo DONATO
                </h1>
                <h2 className="text-[clamp(1.125rem,1.05rem_+_0.35vw,1.25rem)] leading-7 text-neutral-500 dark:text-neutral-400 font-medium">
                  {t.role}
                </h2>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                title={isDarkMode ? t.themeLight : t.themeDark}
                aria-label={isDarkMode ? t.themeLight : t.themeDark}
                className="flex-shrink-0 p-0 bg-transparent rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500"
              >
                <img
                  src={import.meta.env.BASE_URL + "eu.png"}
                  alt="Eduardo Donato"
                  width={80}
                  height={80}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-neutral-200 dark:border-neutral-700 shadow-md block transition-all duration-200 hover:scale-105 hover:shadow-lg"
                />
              </button>
            </div>

            <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
              {t.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center text-neutral-500 dark:text-neutral-400">
                <MapPin size={16} className="mr-1.5" />
                {t.location}
              </div>
            </div>
          </header>

          {/* Contatos */}
          <section className="mb-16 flex flex-wrap gap-4 justify-end">
            <a
              href="https://github.com/ebdonato"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg shadow-sm hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700 transition-[color,border-color,box-shadow] text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500"
            >
              <GithubIcon size={18} />
              <span className="font-medium text-sm">GitHub</span>
            </a>

            <a
              href="https://linkedin.com/in/ebdonato"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg shadow-sm hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700 transition-[color,border-color,box-shadow] text-neutral-700 dark:text-neutral-300 hover:text-[#0A66C2] dark:hover:text-[#3b82f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500"
            >
              <LinkedinIcon size={18} />
              <span className="font-medium text-sm">LinkedIn</span>
            </a>

            <a
              href="https://navto.me/ebdonato"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 border border-neutral-900 dark:border-white rounded-lg shadow-sm hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-[background-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500"
            >
              <Mail size={18} />
              <span className="font-medium text-sm">{t.contact}</span>
            </a>
          </section>

          <hr className="border-neutral-200 dark:border-neutral-800 mb-16" />

          {/* Habilidades */}
          <section className="mb-16">
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-6 flex items-center gap-2">
              <Code2 size={16} />
              {t.skillsTitle}
            </h3>
            <div className="flex flex-wrap gap-2">
              {t.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800/50 text-neutral-700 dark:text-neutral-300 text-sm rounded-md border border-neutral-200/60 dark:border-neutral-700/50"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Experiência */}
          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-8">
              {t.experienceTitle}
            </h3>

            <div className="space-y-12">
              {t.experiences.map((exp, index) => (
                <div key={index}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                    <h4 className="text-base font-semibold text-neutral-900 dark:text-white">
                      {exp.role}{" "}
                      <span className="text-neutral-500 dark:text-neutral-400 font-normal">
                        {exp.at}
                      </span>{" "}
                      {exp.company}
                    </h4>
                    <span className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 sm:mt-0 font-mono">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href="https://linkedin.com/in/ebdonato"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500"
              >
                {t.fullHistory}
                <ExternalLink size={14} />
              </a>
            </div>
          </section>

          {/* Rodapé */}
          <footer className="mt-16 pt-6 border-t border-neutral-100 dark:border-neutral-800/50 text-sm text-neutral-500 dark:text-neutral-400">
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="leading-relaxed">{t.builtinText}</p>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center justify-center py-1.5 px-3 rounded-full bg-neutral-200 dark:bg-neutral-800/80 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-300 dark:hover:bg-neutral-700 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors shadow-sm font-medium text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500"
                  aria-label={
                    language === "pt"
                      ? "Mudar para Inglês"
                      : "Switch to Portuguese"
                  }
                  title={
                    language === "pt"
                      ? "Mudar para Inglês"
                      : "Switch to Portuguese"
                  }
                >
                  <Globe size={14} strokeWidth={2.5} className="mr-1.5" />
                  {language === "pt" ? "EN" : "PT"}
                </button>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-full bg-neutral-200 dark:bg-neutral-800/80 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-300 dark:hover:bg-neutral-700 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500"
                  aria-label={isDarkMode ? t.themeLight : t.themeDark}
                  title={isDarkMode ? t.themeLight : t.themeDark}
                >
                  {isDarkMode ? (
                    <Sun size={16} strokeWidth={2.5} />
                  ) : (
                    <Moon size={16} strokeWidth={2.5} />
                  )}
                </button>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
