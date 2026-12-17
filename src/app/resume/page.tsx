import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ResumePdfPreview } from "@/components/resume/ResumePdfPreview";

const resumePath = "/resume/faraz-hussain-resume.pdf";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "View or download Faraz Hussain's software engineering resume, including full-stack skills, technologies, and professional background.",
  alternates: { canonical: "/resume" },
  openGraph: {
    type: "profile",
    url: "/resume",
    title: "Faraz Hussain - Software Engineering Resume",
    description:
      "Full-stack engineering experience, technical capabilities, and professional background.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Faraz Hussain - Software Engineering Resume",
    description:
      "Full-stack engineering experience, technical capabilities, and professional background.",
    images: ["/opengraph-image"],
  },
};

const resumeExperience = [
  {
    role: "Full Stack Developer Intern",
    company: "Tech Venture Solution",
    mode: "On-Site",
    period: "July 2025 - September 2025",
    bullets: [
      "Designed and built responsive user interfaces with Next.js, React, TypeScript, and Tailwind CSS.",
      "Developed and integrated Node.js REST APIs, resolved defects, and contributed through Git workflows and code reviews.",
    ],
  },
  {
    role: "Python Developer Intern",
    company: "Grow Intern",
    mode: "Remote",
    period: "March 2024 - April 2024",
    bullets: [
      "Built two backend web applications using Python, Django, and Flask following RESTful API design principles.",
      "Improved request reliability, database query clarity, and long-term codebase maintainability.",
    ],
  },
];

const resumeSkills = [
  {
    label: "Languages",
    items: "JavaScript, TypeScript, Python, C#, Java",
  },
  {
    label: "Frontend",
    items: "React, Next.js, Tailwind CSS, HTML/CSS",
  },
  {
    label: "Backend & APIs",
    items: "Node.js, Django, Flask, FastAPI, RESTful APIs",
  },
  {
    label: "Databases",
    items: "PostgreSQL, MySQL, SQL Server, MongoDB",
  },
  {
    label: "Tools & Cloud",
    items: "Git, GitHub, AWS, Azure, Prisma, Playwright",
  },
];

const resumeHighlights = [
  {
    name: "Havenfield Real Estate",
    summary:
      "Full-stack Next.js, Prisma Postgres, and Vercel Blob showcase with search, comparison, printable brochures, and editorial CMS.",
    href: "https://havenfieldre.vercel.app",
    repoHref: "https://github.com/asteroidcrib729/havenfield-next-web-app",
  },
  {
    name: "CataNova Library Management System",
    summary:
      "Python 3.14 FastAPI backend and CLI paired with a Next.js 16 dashboard, PostgreSQL schema, and OpenAPI CI contract checks.",
    href: "https://catanova.vercel.app",
    repoHref: "https://github.com/asteroidcrib729/catanova-lms",
  },
  {
    name: "Smart Road Vision System (SRVS V4)",
    summary:
      "Final Year Project real-time traffic violation and ANPR pipeline combining YOLOv8, DeepOCSORT, TransReID, PaddleOCR, FastAPI SSE, and Next.js.",
    repoHref: "https://github.com/asteroidcrib729/smart-road-vision-system",
  },
];

