import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Github,
  GraduationCap,
  Mail,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import portraitCutout from "../assets/ahmed-portrait-cutout.asset.json";
import {
  certificateFilters,
  portfolioCertificates,
  portfolioCopy,
  portfolioHighlights,
  portfolioProjects,
  projectFilters,
  type CertificateCategory,
  type PortfolioLanguage,
  type ProjectCategory,
} from "../lib/portfolio-content";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [language, setLanguage] = useState<PortfolioLanguage>("en");
  const [lightMode, setLightMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory | "all">("all");
  const [certificateFilter, setCertificateFilter] = useState<CertificateCategory | "all">("all");
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [preferencesReady, setPreferencesReady] = useState(false);
  const copy = portfolioCopy[language];

  const visibleProjects = useMemo(
    () =>
      portfolioProjects.filter(
        (project) => projectFilter === "all" || project.category === projectFilter,
      ),
    [projectFilter],
  );
  const visibleCertificates = useMemo(
    () =>
      portfolioCertificates.filter(
        (certificate) => certificateFilter === "all" || certificate.category === certificateFilter,
      ),
    [certificateFilter],
  );
  const activeCertificate = selectedCertificate
    ? (portfolioCertificates.find((certificate) => certificate.id === selectedCertificate) ?? null)
    : null;

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem("portfolio_lang");
      const savedTheme = window.localStorage.getItem("portfolio_theme_editorial");
      if (savedLanguage === "ar" || savedLanguage === "en") setLanguage(savedLanguage);
      if (savedTheme === "light" || savedTheme === "dark") setLightMode(savedTheme === "light");
    } catch {
      // Preferences stay in memory if browser storage is unavailable.
    }
    setPreferencesReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    if (!preferencesReady) return;
    try {
      window.localStorage.setItem("portfolio_lang", language);
      window.localStorage.setItem("portfolio_theme_editorial", lightMode ? "light" : "dark");
    } catch {
      // The selected preference still applies for this visit.
    }
  }, [language, lightMode, preferencesReady]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!activeCertificate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCertificate(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeCertificate]);

  const copyEmail = async () => {
    const email = "ahmedelmonayer5@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const didCopy = document.execCommand("copy");
      textarea.remove();
      if (didCopy) setCopied(true);
    }
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const targets = document.querySelectorAll("main > section, .collage-print, main article");
    targets.forEach((el) => el.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [language]);

  const [introDone, setIntroDone] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 2600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`portfolio-page${lightMode ? "" : " dark-mode"}`}>
      {!introDone && (
        <div className="intro-screen" onClick={() => setIntroDone(true)} role="presentation">
          <div className="intro-inner">
            <span className="intro-mark">AE</span>
            <span className="intro-name">
              <span>{copy.heroHeadline}</span>
            </span>
            <span className="intro-role">{copy.heroLabel}</span>
            <span className="intro-bar" />
          </div>
        </div>
      )}
      <div className="contents">
        <header className="portfolio-header">
          <div className="portfolio-shell flex min-h-16 items-center justify-between gap-4 py-2">
            <a
              className="focus-ring flex min-w-0 items-center gap-3"
              href="#top"
              aria-label={copy.brand}
            >
              <span className="grid size-9 shrink-0 place-items-center border border-accent/50 font-display text-sm font-bold text-accent">
                AE
              </span>
              <span className="truncate text-sm font-semibold tracking-wide">{copy.brand}</span>
            </a>

            <nav
              className="hidden items-center gap-4 lg:flex xl:gap-5"
              aria-label="Main navigation"
            >
              {copy.nav.map((item) => (
                <a
                  className="focus-ring text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-accent"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                className="focus-ring rounded-sm border border-border px-2.5 py-2 text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground transition hover:border-accent hover:text-accent"
                type="button"
                onClick={() => setLanguage(language === "en" ? "ar" : "en")}
                aria-label={copy.languageButton}
                disabled={!preferencesReady}
              >
                {language === "en" ? "AR" : "EN"}
              </button>
              <button
                className="focus-ring grid size-9 place-items-center rounded-sm border border-border text-muted-foreground transition hover:border-accent hover:text-accent"
                type="button"
                onClick={() => setLightMode(!lightMode)}
                aria-label={copy.themeButton}
                title={copy.themeButton}
                disabled={!preferencesReady}
              >
                {lightMode ? (
                  <Moon size={16} aria-hidden="true" />
                ) : (
                  <Sun size={16} aria-hidden="true" />
                )}
              </button>
              <button
                className="focus-ring grid size-9 place-items-center rounded-sm border border-border text-muted-foreground lg:hidden"
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={copy.menuButton}
                aria-expanded={menuOpen}
              >
                {menuOpen ? (
                  <X size={17} aria-hidden="true" />
                ) : (
                  <Menu size={17} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </header>
        <div
          className={`drawer-backdrop lg:hidden${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <nav
          className={`side-drawer lg:hidden${menuOpen ? " is-open" : ""}`}
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
        >
          <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
            <span className="text-sm font-semibold">{copy.brand}</span>
            <button
              className="focus-ring grid size-9 place-items-center rounded-sm border border-border text-muted-foreground hover:text-accent"
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={copy.menuButton}
              tabIndex={menuOpen ? 0 : -1}
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>
          {copy.nav.map((item, index) => (
            <a
              className="drawer-link focus-ring"
              style={{ transitionDelay: menuOpen ? `${80 + index * 45}ms` : "0ms" }}
              href={item.href}
              key={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <main className="portfolio-shell pb-14 pt-7 sm:pt-10">
          <section className="hero-sheet" id="top" aria-labelledby="poster-title">
            <div className="hero-grid">
              <div className="portrait-stage">
                <img
                  src={portraitCutout.url}
                  alt="Ahmed El-Monayer, engineering student and scientific researcher"
                  width={1024}
                  height={1024}
                  fetchPriority="high"
                />
                <span className="portrait-credit">{copy.portraitCaption}</span>
              </div>

              <div className="hero-intro">
                <p className="section-kicker mb-3">{copy.heroLabel}</p>
                <p className="hero-hello">{copy.heroHello}</p>
                <h1 className="hero-name" id="poster-title">
                  {copy.heroHeadline}
                </h1>
                <p className="hero-role">{copy.heroRole}</p>
                <p className="mt-4 max-w-prose text-sm leading-7 text-muted-foreground">
                  {copy.heroSummary}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    className="focus-ring inline-flex items-center gap-2 bg-primary px-4 py-3 text-xs font-bold text-primary-foreground transition hover:bg-accent"
                    href="#projects"
                  >
                    {copy.heroCta} <ArrowRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    className="focus-ring inline-flex items-center gap-2 text-xs font-semibold text-foreground transition hover:text-accent"
                    href="#about"
                  >
                    {copy.heroSecondary} <ArrowDown size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <aside className="hero-facts" aria-label={copy.heroLabel}>
                <div className="fact-block">
                  <h2>{copy.heroExperience}</h2>
                  <p className="fact-emphasis">NASA Space Apps 2026</p>
                  <p>Galactic Problem Solver · Team SYNEXIS</p>
                  <p className="fact-emphasis mt-2">{copy.experience[1]?.role}</p>
                  <p>{copy.experience[1]?.organization}</p>
                </div>
                <div className="fact-block">
                  <h2>{copy.heroStudies}</h2>
                  <p className="fact-emphasis">
                    {copy.educationYear} · {copy.educationSchool}
                  </p>
                  <p>{copy.educationTrack}</p>
                </div>
                <div className="fact-block">
                  <h2>{copy.heroFocus}</h2>
                  <ul className="fact-list">
                    {copy.heroFocusItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="fact-block">
                  <h2>{copy.heroTools}</h2>
                  <div className="tool-chips">
                    {copy.heroToolsItems.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </aside>

              <div className="hero-collage" aria-label={copy.collageTitle}>
                <div className="collage-heading">
                  <span className="section-kicker">{copy.collageTitle}</span>
                </div>
                <div className="collage-prints">
                  {portfolioHighlights.map((item, index) => (
                    <a className="collage-print" href="#projects" key={item.image}>
                      <span className="collage-photo">
                        <img src={item.image} alt="" width={800} height={500} loading="lazy" />
                      </span>
                      <span className="collage-caption">{item.title[language]}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="about-sheet paper-sheet" id="about" aria-labelledby="about-title">
            <div className="about-copy">
              <p className="section-kicker mb-2">{copy.aboutIndex}</p>
              <h2 className="section-heading" id="about-title">
                {copy.aboutTitle}
              </h2>
              <h3 className="mt-5 text-lg font-semibold">{copy.heroName}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{copy.aboutText1}</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{copy.aboutText2}</p>
            </div>
            <div className="about-aside">
              <div className="education-note" id="education">
                <div className="mb-2 flex items-center gap-2 text-primary">
                  <GraduationCap size={16} aria-hidden="true" />
                  <span className="section-kicker">{copy.educationTitle}</span>
                </div>
                <p className="text-sm font-semibold">{copy.educationSchool}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {copy.educationTrack}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.68rem] text-muted-foreground">
                  <span>{copy.educationLocation}</span>
                  <span>{copy.educationYear}</span>
                </div>
              </div>
              <div className="stat-grid">
                {copy.stats.map((stat) => (
                  <div className="stat-note" key={stat.label}>
                    <p className="font-display text-lg font-bold leading-tight">{stat.value}</p>
                    <p className="mt-1 text-[0.62rem] leading-4 text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            className="editorial-panel mt-6 p-5 sm:p-8"
            id="experience"
            aria-labelledby="experience-title"
          >
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="section-kicker mb-2">{copy.experienceIndex}</p>
                <h2 className="section-heading" id="experience-title">
                  {copy.experienceTitle}
                </h2>
              </div>
            </div>
            <div className="grid gap-3 lg:grid-cols-3">
              {copy.experience.map((item, index) => (
                <article
                  className="border border-border bg-background/40 p-4 sm:p-5"
                  key={item.role}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="text-[0.65rem] font-medium text-accent">{item.date}</span>
                  </div>
                  <h3 className="text-base font-semibold leading-snug">{item.role}</h3>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {item.organization}
                  </p>
                  <p className="mt-4 text-xs leading-6 text-muted-foreground">{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section
            className="editorial-panel mt-6 p-5 sm:p-8 lg:p-9"
            id="projects"
            aria-labelledby="projects-title"
          >
            <div className="mb-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="section-kicker mb-2">{copy.projectIndex}</p>
                <h2 className="section-heading" id="projects-title">
                  {copy.projectTitle}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                  {copy.projectIntro}
                </p>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label={copy.projectTitle}>
                {projectFilters.map((filter) => (
                  <button
                    className={`focus-ring rounded-sm border px-3 py-2 text-[0.64rem] font-semibold uppercase tracking-wider transition ${projectFilter === filter ? "border-accent bg-accent text-accent-foreground" : "border-border text-muted-foreground hover:border-accent hover:text-accent"}`}
                    key={filter}
                    type="button"
                    aria-pressed={projectFilter === filter}
                    onClick={() => setProjectFilter(filter)}
                  >
                    {copy.projectFilters[filter]}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visibleProjects.map((project, index) => (
                <article
                  className={`project-card editorial-panel overflow-hidden ${index === 0 && projectFilter === "all" ? "md:col-span-2" : ""}`}
                  key={project.id}
                >
                  {project.image ? (
                    <div className="project-image">
                      <img
                        src={project.image}
                        alt={project.imageAlt[language]}
                        width={800}
                        height={385}
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="dossier-art" aria-hidden="true">
                      <span>{project.label[language]}</span>
                    </div>
                  )}
                  <div className="p-4 sm:p-5">
                    <p className="section-kicker mb-2">{project.label[language]}</p>
                    <h3 className="font-display text-2xl font-bold leading-none">
                      {project.title[language]}
                    </h3>
                    <p className="mt-3 text-xs leading-6 text-muted-foreground">
                      {project.description[language]}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags[language].map((tag) => (
                        <span
                          className="border border-border px-2 py-1 text-[0.58rem] font-medium uppercase tracking-wide text-muted-foreground"
                          key={tag}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.href && project.action && (
                      <a
                        className="focus-ring mt-5 inline-flex items-center gap-2 border-t border-border pt-3 text-xs font-semibold text-foreground transition hover:text-accent"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {project.action[language]}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            className="editorial-panel mt-6 p-5 sm:p-8 lg:p-9"
            id="certificates"
            aria-labelledby="certificates-title"
          >
            <div className="mb-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="section-kicker mb-2">{copy.certificateIndex}</p>
                <h2 className="section-heading" id="certificates-title">
                  {copy.certificateTitle}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                  {copy.certificateIntro}
                </p>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label={copy.certificateTitle}>
                {certificateFilters.map((filter) => (
                  <button
                    className={`focus-ring rounded-sm border px-3 py-2 text-[0.64rem] font-semibold uppercase tracking-wider transition ${certificateFilter === filter ? "border-accent bg-accent text-accent-foreground" : "border-border text-muted-foreground hover:border-accent hover:text-accent"}`}
                    key={filter}
                    type="button"
                    aria-pressed={certificateFilter === filter}
                    onClick={() => setCertificateFilter(filter)}
                  >
                    {copy.certificateFilters[filter]}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleCertificates.map((certificate) => (
                <button
                  className="certificate-card editorial-panel focus-ring group overflow-hidden text-start transition hover:border-accent"
                  key={certificate.id}
                  type="button"
                  onClick={() => setSelectedCertificate(certificate.id)}
                  aria-label={`${copy.viewCertificate}: ${certificate.title[language]}`}
                >
                  <div className="certificate-image overflow-hidden">
                    <img src={certificate.image} alt="" width={900} height={650} loading="lazy" />
                  </div>
                  <div className="p-3.5">
                    <p className="mb-1 flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-wider text-accent">
                      <Award size={12} aria-hidden="true" /> {copy.viewCertificate}
                    </p>
                    <h3 className="text-xs font-semibold leading-5">
                      {certificate.title[language]}
                    </h3>
                    <p className="mt-1 text-[0.62rem] leading-5 text-muted-foreground">
                      {certificate.issuer[language]}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section
            className="editorial-panel mt-6 p-5 sm:p-8 lg:p-9"
            id="skills"
            aria-labelledby="skills-title"
          >
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="section-kicker mb-2">{copy.skillsIndex}</p>
                <h2 className="section-heading" id="skills-title">
                  {copy.skillsTitle}
                </h2>
              </div>
              <span className="hidden font-display text-4xl font-bold text-accent/70 sm:block">
                05
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {copy.skillsGroups.map((group) => (
                <div className="border border-border bg-background/40 p-4 sm:p-5" key={group.title}>
                  <h3 className="mb-4 font-display text-lg font-bold uppercase tracking-wide">
                    {group.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {group.items.map((skill) => (
                      <li
                        className="flex items-center justify-between gap-3 border-b border-border/70 pb-2 text-xs"
                        key={skill.name}
                      >
                        <span>{skill.name}</span>
                        {skill.note && (
                          <span className="shrink-0 text-[0.58rem] uppercase tracking-wide text-muted-foreground">
                            {skill.note}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section
            className="poster-stage editorial-panel mt-6 grid gap-6 p-5 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end lg:p-10"
            id="contact"
            aria-labelledby="contact-title"
          >
            <div className="relative z-10">
              <p className="section-kicker mb-2">{copy.contactIndex}</p>
              <h2 className="section-heading" id="contact-title">
                {copy.contactTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                {copy.contactSummary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  className="focus-ring inline-flex items-center gap-2 bg-primary px-4 py-3 text-xs font-bold text-primary-foreground transition hover:opacity-90"
                  href="mailto:ahmedelmonayer5@gmail.com"
                >
                  <Mail size={15} aria-hidden="true" /> {copy.contactEmail}
                </a>
                <button
                  className="focus-ring inline-flex items-center gap-2 border border-border px-4 py-3 text-xs font-semibold text-foreground transition hover:border-accent hover:text-accent"
                  type="button"
                  onClick={copyEmail}
                >
                  {copied ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  {copied ? copy.copied : copy.copyEmail}
                </button>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-border pt-4 text-xs text-muted-foreground">
                <a
                  className="focus-ring inline-flex items-center gap-2 hover:text-accent"
                  href="tel:+201032883757"
                >
                  <Phone size={13} aria-hidden="true" /> +20 103 288 3757
                </a>
                <a
                  className="focus-ring inline-flex items-center gap-2 hover:text-accent"
                  href="https://www.linkedin.com/in/ahmed-el-monayer-73928837a/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ArrowUpRight size={13} aria-hidden="true" /> LinkedIn
                </a>
                <a
                  className="focus-ring inline-flex items-center gap-2 hover:text-accent"
                  href="https://github.com/AhmedEl-Monayer"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={13} aria-hidden="true" /> GitHub
                </a>
                <a
                  className="focus-ring inline-flex items-center gap-2 hover:text-accent"
                  href="https://www.facebook.com/share/1ARGNb6Zjo/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ArrowUpRight size={13} aria-hidden="true" /> Facebook
                </a>
              </div>
            </div>
            <div className="relative z-10 border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pb-1 lg:pl-8 lg:pt-0 lg:text-end">
              <p className="section-kicker mb-2">{copy.socialTitle}</p>
              <p className="font-display text-5xl font-black uppercase leading-[0.82] text-foreground sm:text-7xl">
                {copy.thankYou}
              </p>
              <p className="mt-3 font-display text-4xl font-semibold leading-none text-accent">
                2026
              </p>
            </div>
          </section>
        </main>

        <footer className="portfolio-shell flex flex-col justify-between gap-3 border-t border-border py-5 text-[0.62rem] text-muted-foreground sm:flex-row sm:items-center">
          <span>{copy.footer}</span>
          <a
            className="focus-ring inline-flex items-center gap-1.5 uppercase tracking-wider transition hover:text-accent"
            href="#top"
          >
            {copy.portfolioLabel} <ArrowDown className="rotate-180" size={12} aria-hidden="true" />
          </a>
        </footer>

        {activeCertificate && (
          <div
            className="certificate-backdrop"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelectedCertificate(null);
            }}
          >
            <div
              className="certificate-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-dialog-title"
            >
              <div className="flex items-start justify-between gap-4 p-4 sm:p-5">
                <div>
                  <p className="section-kicker mb-1">{copy.certificateIndex}</p>
                  <h2 className="text-sm font-semibold" id="certificate-dialog-title">
                    {activeCertificate.title[language]}
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {activeCertificate.issuer[language]}
                  </p>
                </div>
                <button
                  className="focus-ring grid size-9 shrink-0 place-items-center border border-border text-muted-foreground hover:text-accent"
                  type="button"
                  onClick={() => setSelectedCertificate(null)}
                  aria-label={copy.closeDialog}
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </div>
              <img
                src={activeCertificate.image}
                alt={activeCertificate.title[language]}
                width={900}
                height={650}
              />
            </div>
          </div>
        )}

        <span className="sr-only" aria-live="polite">
          {copied ? copy.copied : ""}
        </span>
      </div>
    </div>
  );
}
