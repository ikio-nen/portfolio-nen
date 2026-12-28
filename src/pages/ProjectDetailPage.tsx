import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import type { BootstrapData } from "@/lib/types";
import { projectCover } from "@/lib/covers";
import { Badge } from "@/components/ui/primitives";
import { PipelineExplorer } from "@/components/site/PipelineExplorer";
import { MediaTile } from "@/components/site/MediaTile";

export function ProjectDetailPage({ data }: { data: BootstrapData }) {
  const { slug } = useParams<{ slug: string }>();
  const idx = data.projects.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? data.projects[idx] : undefined;

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center space-y-5">
        <span className="type-label text-crimson">404 / Project not found</span>
        <h1 className="type-h1 text-ice">Missing project.</h1>
        <Link
          to="/"
          className="type-label inline-flex min-h-[44px] items-center border border-lime text-lime px-5 hover:bg-lime hover:text-ink transition-colors"
        >
          ← Back to portfolio
        </Link>
      </div>
    );
  }

  const prev = data.projects[(idx - 1 + data.projects.length) % data.projects.length];
  const next = data.projects[(idx + 1) % data.projects.length];
  const pipeline = data.pipelines[project.slug];
  const cover = projectCover(project);

  return (
    <article className="max-w-5xl mx-auto px-4 lg:px-7 py-10 space-y-8">
      <div className="type-label flex flex-wrap items-center justify-between gap-3 text-mist/60">
        <Link to="/#work" className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-lime">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to work index
        </Link>
        <span>
          Project {project.number} / {String(data.projects.length).padStart(2, "0")}
        </span>
      </div>

      <header className="glass-deep p-6 md:p-9 space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge tone={project.isLive ? "live" : project.status === "In Progress" ? "wip" : "neutral"}>
            {project.status}
          </Badge>
          <span className="type-label text-lime">{project.credit}</span>
        </div>
        <h1 className="type-h1 text-ice">
          {project.title}
        </h1>
        <p className="type-lead measure text-mist/85">{project.summary}</p>
        {project.slug === "hunchfall" && (
          <div className="type-label inline-block border border-crimson bg-crimson/15 px-3 py-1 text-crimson">
            paper prediction · no trade placed
          </div>
        )}
      </header>

      {cover && (
        <div className="glass-panel p-3">
          <img
            src={cover.src}
            alt={cover.alt}
            decoding="async"
            className={
              cover.concept
                ? "w-full h-auto block mx-auto"
                : "w-full max-h-[520px] object-contain bg-ink mx-auto block"
            }
          />
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 border border-white/15 glass-panel divide-y sm:divide-y-0 sm:divide-x divide-white/15">
        <div className="p-4">
          <div className="type-label text-mist/60">Credit</div>
          <div className="type-body text-lime mt-1">{project.credit}</div>
        </div>
        <div className="p-4">
          <div className="type-label text-mist/60">Role</div>
          <div className="type-body text-paper mt-1">{project.role}</div>
        </div>
        <div className="p-4">
          <div className="type-label text-mist/60">Category</div>
          <div className="type-body text-paper mt-1">{project.category}</div>
        </div>
        <div className="p-4">
          <div className="type-label text-mist/60">Year</div>
          <div className="type-body text-paper mt-1">{project.year}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="glass-panel p-6 space-y-2">
          <h2 className="type-label text-lime">/ Overview</h2>
          <p className="type-body measure text-mist/85">{project.overview}</p>
        </section>
        <section className="glass-panel p-6 space-y-2">
          <h2 className="type-label text-lime">/ Challenge</h2>
          <p className="type-body measure text-mist/85">{project.challenge}</p>
        </section>
      </div>

      {pipeline && pipeline.length > 0 && (
        <PipelineExplorer pipelines={{ [project.slug]: pipeline }} />
      )}

      {project.slug === "kaizo" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.media.kaizo.map((m) => (
            <MediaTile key={m.id} item={m} />
          ))}
        </div>
      )}

      <section className="glass-panel p-6 space-y-3">
        <h2 className="type-label text-lime">/ Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tag) => (
            <span
              key={tag}
              className="type-label border border-white/20 bg-ink/70 px-3 py-1 text-paper"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="type-label inline-flex min-h-[44px] items-center gap-2 bg-lime text-ink px-5 hover:bg-paper transition-colors"
          >
            Open live site <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="type-label inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-ink/70 text-paper px-5 hover:border-lime hover:text-lime transition-colors"
          >
            <Github className="w-3.5 h-3.5" /> Source repo
          </a>
        )}
        {project.secondaryRepoUrl && (
          <a
            href={project.secondaryRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="type-label inline-flex min-h-[44px] items-center gap-2 border border-white/15 bg-ink/50 text-mist/65 px-5 hover:text-paper transition-colors"
          >
            Companion repo <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      <nav aria-label="Project pagination" className="grid grid-cols-2 border border-white/15 glass-panel divide-x divide-white/15">
        <Link to={`/projects/${prev.slug}`} className="p-5 hover:bg-white/5 transition-colors">
          <div className="type-label text-mist/60 flex items-center gap-1">
            <ArrowLeft className="w-3 h-3" /> Previous
          </div>
          <div className="type-title text-ice mt-1">{prev.title}</div>
        </Link>
        <Link to={`/projects/${next.slug}`} className="p-5 text-right hover:bg-white/5 transition-colors">
          <div className="type-label text-mist/60 flex items-center justify-end gap-1">
            Next <ArrowRight className="w-3 h-3" />
          </div>
          <div className="type-title text-ice mt-1">{next.title}</div>
        </Link>
      </nav>
    </article>
  );
}
