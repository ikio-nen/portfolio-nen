import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { ProjectItem } from "@/lib/types";
import { projectCover } from "@/lib/covers";
import { BentoTilt, SpotlightGlow } from "@/components/zentry/BentoCard";
import { cn } from "@/lib/utils";

const STATUS_PILL = "type-label rounded-full px-3 py-1";

function FeaturedProjectTile({
  project,
  className,
}: {
  project: ProjectItem;
  className?: string;
}) {
  const cover = projectCover(project);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setCursor({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  return (
    <BentoTilt className={cn("bento-tilt_1 flex flex-col bg-surface", className)}>
      <div
        className="relative flex size-full flex-col"
        onMouseMove={onMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        {/* Pure 16:10 media slot — ONLY status badge at top-left, zero text collision */}
        <Link
          to={`/projects/${project.slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden bg-ink border-b border-white/12"
        >
          {cover && (
            <img
              src={cover.src}
              alt={cover.alt}
              loading="lazy"
              decoding="async"
              className={`size-full object-cover ${
                cover.concept ? "object-center" : "object-top"
              }`}
            />
          )}
          <span
            className={`${STATUS_PILL} absolute top-3 left-3 ${
              project.isLive ? "bg-lime text-ink" : "bg-crimson text-ink"
            }`}
          >
            {project.isLive ? "Live" : "In Progress"}
          </span>
        </Link>

        <SpotlightGlow active={hovering} pos={cursor} />

        {/* Solid bottom metadata bar */}
        <div className="relative z-10 flex flex-1 flex-col justify-between gap-4 bg-surface p-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-zdisplay text-[28px] md:text-[36px] leading-none text-ice">
                {project.title}
              </h3>
              <span className="text-[12px] font-medium text-mist/75">
                {project.credit}
              </span>
            </div>
            <p className="max-w-[60ch] text-[16px] leading-relaxed text-mist/85">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              to={`/projects/${project.slug}`}
              className="type-label inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 bg-ink px-4 text-ice transition-colors hover:border-lime hover:bg-lime hover:text-ink"
            >
              Case Study <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {project.isLive && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-label inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-lime/45 bg-ink px-4 text-lime transition-colors hover:bg-lime hover:text-ink"
              >
                Live <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-label inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-ink px-3.5 text-mist hover:border-white/50"
              >
                <Github className="h-3.5 w-3.5" /> Repo
              </a>
            )}
          </div>
        </div>
      </div>
    </BentoTilt>
  );
}

function CompactProjectTile({
  project,
  className,
}: {
  project: ProjectItem;
  className?: string;
}) {
  const cover = projectCover(project);

  return (
    <BentoTilt className={cn("bento-tilt_1 min-h-[184px] bg-surface", className)}>
      <div className="flex size-full">
        <div className="relative w-[96px] shrink-0 overflow-hidden bg-ink sm:w-[120px]">
          {cover && (
            <img
              src={cover.src}
              alt={cover.alt}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 size-full object-cover opacity-90 ${
                cover.concept ? "object-center" : "object-top"
              }`}
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent to-surface"
            aria-hidden="true"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`${STATUS_PILL} !px-2.5 !py-0.5 ${
                  project.isLive ? "bg-lime text-ink" : "bg-crimson text-ink"
                }`}
              >
                {project.isLive ? "Live" : "In Progress"}
              </span>
              <span className="type-caption truncate text-mist/70">
                {project.credit}
              </span>
            </div>
            <h3 className="type-title text-ice">
              {project.title}
            </h3>
            <p className="line-clamp-2 text-base leading-snug text-mist/75">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4">
            <Link
              to={`/projects/${project.slug}`}
              className="type-label inline-flex min-h-[44px] items-center gap-1 text-lime hover:text-ice"
            >
              Case study <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-label inline-flex min-h-[44px] items-center gap-1 text-mist/80 hover:text-lime"
              >
                Live <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} repository on GitHub`}
                className="type-label inline-flex min-h-[44px] items-center gap-1 text-mist/80 hover:text-lime"
              >
                <Github className="h-3.5 w-3.5" /> Repo
              </a>
            )}
          </div>
        </div>
      </div>
    </BentoTilt>
  );
}

export function ZentryBento({ projects }: { projects: ProjectItem[] }) {
  const ordered = useMemo(
    () =>
      projects
        .filter((p) => p.isPublished && p.slug !== "beamforger")
        .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99)),
    [projects]
  );

  const featured = ordered.slice(0, 4);
  const compact = ordered.slice(4);

  return (
    <section id="work" className="w-full bg-ink pb-24 pt-20 text-ice sm:pt-28">
      <div className="container mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="max-w-2xl pb-12 sm:pb-16">
          <p className="type-eyebrow text-lime">
            Systems &amp; Collaborations
          </p>
          <h2 className="type-h2 mt-3 text-ice">
            INTO THE BUILDS
          </h2>
          <p className="type-lead measure mt-3 text-mist/75">
            Real screenshots for live builds. In-progress builds show a concept cover and are
            marked <strong>In Progress</strong>.
          </p>
        </div>

        {/* 4-column grid on mobile, 12-column grid on desktop. */}
        <div className="grid grid-cols-4 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {featured.map((project) => (
            <FeaturedProjectTile
              key={project.slug}
              project={project}
              className="col-span-4 sm:col-span-2 lg:col-span-6"
            />
          ))}

          {compact.map((project) => (
            <CompactProjectTile
              key={project.slug}
              project={project}
              className="col-span-4 sm:col-span-1 lg:col-span-4"
            />
          ))}

          <BentoTilt className="bento-tilt_2 col-span-4 bg-violet sm:col-span-2 lg:col-span-12">
            <a
              href="https://github.com/ikio-nen"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between gap-4 p-6 text-paper sm:flex-row sm:items-center sm:px-8"
            >
              <div>
                <span className="type-label inline-block rounded-full bg-ink px-3 py-1 text-lime">
                  @ikio-nen
                </span>
                <h3 className="bento-title mt-3 text-paper">
                  MORE ON GITHUB
                </h3>
                <p className="measure mt-2 text-base font-medium text-paper">
                  Explore open repositories, n8n workflows, ESP32 experiments, and hackathon
                  builds.
                </p>
              </div>
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink text-lime">
                <ArrowUpRight className="h-7 w-7" />
              </span>
            </a>
          </BentoTilt>
        </div>
      </div>
    </section>
  );
}
