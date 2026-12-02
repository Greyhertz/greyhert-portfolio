// app/page.tsx
import { ArrowUpRight, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PrintButton } from "@/components/print-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { ProfileAvatar } from "@/components/profile-avatar";
import {
  EmailTile,
  GitHubTile,
  LinkedInTile,
  WebsiteTile,
  XTile,
  YouTubeTile,
} from "@/components/icon-tiles";
import { RESUME_DATA } from "@/data/resume";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function PortfolioPage() {
    const currentYear = await getCurrentYear();
  return (
    <div className="min-h-screen bg-transparent text-foreground antialiased">
      {/* Top Navigation (hidden when printing CV) */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
          <a
            href="#"
            className="font-mono text-sm font-semibold tracking-tight"
          >
            {RESUME_DATA.initials}
            <span className="text-primary">.dev</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
            <a href="#projects" className="transition-colors hover:text-primary">
              Projects
            </a>
            <a href="#experience" className="transition-colors hover:text-primary">
              Experience
            </a>
            <a href="#skills" className="transition-colors hover:text-primary">
              Skills
            </a>
            <a href="#education" className="transition-colors hover:text-primary">
              Education
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <PrintButton />
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-4xl space-y-14 px-6 py-12 md:py-16 print:space-y-8 print:py-0">
        {/* Hero / CV Header with Large Image + Prominent Contact Tiles */}
        <section className="space-y-7">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
            <ProfileAvatar
              src={RESUME_DATA.avatar}
              name={RESUME_DATA.name}
              initials={RESUME_DATA.initials}
            />

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm print:hidden">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                {RESUME_DATA.availability}
              </div>

              <div className="space-y-1.5">
                <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                  {RESUME_DATA.name}
                </h1>
                <p className="text-lg font-medium text-primary sm:text-xl">
                  {RESUME_DATA.title}
                </p>
                <p className="inline-flex items-center gap-1.5 pt-0.5 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary/80" />
                  {RESUME_DATA.location}
                </p>
              </div>
            </div>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {RESUME_DATA.summary}
          </p>

          {/* Visible Contact Info Cards / Icon Tiles */}
          <div className="flex flex-wrap gap-2.5 pt-1 print:gap-4">
            {RESUME_DATA.contact.email && (
              <a
                href={`mailto:${RESUME_DATA.contact.email}`}
                className="group inline-flex items-center gap-2.5 rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-sm backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card print:border-0 print:bg-transparent print:p-0"
              >
                <span className="print:hidden">
                  <EmailTile size="sm" />
                </span>
                <span className="text-xs font-medium text-foreground group-hover:text-primary">
                  {RESUME_DATA.contact.email}
                </span>
              </a>
            )}

            {RESUME_DATA.contact.github && (
              <a
                href={RESUME_DATA.contact.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-sm backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card print:border-0 print:bg-transparent print:p-0"
              >
                <span className="print:hidden">
                  <GitHubTile size="sm" />
                </span>
                <span className="text-xs font-medium text-foreground group-hover:text-primary">
                  GitHub
                </span>
              </a>
            )}

            {RESUME_DATA.contact.linkedin && (
              <a
                href={RESUME_DATA.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-sm backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card print:border-0 print:bg-transparent print:p-0"
              >
                <span className="print:hidden">
                  <LinkedInTile size="sm" />
                </span>
                <span className="text-xs font-medium text-foreground group-hover:text-primary">
                  LinkedIn
                </span>
              </a>
            )}

            {RESUME_DATA.contact.x && (
              <a
                href={RESUME_DATA.contact.x}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-sm backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card print:border-0 print:bg-transparent print:p-0"
              >
                <span className="print:hidden">
                  <XTile size="sm" />
                </span>
                <span className="text-xs font-medium text-foreground group-hover:text-primary">
                  X / Twitter
                </span>
              </a>
            )}

            {RESUME_DATA.contact.youtube && (
              <a
                href={RESUME_DATA.contact.youtube}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-sm backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card print:border-0 print:bg-transparent print:p-0"
              >
                <span className="print:hidden">
                  <YouTubeTile size="sm" />
                </span>
                <span className="text-xs font-medium text-foreground group-hover:text-primary">
                  YouTube
                </span>
              </a>
            )}

            {RESUME_DATA.contact.website && (
              <a
                href={RESUME_DATA.contact.website}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-sm backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card print:border-0 print:bg-transparent print:p-0"
              >
                <span className="print:hidden">
                  <WebsiteTile size="sm" />
                </span>
                <span className="text-xs font-medium text-foreground group-hover:text-primary">
                  Website
                </span>
              </a>
            )}
          </div>
        </section>

        <Separator />

        {/* Featured Projects */}
        <section id="projects" className="space-y-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-semibold tracking-tight">
              Featured Projects
            </h2>
            <span className="font-mono text-xs text-muted-foreground print:hidden">
              Selected work
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {RESUME_DATA.projects.map((project) => (
              <Card
                key={project.title}
                className="flex flex-col justify-between border-border/70 bg-card/70 backdrop-blur-sm transition-colors hover:border-primary/40 print:break-inside-avoid print:bg-transparent print:shadow-none"
              >
                <CardHeader className="space-y-2">
                  <CardTitle className="text-base font-semibold">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="font-mono text-[11px] font-normal"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="gap-4 border-t border-border/50 pt-4 text-xs font-medium text-muted-foreground print:hidden">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-primary"
                    >
                      Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-primary"
                    >
                      Source Code <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* Work Experience */}
        <section id="experience" className="space-y-6">
          <h2 className="text-xl font-semibold tracking-tight">Experience</h2>

          <div className="space-y-8">
            {RESUME_DATA.experience.map((job) => (
              <div
                key={`${job.company}-${job.period}`}
                className="grid gap-2 sm:grid-cols-[160px_1fr] sm:gap-6 print:break-inside-avoid"
              >
                <div className="pt-1 font-mono text-xs text-muted-foreground">
                  <p>{job.period}</p>
                  <p className="mt-0.5 text-[11px]">{job.location}</p>
                </div>

                <div className="space-y-2">
                  <div>
                    <h3 className="text-base font-semibold leading-snug">
                      {job.role}
                    </h3>
                    <p className="text-sm font-medium text-primary/85">
                      {job.company}
                    </p>
                  </div>

                  <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground">
                    {job.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        {/* Skills */}
        <section id="skills" className="space-y-6 print:break-inside-avoid">
          <h2 className="text-xl font-semibold tracking-tight">
            Skills &amp; Technologies
          </h2>

          <div className="grid gap-5 sm:grid-cols-3">
            {Object.entries(RESUME_DATA.skills).map(([category, items]) => (
              <div key={category} className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <Badge key={skill} variant="outline" className="font-normal">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        {/* Education */}
        <section id="education" className="space-y-6 print:break-inside-avoid">
          <h2 className="text-xl font-semibold tracking-tight">Education</h2>

          <div className="space-y-4">
            {RESUME_DATA.education.map((edu) => (
              <div
                key={edu.institution}
                className="grid gap-2 sm:grid-cols-[160px_1fr] sm:gap-6"
              >
                <div className="pt-1 font-mono text-xs text-muted-foreground">
                  {edu.period}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold">{edu.degree}</h3>
                  <p className="text-sm font-medium text-primary/85">
                    {edu.institution}
                  </p>
                  {edu.details && (
                    <p className="text-sm text-muted-foreground">
                      {edu.details}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/60 pt-8 text-center text-xs text-muted-foreground print:hidden">
          <p>
            &copy; {currentYear} {RESUME_DATA.name}. Built with Next.js,
            Tailwind CSS &amp; shadcn/ui.
          </p>
        </footer>
      </main>
    </div>
  );
}