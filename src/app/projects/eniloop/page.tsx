import Link from "next/link";
import { Award, ArrowUpRight } from "lucide-react";
import ProjectDownloads from "@/components/ProjectDownloads";
import { projects } from "@/constants/data";
import CliMockup from "./CliMockup";

const eniloop = projects.find((project) => project.detailsLink === "/projects/eniloop")!;

export const metadata = {
  title: "Eniloop | Chatt Kush",
  description: "A closer look at building Eniloop, an AI coding workflow platform.",
};

export default function EniloopPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 sm:py-20">
      <Link href="/#projects" className="text-sm text-muted-foreground hover:text-foreground">← Back to portfolio</Link>
      <header className="mt-12 max-w-3xl space-y-5">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Project case study</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Eniloop</h1>
        <p className="text-xl leading-relaxed text-muted-foreground">From a GitHub issue to a code change you can review.</p>
        <div className="flex flex-wrap gap-5 text-sm font-medium">
          <a className="underline underline-offset-4" href="https://eniloop.vercel.app/" target="_blank" rel="noopener noreferrer">Visit Eniloop ↗</a>
          <a className="underline underline-offset-4" href="https://github.com/kush34/Eniloop" target="_blank" rel="noopener noreferrer">View source ↗</a>
        </div>
      </header>
      <figure className="mt-12">
        <img src={eniloop.image} alt={eniloop.altImage} width={1920} height={1440} className="w-full rounded-xl border border-border" />
        <figcaption className="mt-3 text-sm text-muted-foreground">Eniloop’s home screen, where users start a coding run or chat.</figcaption>
      </figure>
      <div className="mt-16 grid gap-12 md:grid-cols-[1fr_2fr]">
        <aside className="min-w-0 space-y-6 text-sm text-muted-foreground">
          <div className="space-y-2">
            <p className="font-semibold text-foreground">Built with</p>
            <p>Next.js · TypeScript · PostgreSQL</p>
            <p>E2B · GitHub App · Superlinked SIE</p>
          </div>
          <ProjectDownloads name="eniloop" title="CLI downloads" />
          <section className="space-y-3 border-t border-border pt-5" aria-labelledby="eniloop-award">
            <div className="flex items-center justify-between gap-3">
              <h2 id="eniloop-award" className="font-semibold text-foreground">Recognition</h2>
              <a href={eniloop.award!.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs hover:text-foreground">
                Certificate <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-amber-500">
                <Award className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-2xl font-semibold tabular-nums text-foreground">5th</p>
                <p className="text-xs">Infer-a-thon 2026 final round</p>
              </div>
            </div>
          </section>
        </aside>
        <div className="space-y-10 leading-relaxed text-muted-foreground">
          <section><h2 className="mb-3 text-2xl font-semibold text-foreground">The idea</h2><p>Eniloop brings coding agents and repeatable workflows into one workspace. A user can start with a task or GitHub issue, follow the agent’s progress, and review the resulting changes or pull request.</p></section>
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-foreground">How it works</h2>
            <p>A connected GitHub repository gives the agent context. Superlinked SIE ranks relevant files and provides model inference; Eniloop manages the agent loop, tools, permissions, and run state. Web runs execute commands in an E2B sandbox. Loops combine agent steps with checks, approvals, and pull request steps.</p>
            <figure className="mt-6">
              <picture className="block">
                <source media="(max-width: 639px)" srcSet="/Eniloop/how-eniloop-works-portrait.png" width={2400} height={3000} />
                <img src="/Eniloop/how-eniloop-works.png" alt="Diagram of how Eniloop connects a GitHub repository, agent, tools, sandbox, and workflows to produce reviewable code changes" width={3200} height={2400} loading="lazy" className="h-auto w-full rounded-xl border border-border" />
              </picture>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                <a href="/Eniloop/how-eniloop-works-portrait.png" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 sm:hidden">View full-size diagram ↗</a>
                <a href="/Eniloop/how-eniloop-works.png" target="_blank" rel="noopener noreferrer" className="hidden underline underline-offset-4 sm:inline">View full-size diagram ↗</a>
              </figcaption>
            </figure>
          </section>
          <section><h2 className="mb-3 text-2xl font-semibold text-foreground">The challenges</h2><p>Making agent work reviewable meant exposing progress and diffs instead of hiding execution. Command permissions also needed to fit different levels of trust: plan mode avoids execution, while supervised mode asks for approval. Finding useful context in a repository required ranking files before the agent inspects them.</p></section>
          <section><h2 className="mb-3 text-2xl font-semibold text-foreground">The result</h2><p>A workspace for turning tasks into reviewable changes, with a CLI for working locally and an execution history for following the work.</p></section>
        </div>
      </div>
      <section className="mt-14" aria-labelledby="eniloop-cli-title">
        <h2 id="eniloop-cli-title" className="text-2xl font-semibold">The Eniloop CLI</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Install with <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">npm install -g eniloop</code>, then sign in with GitHub and launch Eniloop from your repository.
        </p>
        <CliMockup />
      </section>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <figure>
          <img src="https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Eniloop/workflow.webp" alt="Eniloop workflow editor with connected steps on a canvas" width={1920} height={1440} loading="lazy" className="w-full rounded-xl border border-border" />
          <figcaption className="mt-3 text-sm text-muted-foreground">The Loops editor shows how workflow steps connect.</figcaption>
        </figure>
        <figure>
          <img src="https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Eniloop/tickets.webp" alt="Eniloop ticket list with an issue open for investigation" width={1920} height={1440} loading="lazy" className="w-full rounded-xl border border-border" />
          <figcaption className="mt-3 text-sm text-muted-foreground">The Tickets view keeps issue details and investigation in one place.</figcaption>
        </figure>
        <figure>
          <img src="https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Eniloop/connectors.webp" alt="Eniloop Connectors screen showing GitHub, PostHog, and WhatsApp integrations" width={1440} height={1080} loading="lazy" className="w-full rounded-xl border border-border" />
          <figcaption className="mt-3 text-sm text-muted-foreground">Connectors manage the tools Eniloop uses in workflows.</figcaption>
        </figure>
      </div>
    </main>
  );
}
