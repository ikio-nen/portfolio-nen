import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { ProjectItem } from "@/lib/types";
import { projectCover } from "@/lib/covers";
import { BentoTilt, SpotlightGlow } from "@/components/zentry/BentoCard";

function ProjectBentoTile({
  project,
  className = "",
  tall = false,
}: {
  project: ProjectItem;
  className?: string;
  tall?: boolean;
}) {
  const cover = projectCover(project);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setCursor({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  return (
    <BentoTilt className={`bento-tilt_1 bg-[#0C0C0F] ${tall ? "min-h-[420px] md:min-h-[540px]" : "min-h-[300px] md:min-h-[340px]"} ${className}`}>
      <div
        className="relative size-full flex flex-col justify-between"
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
            className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-widest ${
              project.isLive
                ? "bg-[#EDFF66] text-[#010101]"
                : "bg-[#FF3B5C] text-[#010101]"
            }`}
          >
            {project.isLive ? "Live" : "In Progress"}
          </span>
          <span className="rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[11px] font-medium text-[#DFDFF2]">
            {project.credit}
          </span>
        </div>

        <div className="relative z-10 p-5 sm:p-6 space-y-3">
          <div>
            <h3 className="bento-title text-[#F0F2FA]">{project.title}</h3>
            <p className="mt-2 max-w-md font-zsans text-[14px] text-[#DFDFF2]/85 leading-relaxed line-clamp-2">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/25 bg-black/75 px-4 text-[11px] font-semibold uppercase tracking-widest text-[#F0F2FA] hover:bg-[#EDFF66] hover:border-[#EDFF66] hover:text-[#010101] transition-colors"
            >
              Case Study <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            {project.isLive && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#EDFF66]/45 bg-black/70 px-4 text-[11px] font-semibold uppercase tracking-widest text-[#EDFF66] hover:bg-[#EDFF66] hover:text-[#010101] transition-colors"
              >
                Live <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3.5 text-[11px] font-semibold uppercase tracking-widest text-[#DFDFF2] hover:border-white/50"
              >
                <Github className="w-3.5 h-3.5" /> Repo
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

  const lead = ordered[0];
  const rest = ordered.slice(1);

  return (
    <section id="work" className="w-full bg-[#010101] pb-24 pt-20 sm:pt-28 text-[#F0F2FA]">
      <div className="container mx-auto px-4 sm:px-8 max-w-[1320px]">
        <div className="pb-12 sm:pb-16 max-w-2xl">
          <p className="font-zsans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EDFF66]">
            Verified Systems &amp; Collaborations
          </p>
          <h2 className="mt-3 font-zdisplay text-[48px] sm:text-[72px] text-[#F0F2FA]">
            INTO THE BUILDS
          </h2>
          <p className="mt-3 font-zsans text-[15px] sm:text-[17px] text-[#DFDFF2]/70 leading-relaxed">
            Real screenshots for verified HTTP 200 live deploys. In-progress or auth-gated builds
            carry honest branded concept covers and an <strong>In Progress</strong> status.
          </p>
        </div>

        {/* Full-width Lead Bento Card */}
        {lead && (
          <ProjectBentoTile
            project={lead}
            className="mb-6 h-[56vh] min-h-[380px] max-h-[560px] w-full"
          />
        )}

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((project, idx) => (
            <ProjectBentoTile
              key={project.slug}
              project={project}
              tall={idx === 0}
              className={idx === 0 ? "md:row-span-2" : ""}
            />
          ))}

          {/* Signature Electric-Violet Accent Tile */}
          <BentoTilt className="bento-tilt_2 bg-[#5724FF] min-h-[300px] md:min-h-[340px]">
            <a
              href="https://github.com/ikio-nen"
              target="_blank"
              rel="noopener noreferrer"
              className="flex size-full flex-col justify-between p-6 sm:p-8 text-[#010101]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-[#010101] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#EDFF66]">
                  @ikio-nen
                </span>
                <ArrowUpRight className="w-10 h-10 text-[#010101]" />
              </div>

              <div>
                <h3 className="bento-title text-[42px] sm:text-[64px] text-[#010101]">
                  MORE
                  <br />
                  ON GITHUB
                </h3>
                <p className="mt-2 font-zsans text-[14px] font-medium text-[#010101]/80 max-w-xs">
                  Explore open repositories, n8n workflows, ESP32 experiments, and hackathon
                  builds.
                </p>
              </div>
            </a>
          </BentoTilt>
        </div>
      </div>
    </section>
  );
}
