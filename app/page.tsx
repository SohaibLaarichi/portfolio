import Image from "next/image"
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  CalendarCheck,
  Download,
  Github,
  ImageIcon,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"
import { PortfolioNav } from "@/components/portfolio-nav"
import { Reveal } from "@/components/reveal"
import { cvData, type ProjectItem } from "@/lib/cv-data"

export default function Home() {
  const {
    header,
    about,
    projects,
    experiences,
    skills,
    education,
    certifications,
    languages,
    contact,
  } = cvData

  const featuredProject: ProjectItem | undefined = projects.find((project) => project.featured)
  const secondaryProjects: ProjectItem[] = projects.filter((project) => !project.featured)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>

      <PortfolioNav cvUrl={header.cvUrl} />

      <main id="main-content" className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Hero Section */}
        <section
          aria-labelledby="hero-title"
          className="relative border-b border-border py-14 sm:py-20 lg:py-24"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium text-muted-foreground shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {header.degree}
              </div>

              <div className="space-y-3">
                <h1
                  id="hero-title"
                  className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                >
                  {header.name.toUpperCase()}
                </h1>
                <p className="text-lg font-semibold text-accent sm:text-xl">
                  {header.title}
                </p>
                <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {header.tagline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {header.city}
                </span>
                <span className="inline-flex items-center gap-2">
                  <CalendarCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {header.availability}
                </span>
              </div>

              <div className="space-y-4 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#projets"
                    className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:bg-accent-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Découvrir mes projets
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={header.cvUrl}
                    download="CV_Sohaib_LaarichiFR.pdf"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:border-accent/40 hover:text-accent active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Télécharger mon CV
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Me contacter
                  </a>
                </div>

                <div className="flex items-center gap-5 text-sm text-muted-foreground">
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <div className="w-full max-w-[260px] rounded-2xl border border-border bg-surface p-3 shadow-[0_4px_20px_rgba(15,23,42,0.05)] sm:max-w-[280px]">
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-surface-muted">
                  <Image
                    src={header.photo}
                    alt="Portrait de Sohaib Laarichi"
                    width={560}
                    height={560}
                    sizes="(min-width: 1024px) 280px, 260px"
                    priority
                    unoptimized
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Full Stack Engineer</span>
                  <span>Java · Spring · React</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projets */}
        <section id="projets" aria-labelledby="projets-title" className="border-b border-border py-16 sm:py-20">
          <Reveal>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                  Réalisations
                </p>
                <h2 id="projets-title" className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Projets sélectionnés
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                Projets d’ingénierie et réalisations en entreprise.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 space-y-6">
            {/* Grande carte pour le projet principal */}
            {featuredProject && (
              <Reveal>
                <article className="rounded-xl border border-border bg-surface p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all hover:border-accent/30 hover:shadow-md sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                      {featuredProject.category}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:gap-10">
                    <div className="space-y-3 lg:col-span-5">
                      <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {featuredProject.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {featuredProject.summary}
                      </p>
                      <p className="pt-1 text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Problématique : </span>
                        {featuredProject.problem}
                      </p>
                    </div>

                    <div className="flex flex-col justify-between space-y-5 lg:col-span-7">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                          Contribution personnelle
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {featuredProject.contribution}
                        </p>
                      </div>

                      <ul
                        className="flex flex-wrap gap-2 border-t border-border pt-4"
                        aria-label={`Technologies de ${featuredProject.name}`}
                      >
                        {featuredProject.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {featuredProject.placeholderNote && (
                        <div className="flex items-center gap-2.5 rounded-lg border border-dashed border-border bg-background/60 px-3.5 py-2.5 text-xs text-muted-foreground">
                          <ImageIcon className="h-4 w-4 shrink-0 text-muted-foreground/70" aria-hidden="true" />
                          <span>{featuredProject.placeholderNote}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Cartes secondaires */}
            <div className="grid gap-6 md:grid-cols-3">
              {secondaryProjects.map((project, idx) => (
                <Reveal key={project.name} delayMs={idx * 60}>
                  <article className="group flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-medium text-accent">{project.category}</p>
                          <h3 className="mt-1 text-lg font-bold tracking-tight text-foreground">
                            {project.name}
                          </h3>
                        </div>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Voir ${project.name} sur GitHub`}
                            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                          >
                            GitHub
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      {project.image ? (
                        <div className="overflow-hidden rounded-lg border border-border bg-surface-muted">
                          <Image
                            src={project.image}
                            alt={project.imageAlt ?? project.name}
                            width={640}
                            height={360}
                            sizes="(min-width: 768px) 360px, 100vw"
                            unoptimized
                            className="h-40 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      ) : project.placeholderNote ? (
                        <div className="flex h-40 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-background/70 px-4 text-center">
                          <ImageIcon className="h-5 w-5 text-muted-foreground/60" aria-hidden="true" />
                          <span className="text-xs text-muted-foreground">
                            {project.placeholderNote}
                          </span>
                        </div>
                      ) : null}

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {project.summary}
                      </p>

                      <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                        <p>
                          <span className="font-semibold text-foreground">Problématique : </span>
                          {project.problem}
                        </p>
                        <p>
                          <span className="font-semibold text-foreground">Contribution : </span>
                          {project.contribution}
                        </p>
                      </div>
                    </div>

                    <ul
                      className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4"
                      aria-label={`Technologies de ${project.name}`}
                    >
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Expériences — Timeline */}
        <section id="experience" aria-labelledby="experience-title" className="border-b border-border py-16 sm:py-20">
          <Reveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Parcours
              </p>
              <h2 id="experience-title" className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Expériences professionnelles
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 border-l border-border pl-6 sm:pl-8">
            <div className="space-y-10">
              {experiences.map((exp, index) => (
                <Reveal key={exp.company} delayMs={index * 60}>
                  <article className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-background sm:-left-[37px] ${
                        index === 0 ? "bg-accent" : "bg-border"
                      }`}
                    />
                    <div className="rounded-xl border border-border bg-surface p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                        <div>
                          <h3 className="text-lg font-bold tracking-tight text-foreground">
                            {exp.company}
                            {exp.context && (
                              <span className="font-normal text-muted-foreground"> — {exp.context}</span>
                            )}
                          </h3>
                          <p className="text-sm font-medium text-accent">{exp.role}</p>
                        </div>
                        <p className="shrink-0 text-sm text-muted-foreground">
                          {exp.location} · {exp.period}
                        </p>
                      </div>

                      <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                        {exp.responsibilities.map((task) => (
                          <li key={task}>{task}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Compétences */}
        <section id="competences" aria-labelledby="competences-title" className="border-b border-border py-16 sm:py-20">
          <Reveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Stack technique
              </p>
              <h2 id="competences-title" className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Compétences
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group, idx) => (
              <Reveal key={group.category} delayMs={idx * 50}>
                <div className="h-full rounded-xl border border-border bg-surface p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                    {group.category}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* À propos & Formation */}
        <section id="apropos" aria-labelledby="apropos-title" className="border-b border-border py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* À propos */}
            <Reveal className="lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                  Profil
                </p>
                <h2 id="apropos-title" className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  À propos
                </h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {about.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 rounded-xl border border-border bg-surface p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    Langues
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {languages.map((lang) => (
                      <li key={lang.name} className="flex items-center justify-between">
                        <span className="font-medium text-foreground">{lang.name}</span>
                        <span className="text-muted-foreground">{lang.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Formation et certifications */}
            <Reveal delayMs={80} className="lg:col-span-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                  Académique
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Formation & certifications
                </h2>

                <div className="mt-6 border-l border-border pl-6">
                  <ul className="space-y-6">
                    {education.map((edu, index) => (
                      <li key={edu.degree} className="relative">
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-background ${
                            index === 0 ? "bg-accent" : "bg-border"
                          }`}
                        />
                        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                          <div>
                            <h3 className="text-base font-semibold text-foreground">{edu.degree}</h3>
                            <p className="text-sm text-muted-foreground">{edu.school}</p>
                          </div>
                          <span className="shrink-0 text-sm text-muted-foreground">{edu.period}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 rounded-xl border border-border bg-surface p-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    Formations complémentaires (Coursera)
                  </h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                    {certifications.map((cert) => (
                      <li key={cert}>{cert}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="py-16 sm:py-20">
          <Reveal>
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-10">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-xl space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Contact
                  </p>
                  <h2 id="contact-title" className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {contact.cta}
                  </h2>
                  <p className="text-sm text-muted-foreground sm:text-base">
                    Disponible pour échanger autour d’un poste en développement Full Stack ou d’un projet logiciel.
                  </p>
                </div>

                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex w-fit items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Envoyer un email
                </a>
              </div>

              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex h-full items-center gap-3 rounded-lg border border-border bg-background p-4 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span className="truncate">{contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${contact.phoneHref}`}
                    className="flex h-full items-center gap-3 rounded-lg border border-border bg-background p-4 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{contact.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-full items-center justify-between gap-3 rounded-lg border border-border bg-background p-4 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-full items-center justify-between gap-3 rounded-lg border border-border bg-background p-4 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Github className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      GitHub
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <div className="flex h-full items-center gap-3 rounded-lg border border-border bg-background p-4 text-sm font-medium text-foreground">
                    <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{contact.location}</span>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border bg-surface/60 py-8 text-xs text-muted-foreground">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-foreground">© {new Date().getFullYear()} {header.name}</span>
            <span aria-hidden="true">·</span>
            <span>{header.degree}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#projets" className="transition-colors hover:text-foreground">
              Projets
            </a>
            <a href="#experience" className="transition-colors hover:text-foreground">
              Expérience
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
              GitHub
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
              LinkedIn
            </a>
            <a
              href="#"
              aria-label="Retour en haut de la page"
              className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
            >
              Haut de page
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