export default function ResumePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 py-12 outline-none sm:py-16">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Professional profile
              </p>
              <h1 className="mt-4 text-balance text-5xl font-semibold tracking-tight sm:text-6xl">
                My software engineering resume
              </h1>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                Read my structured experience, education, and technical toolkit directly on this
                page, or download the formatted PDF copy.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:shrink-0 lg:flex-nowrap">
              <a
                href={resumePath}
                download="Faraz-Hussain-Resume.pdf"
                className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-foreground px-5 font-semibold text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Download PDF <Download aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link
                href={resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card px-5 font-semibold transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Open PDF <ExternalLink aria-hidden="true" className="h-4 w-4" />
                <span className="sr-only"> (opens in a new tab)</span>
              </Link>
            </div>
          </div>

          <section
            aria-labelledby="html-resume-heading"
            className="mt-10 rounded-3xl border border-border bg-card p-6 surface-shadow sm:p-10"
          >
            <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 id="html-resume-heading" className="text-3xl font-semibold tracking-tight">
                  Faraz Hussain
                </h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  Software Engineer - Full-Stack Web & Applied AI Systems
                </p>
              </div>
              <dl className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <div>
                  <dt className="sr-only">Location</dt>
                  <dd>Karachi, Pakistan</dd>
                </div>
                <div>
                  <dt className="sr-only">Email</dt>
                  <dd>
                    <a
                      href="mailto:farazhussain5000@gmail.com"
                      className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
                    >
                      farazhussain5000@gmail.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">GitHub</dt>
                  <dd>
                    <a
                      href="https://github.com/asteroidcrib729"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
                    >
                      GitHub
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">LinkedIn</dt>
                  <dd>
                    <a
                      href="https://linkedin.com/in/faraz-hussain-mirbahar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
                    >
                      LinkedIn
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 space-y-10">
              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Summary
                </h2>
                <p className="mt-3 max-w-4xl text-base leading-7 text-muted-foreground">
                  Software Engineering graduate and full-stack developer with hands-on internship
                  experience designing and developing scalable, high-performance web applications,
                  backend APIs, and post-deployment maintenance workflows.
                </p>
              </div>

              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Experience
                </h2>
                <div className="mt-4 space-y-6">
                  {resumeExperience.map((item) => (
                    <article
                      key={`${item.company}-${item.period}`}
                      className="rounded-2xl border border-border/80 bg-background/60 p-5 sm:p-6"
                    >
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                        <h3 className="text-lg font-semibold text-foreground">
                          {item.role} - {item.company} ({item.mode})
                        </h3>
                        <p className="font-mono text-xs text-muted-foreground">{item.period}</p>
                      </div>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>

              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Education
                  </h2>
                  <article className="mt-4 rounded-2xl border border-border/80 bg-background/60 p-5 sm:p-6">
                    <h3 className="text-lg font-semibold text-foreground">
                      Bachelor&apos;s Degree in Software Engineering
                    </h3>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      Mohammad Ali Jinnah University (MAJU)
                    </p>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      September 2022 - July 2026 | CGPA: 3.7
                    </p>
                  </article>
                </div>

                <div>
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Technical Skills
                  </h2>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    {resumeSkills.map((skill) => (
                      <div
                        key={skill.label}
                        className="rounded-2xl border border-border/80 bg-background/60 p-4"
                      >
                        <dt className="text-xs font-semibold uppercase tracking-wider text-foreground">
                          {skill.label}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-6 text-muted-foreground">
                          {skill.items}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Selected Projects
                  </h2>
                  <Link
                    href="/#projects"
                    className="text-sm font-medium text-accent underline underline-offset-4 hover:text-foreground"
                  >
                    Browse all 8 projects
                  </Link>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  {resumeHighlights.map((project) => (
                    <article
                      key={project.name}
                      className="flex flex-col justify-between rounded-2xl border border-border/80 bg-background/60 p-5"
                    >
                      <div>
                        <h3 className="text-base font-semibold text-foreground">{project.name}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {project.summary}
                        </p>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
                        {project.href ? (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent underline underline-offset-4"
                          >
                            Live demo
                            <span className="sr-only">
                              {" "}
                              for {project.name} (opens in a new tab)
                            </span>
                          </a>
                        ) : null}
                        <a
                          href={project.repoHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground underline underline-offset-4 hover:text-accent"
                        >
                          Source
                          <span className="sr-only"> for {project.name} (opens in a new tab)</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            aria-label="Resume PDF preview"
            className="mt-10 overflow-hidden rounded-3xl border border-border bg-card surface-shadow"
          >
            <div className="flex flex-col gap-2 border-b border-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Formatted PDF preview
              </h2>
              <p className="text-xs text-muted-foreground">
                Use Download PDF or Open PDF above if your browser disables embedded PDF viewing.
              </p>
            </div>
            <ResumePdfPreview src={resumePath} title="Faraz Hussain software engineering resume" />
            <p className="border-t border-border p-5 text-sm leading-6 text-muted-foreground">
              Inline PDF viewing depends on your browser. If the preview is unavailable,{" "}
              <a
                className="font-semibold text-accent underline underline-offset-4"
                href={resumePath}
              >
                open the resume PDF directly
              </a>{" "}
              or use the download button above.
            </p>
          </section>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
