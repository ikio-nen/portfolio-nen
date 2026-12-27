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
        <span className="font-mono-label text-[11px] text-[#C41E3A]">404 / Project not found</span>
        <h1 className="font-display text-6xl text-[#F5F5F0]">Missing project.</h1>
        <Link to="/" className="inline-block border border-[#D4AF37] text-[#D4AF37] px-5 py-2.5 font-mono-label text-[11px]">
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
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono-label text-[10px] text-[#A3A098]">
        <Link to="/#work" className="inline-flex items-center gap-1.5 hover:text-[#D4AF37]">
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
          <span className="font-mono-label text-[10px] text-[#D4AF37]">{project.credit}</span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl leading-[0.88] text-[#F5F5F0]">
          {project.title}
        </h1>
        <p className="text-base text-[#CFCBC2] max-w-2xl">{project.summary}</p>
        {project.slug === "hunchfall" && (
          <div className="inline-block border border-[#C41E3A] bg-[#C41E3A]/15 px-3 py-1 font-mono-label text-[10px] text-[#F26378]">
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
                : "w-full max-h-[520px] object-contain bg-black mx-auto block"
            }
          />
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 border border-white/15 glass-panel divide-y sm:divide-y-0 sm:divide-x divide-white/15">
        <div className="p-4">
          <div className="font-mono-label text-[9px] text-[#A3A098]">Credit</div>
          <div className="text-sm text-[#D4AF37] mt-1">{project.credit}</div>
        </div>
        <div className="p-4">
          <div className="font-mono-label text-[9px] text-[#A3A098]">Role</div>
          <div className="text-sm text-[#F5F5F0] mt-1">{project.role}</div>
        </div>
        <div className="p-4">
          <div className="font-mono-label text-[9px] text-[#A3A098]">Category</div>
          <div className="text-sm text-[#F5F5F0] mt-1">{project.category}</div>
        </div>
        <div className="p-4">
          <div className="font-mono-label text-[9px] text-[#A3A098]">Year</div>
          <div className="text-sm text-[#F5F5F0] mt-1">{project.year}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="glass-panel p-6 space-y-2">
          <h2 className="font-mono-label text-[10.5px] text-[#D4AF37]">/ Overview</h2>
          <p className="text-sm text-[#CFCBC2] leading-relaxed">{project.overview}</p>
        </section>
        <section className="glass-panel p-6 space-y-2">
          <h2 className="font-mono-label text-[10.5px] text-[#D4AF37]">/ Challenge</h2>
          <p className="text-sm text-[#CFCBC2] leading-relaxed">{project.challenge}</p>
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
        <h2 className="font-mono-label text-[10.5px] text-[#D4AF37]">/ Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tag) => (
            <span
              key={tag}
              className="border border-white/20 bg-black/70 px-3 py-1 font-mono text-[11px] text-[#F5F5F0]"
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
            className="inline-flex items-center gap-2 bg-[#D4AF37] text-black px-5 py-2.5 font-mono-label text-[11px] font-semibold"
          >
            Open live site <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/25 bg-black/70 text-[#F5F5F0] px-5 py-2.5 font-mono-label text-[11px] hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <Github className="w-3.5 h-3.5" /> Source repo
          </a>
        )}
        {project.secondaryRepoUrl && (
          <a
            href={project.secondaryRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/15 bg-black/50 text-[#A3A098] px-5 py-2.5 font-mono-label text-[11px] hover:text-[#F5F5F0]"
          >
            Companion repo <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      <nav className="grid grid-cols-2 border border-white/15 glass-panel divide-x divide-white/15">
        <Link to={`/projects/${prev.slug}`} className="p-5 hover:bg-white/5 transition-colors">
          <div className="font-mono-label text-[9.5px] text-[#A3A098] flex items-center gap-1">
            <ArrowLeft className="w-3 h-3" /> Previous
          </div>
          <div className="font-display text-3xl text-[#F5F5F0] mt-1">{prev.title}</div>
        </Link>
        <Link to={`/projects/${next.slug}`} className="p-5 text-right hover:bg-white/5 transition-colors">
          <div className="font-mono-label text-[9.5px] text-[#A3A098] flex items-center justify-end gap-1">
            Next <ArrowRight className="w-3 h-3" />
          </div>
          <div className="font-display text-3xl text-[#F5F5F0] mt-1">{next.title}</div>
        </Link>
      </nav>
    </article>
  );
}
