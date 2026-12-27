import type { ProjectItem } from "@/lib/types";

/**
 * In-progress builds that have no real screenshot yet. Some rows in D1 still point at
 * unrelated poster art in /assets/art/; until the CMS image is updated (or no image is set),
 * the UI shows a branded concept cover instead of that art.
 */
export const CONCEPT_COVERS: Record<string, string> = {
  solhustle: "/assets/projects/solhustle.svg",
  kavach: "/assets/projects/kavach.svg",
  hunchfall: "/assets/projects/hunchfall.svg",
  "jodiac-outreach": "/assets/projects/jodiac-outreach.svg",
  autoshorts: "/assets/projects/autoshorts.svg",
};

export interface ProjectCover {
  src: string;
  alt: string;
  /** true when this is a branded concept cover, not a product screenshot */
  concept: boolean;
}

function usesUnrelatedArt(path: string | null): boolean {
  return !path || path.startsWith("/assets/art/");
}

export function projectCover(project: Pick<ProjectItem, "slug" | "title" | "imagePath" | "isLive">): ProjectCover | null {
  const concept = CONCEPT_COVERS[project.slug];
  const path = project.imagePath;
  if (concept && usesUnrelatedArt(path)) {
    return { src: concept, alt: `${project.title} concept cover`, concept: true };
  }
  if (path) {
    return { src: path, alt: `${project.title} screenshot`, concept: false };
  }
  return null;
}
