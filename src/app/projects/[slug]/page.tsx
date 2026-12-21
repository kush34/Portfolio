import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import ProjectDownloads from "@/components/ProjectDownloads";
import { projects } from "@/constants/data";
import { projectCaseStudies } from "@/constants/project-case-studies";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(projectCaseStudies).map((slug) => ({ slug }));
}

function getCaseStudy(slug: string) {
  const project = projects.find(({ detailsLink }) => detailsLink === `/projects/${slug}`);
  const study = projectCaseStudies[slug];

  if (!project || !Object.hasOwn(projectCaseStudies, slug) || !study) {
    notFound();
  }

  return { project, study };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { study } = getCaseStudy(slug);

  return {
    title: `${study.name} | Chatt Kush`,
    description: study.tagline,
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const { project, study } = getCaseStudy(slug);
  const sections = [
    { title: "The idea", text: study.idea },
    { title: "How it works", text: study.howItWorks },
    { title: "The challenges", text: study.challenges },
    { title: "The result", text: study.result },
  ];

  return (
    <main className="mx-auto max-w-5xl px-6 py-12 sm:py-20">
      <Link href="/#projects" className="text-sm text-muted-foreground hover:text-foreground">
        ← Back to portfolio
      </Link>

      <header className="mt-12 max-w-3xl space-y-5">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Project case study
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{study.name}</h1>
        <p className="text-xl leading-relaxed text-muted-foreground">{study.tagline}</p>
        {(project.liveLink || project.gitlink || project.npmPackage) && (
          <div className="flex flex-wrap gap-5 text-sm font-medium">
            {project.liveLink && (
              <a className="underline underline-offset-4" href={project.liveLink} target="_blank" rel="noopener noreferrer">
                {project.vsCodeExtension ? "View in VS Code Marketplace" : `Visit ${study.name}`} ↗
              </a>
            )}
            {project.gitlink && (
              <a className="underline underline-offset-4" href={project.gitlink} target="_blank" rel="noopener noreferrer">
                View source ↗
              </a>
            )}
            {project.npmPackage && (
              <a className="underline underline-offset-4" href={`https://www.npmjs.com/package/${project.npmPackage}`} target="_blank" rel="noopener noreferrer">
                View on npm ↗
              </a>
            )}
          </div>
        )}
      </header>

      {project.image && project.image !== "undefined" && (
        <figure className="mt-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted/30">
            <Image src={project.image} alt={project.altImage} fill unoptimized priority className="object-contain" />
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">{study.coverCaption}</figcaption>
        </figure>
      )}

      <div className="mt-16 grid gap-12 md:grid-cols-[1fr_2fr]">
        <aside className="min-w-0 space-y-6 text-sm text-muted-foreground">
          <div className="space-y-2">
            <h2 className="font-semibold text-foreground">Built with</h2>
            <p>{project.techstack.join(" · ")}</p>
          </div>
          {project.npmPackage && <ProjectDownloads name={project.npmPackage} title="npm downloads" />}
          {project.vsCodeExtension && <ProjectDownloads name={project.vsCodeExtension} source="vscode" />}
        </aside>
        <div className="space-y-10 leading-relaxed text-muted-foreground">
          {sections.map(({ title, text }) => (
            <section key={title}>
              <h2 className="mb-3 text-2xl font-semibold text-foreground">{title}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </div>

      {study.screenshots && (
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {study.screenshots.map(({ src, caption }) => (
            <figure key={src}>
              <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted/30">
                <Image src={src} alt={caption} fill unoptimized className="object-contain" />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </main>
  );
}
