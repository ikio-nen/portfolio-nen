import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { ProjectItem } from "@/lib/types";
import { projectCover } from "@/lib/covers";
import { BentoTilt, SpotlightGlow } from "@/components/zentry/BentoCard";

const STATUS_PILL =
  "rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-widest";

function FeaturedProjectTile({ project }: { project: ProjectItem }) {
  const cover = projectCover(project);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setCursor({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  return (
    <BentoTilt className="bento-tilt_1 min-h-[380px] bg-[#0C0C0F] sm:min-h-[420px]">
      <div
        className="relative flex size-full flex-col justify-between"
        onMouseMove={onMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        {cover && (
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 size-full ${
              cover.concept ? "object-cover object-center opacity-90" : "object-cover object-top opacity-75"
            }`}
          />
        )}

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#010101]/95 via-[#010101]/45 to-[#010101]/25"
          aria-hidden="true"
        />

        <SpotlightGlow active={hovering} pos={cursor} />

        <div className="relative z-10 flex items-start justify-between gap-3 p-5">
          <span
            className={`${STATUS_PILL} ${
              project.isLive ? "bg-[#EDFF66] text-[#010101]" : "bg-[#FF3B5C] text-[#010101]"
            }`}
          >
            {project.isLive ? "Live" : "In Progress"}
          </span>
          <span className="rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[11px] font-medium text-[#DFDFF2]">
            {project.credit}
          </span>
        </div>

        <div className="relative z-10 space-y-3 p-5 sm:p-6">
          <div>
            <h3 className="bento-title text-[#F0F2FA]">{project.title}</h3>
            <p className="mt-2 line-clamp-2 max-w-md font-zsans text-[14px] leading-relaxed text-[#DFDFF2]/85">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 bg-black/75 px-4 text-[11px] font-semibold uppercase tracking-widest text-[#F0F2FA] transition-colors hover:border-[#EDFF66] hover:bg-[#EDFF66] hover:text-[#010101]"
            >
              Case Study <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {project.isLive && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#EDFF66]/45 bg-black/70 px-4 text-[11px] font-semibold uppercase tracking-widest text-[#EDFF66] transition-colors hover:bg-[#EDFF66] hover:text-[#010101]"
              >
                Live <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3.5 text-[11px] font-semibold uppercase tracking-widest text-[#DFDFF2] hover:border-white/50"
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

function CompactProjectTile({ project }: { project: ProjectItem }) {
  const cover = projectCover(project);

  return (
    <BentoTilt className="bento-tilt_1 min-h-[176px] bg-[#0C0C0F]">
      <div className="flex size-full">
        <div className="relative w-[96px] shrink-0 overflow-hidden bg-black sm:w-[120px]">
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
            className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0C0C0F]"
            aria-hidden="true"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`${STATUS_PILL} !px-2.5 !py-0.5 !text-[10px] ${
                  project.isLive ? "bg-[#EDFF66] text-[#010101]" : "bg-[#FF3B5C] text-[#010101]"
                }`}
              >
                {project.isLive ? "Live" : "In Progress"}
              </span>
              <span className="truncate font-zsans text-[11px] text-[#DFDFF2]/70">
                {project.credit}
              </span>
            </div>
            <h3 className="font-zdisplay text-[26px] leading-[0.95] text-[#F0F2FA]">
              {project.title}
            </h3>
            <p className="line-clamp-2 font-zsans text-[12.5px] leading-relaxed text-[#DFDFF2]/75">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex min-h-[44px] items-center gap-1 font-zsans text-[11px] font-semibold uppercase tracking-widest text-[#EDFF66] hover:text-[#F0F2FA]"
            >
              Case study <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 font-zsans text-[11px] font-semibold uppercase tracking-widest text-[#DFDFF2]/80 hover:text-[#EDFF66]"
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
                className="inline-flex min-h-[44px] items-center gap-1 font-zsans text-[11px] font-semibold uppercase tracking-widest text-[#DFDFF2]/80 hover:text-[#EDFF66]"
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
    <section id="work" className="w-full bg-[#010101] pb-24 pt-20 text-[#F0F2FA] sm:pt-28">
      <div className="container mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="max-w-2xl pb-12 sm:pb-16">
          <p className="font-zsans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EDFF66]">
            Systems &amp; Collaborations
          </p>
          <h2 className="mt-3 font-zdisplay text-[48px] text-[#F0F2FA] sm:text-[72px]">
            INTO THE BUILDS
          </h2>
          <p className="mt-3 font-zsans text-[15px] leading-relaxed text-[#DFDFF2]/70 sm:text-[17px]">
            Real screenshots for live builds. In-progress builds show a concept cover and are
            marked <strong>In Progress</strong>.
          </p>
        </div>

        {featured.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {featured.map((project) => (
              <FeaturedProjectTile key={project.slug} project={project} />
            ))}
          </div>
        )}

        {compact.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {compact.map((project) => (
              <CompactProjectTile key={project.slug} project={project} />
            ))}
          </div>
        )}

        <BentoTilt className="bento-tilt_2 mt-5 bg-[#5724FF] sm:mt-6">
          <a
            href="https://github.com/ikio-nen"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between gap-4 p-6 text-[#010101] sm:flex-row sm:items-center sm:px-8"
          >
            <div>
              <span className="inline-block rounded-full bg-[#010101] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#EDFF66]">
                @ikio-nen
              </span>
              <h3 className="bento-title mt-3 text-[36px] text-[#010101] sm:text-[48px]">
                MORE ON GITHUB
              </h3>
              <p className="mt-2 max-w-xl font-zsans text-[14px] font-medium text-[#010101]/80">
                Explore open repositories, n8n workflows, ESP32 experiments, and hackathon
                builds.
              </p>
            </div>
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#010101] text-[#EDFF66]">
              <ArrowUpRight className="h-7 w-7" />
            </span>
          </a>
        </BentoTilt>
      </div>
    </section>
  );
}
