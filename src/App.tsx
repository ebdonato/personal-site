import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import {
  GithubIcon,
  LinkedinIcon,
  Mail,
  MapPin,
  Code2,
  Briefcase,
  ChevronDown,
  Moon,
  Sun,
  Globe,
} from "lucide-react";
import cv from "virtual:cv";

// Roles shown expanded on load; older ones start collapsed in the timeline.
const EXPANDED_ROLES = 2;

// Entrada em cascata: cada seção sobe 8px com fade (ver --animate-enter em index.css).
// Com prefers-reduced-motion, só o fade.
const enter = "animate-enter motion-reduce:animate-fade-in";

// Feedback ao pressionar botões/links.
const press =
  "duration-150 ease-out-strong active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500";

const documentTitles = {
  pt: "Eduardo DONATO | Desenvolvedor Full Stack",
  en: "Eduardo DONATO | Software Engineer & Full Stack Developer",
} as const;

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const [language, setLanguage] = useState<"pt" | "en">(() => {
    const params = new URLSearchParams(window.location.search);
    const lang = params.get("lang");
    if (lang === "pt" || lang === "en") return lang as "pt" | "en";

    const browserLang = navigator.language || "";
    return browserLang.toLowerCase().startsWith("pt") ? "pt" : "en";
  });

  useEffect(() => {
    // Listener para reagir caso o usuário mude a preferência do SO enquanto navega
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => setIsDarkMode(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = documentTitles[language];
  }, [language]);

  // Troca de tema com revelação circular a partir do botão clicado (View Transitions).
  // Sem suporte: troca instantânea. Com reduced motion: crossfade padrão do navegador.
  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextIsDark = !isDarkMode;
    if (!document.startViewTransition) {
      setIsDarkMode(nextIsDark);
      return;
    }

    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => setIsDarkMode(nextIsDark));
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 400,
          easing: "cubic-bezier(0.23, 1, 0.32, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    }, () => {
      // Transição pulada pelo navegador (ex.: aba em segundo plano) — o tema já mudou.
    });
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
      location: "Vitória, ES",
      contact: "Contato",
      skillsTitle: "Habilidades Principais",
      skillGroups: [
        {
          label: "Linguagens & Frameworks",
          items: [
            "TypeScript",
            "Node.js",
            "React",
            "Vue.js",
            "Python",
            "Go",
            "C++",
            "VBA",
          ],
        },
        {
          label: "Backend, Dados & Cloud",
          items: [
            "PostgreSQL",
            "NoSQL",
            "Supabase",
            "GraphQL",
            "APIs REST",
            "AWS",
            "Microsserviços",
            "Arquitetura Orientada a Eventos",
            "Infraestrutura como Código",
          ],
        },
        {
          label: "Práticas & Ferramentas",
          items: [
            "DDD",
            "Testes Automatizados",
            "Engenharia de Software com IA",
            "Power BI",
            "Gestão de Projetos",
          ],
        },
      ],
      experienceTitle: "Experiência Profissional",
      at: "na",
      builtinText: `© ${new Date().getFullYear()} Eduardo Donato. Construído com React & Tailwind.`,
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
      location: "Vitória, ES - Brazil",
      contact: "Contact",
      skillsTitle: "Core Skills",
      skillGroups: [
        {
          label: "Languages & Frameworks",
          items: [
            "TypeScript",
            "Node.js",
            "React",
            "Vue.js",
            "Python",
            "Go",
            "C++",
            "VBA",
          ],
        },
        {
          label: "Backend, Data & Cloud",
          items: [
            "PostgreSQL",
            "NoSQL",
            "Supabase",
            "GraphQL",
            "REST APIs",
            "AWS",
            "Microservices",
            "Event-Driven Architecture",
            "Infrastructure as Code",
          ],
        },
        {
          label: "Practices & Tools",
          items: [
            "DDD",
            "Automated Testing",
            "AI Software Engineering",
            "Power BI",
            "Project Management",
          ],
        },
      ],
      experienceTitle: "Professional Experience",
      at: "at",
      builtinText: `© ${new Date().getFullYear()} Eduardo Donato. Built with React & Tailwind.`,
      themeLight: "Switch to light mode",
      themeDark: "Switch to dark mode",
    },
  };

  const t = content[language];

  return (
    // O wrapper principal recebe a classe 'dark' dinamicamente baseada no estado
    <div className={isDarkMode ? "dark" : ""}>
      <div className="min-h-screen bg-[#FAFAFA] dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 font-sans text-pretty selection:bg-neutral-200 dark:selection:bg-neutral-800 selection:text-black dark:selection:text-white">
        <main className="max-w-2xl mx-auto px-6 py-12 sm:py-24">
          {/* Cabeçalho / Hero */}
          <header className={`mb-8 ${enter}`}>
            <div className="flex items-center gap-6 mb-6">
              <div className="flex-1 min-w-0">
                <h1 className="text-[clamp(2.25rem,1.5rem_+_3.75vw,3rem)] leading-none font-bold tracking-tight text-balance text-neutral-900 dark:text-white mb-3">
                  Eduardo DONATO
                </h1>
                {/* Cada parte do cargo é um bloco: a quebra cai depois do "|", nunca antes */}
                <h2 className="text-[clamp(1.125rem,1.05rem_+_0.35vw,1.25rem)] leading-7 text-neutral-500 dark:text-neutral-400 font-medium">
                  {t.role.split(" | ").map((part, index, parts) => (
                    <span key={part}>
                      <span className="inline-block">
                        {part}
                        {index < parts.length - 1 && (
                          <span className="text-neutral-300 dark:text-neutral-600">
                            {" "}
                            |
                          </span>
                        )}
                      </span>{" "}
                    </span>
                  ))}
                </h2>
              </div>
              <img
                src={import.meta.env.BASE_URL + "eu.png"}
                alt="Eduardo Donato"
                width={80}
                height={80}
                className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-neutral-200 dark:border-neutral-700 shadow-md"
              />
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
          <section
            className={`mb-16 flex flex-wrap gap-3 ${enter} [animation-delay:60ms]`}
          >
            <a
              href="https://github.com/ebdonato"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg shadow-sm hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700 transition-[color,border-color,box-shadow,scale] text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white ${press}`}
            >
              <GithubIcon size={18} />
              <span className="font-medium text-sm">GitHub</span>
            </a>

            <a
              href="https://linkedin.com/in/ebdonato"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg shadow-sm hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700 transition-[color,border-color,box-shadow,scale] text-neutral-700 dark:text-neutral-300 hover:text-[#0A66C2] dark:hover:text-[#3b82f6] ${press}`}
            >
              <LinkedinIcon size={18} />
              <span className="font-medium text-sm">LinkedIn</span>
            </a>

            <a
              href="https://navto.me/ebdonato"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 border border-neutral-900 dark:border-white rounded-lg shadow-sm hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-[background-color,scale] ${press}`}
            >
              <Mail size={18} />
              <span className="font-medium text-sm">{t.contact}</span>
            </a>
          </section>

          {/* Habilidades */}
          <section className={`mb-16 ${enter} [animation-delay:130ms]`}>
            <hr className="border-neutral-200 dark:border-neutral-800 mb-16" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-6 flex items-center gap-2">
              <Code2 size={16} />
              {t.skillsTitle}
            </h3>
            <dl className="space-y-5">
              {t.skillGroups.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-4"
                >
                  <dt className="text-sm text-neutral-500 dark:text-neutral-400 sm:pt-1">
                    {group.label}
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800/50 text-neutral-700 dark:text-neutral-300 text-sm rounded-md border border-neutral-200/60 dark:border-neutral-700/50"
                      >
                        {skill}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Experiência */}
          <section className={`${enter} [animation-delay:200ms]`}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-8 flex items-center gap-2">
              <Briefcase size={16} />
              {t.experienceTitle}
            </h3>

            {/* Timeline — dados vindos do CV em github.com/ebdonato/card-tui (ver cv-plugin.ts) */}
            <ol className="ms-1 border-s border-neutral-200 dark:border-neutral-700/70">
              {cv[language].map((exp, index) => (
                <li key={index} className="relative ps-6 pb-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`absolute -start-[5px] top-[7px] size-[9px] rounded-full ring-4 ring-[#FAFAFA] dark:ring-neutral-950 ${index === 0 ? "bg-neutral-900 dark:bg-white" : "bg-neutral-300 dark:bg-neutral-700"}`}
                  />
                  <details open={index < EXPANDED_ROLES} className="group">
                    <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-500">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between sm:gap-4">
                        <h4 className="text-base font-semibold text-neutral-900 dark:text-white">
                          {exp.role}{" "}
                          <span className="text-neutral-500 dark:text-neutral-400 font-normal">
                            {t.at}
                          </span>{" "}
                          {exp.company}
                        </h4>
                        <span className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 sm:mt-0 font-mono whitespace-nowrap">
                          {exp.period}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-1 text-xs text-neutral-500 dark:text-neutral-400">
                        {exp.location && (
                          <>
                            <MapPin size={12} />
                            {exp.location}
                          </>
                        )}
                        <ChevronDown
                          size={14}
                          aria-hidden="true"
                          className="ms-auto transition-transform duration-200 ease-out-strong group-open:rotate-180"
                        />
                      </div>
                    </summary>
                    <ul className="mt-3 space-y-2 ps-4 list-disc text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 marker:text-neutral-300 dark:marker:text-neutral-700">
                      {exp.bullets.map((bullet, bulletIndex) => (
                        <li key={bulletIndex}>{bullet}</li>
                      ))}
                    </ul>
                  </details>
                </li>
              ))}
            </ol>
          </section>

          {/* Rodapé */}
          <footer
            className={`mt-16 pt-6 border-t border-neutral-100 dark:border-neutral-800/50 text-sm text-neutral-500 dark:text-neutral-400 ${enter} [animation-delay:260ms]`}
          >
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="leading-relaxed">{t.builtinText}</p>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className={`flex items-center justify-center py-1.5 px-3 rounded-full bg-neutral-200 dark:bg-neutral-800/80 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-300 dark:hover:bg-neutral-700 hover:text-neutral-700 dark:hover:text-neutral-200 transition-[color,background-color,scale] shadow-sm font-medium text-xs ${press}`}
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
                  type="button"
                  onClick={toggleTheme}
                  className={`grid place-items-center p-2 rounded-full bg-neutral-200 dark:bg-neutral-800/80 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-300 dark:hover:bg-neutral-700 hover:text-neutral-700 dark:hover:text-neutral-200 transition-[color,background-color,scale] shadow-sm ${press}`}
                  aria-label={isDarkMode ? t.themeLight : t.themeDark}
                  title={isDarkMode ? t.themeLight : t.themeDark}
                >
                  {/* Ícones empilhados: o ativo entra, o outro sai (fade + escala + blur) */}
                  <Sun
                    size={16}
                    strokeWidth={2.5}
                    aria-hidden="true"
                    className={`col-start-1 row-start-1 transition-[opacity,scale,filter] duration-200 ease-out-strong motion-reduce:transition-opacity ${isDarkMode ? "opacity-100 scale-100 blur-[0px]" : "opacity-0 scale-25 blur-[4px]"}`}
                  />
                  <Moon
                    size={16}
                    strokeWidth={2.5}
                    aria-hidden="true"
                    className={`col-start-1 row-start-1 transition-[opacity,scale,filter] duration-200 ease-out-strong motion-reduce:transition-opacity ${isDarkMode ? "opacity-0 scale-25 blur-[4px]" : "opacity-100 scale-100 blur-[0px]"}`}
                  />
                </button>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
