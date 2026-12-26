export interface ProjectItem {
  id: number;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  isLive: boolean;
  isFeatured: boolean;
  isPublished: boolean;
  credit: string;
  summary: string;
  overview: string;
  challenge: string;
  stack: string[];
  imagePath: string | null;
  liveUrl: string | null;
  repoUrl: string | null;
  secondaryRepoUrl: string | null;
  year: string;
  role: string;
  sortOrder: number;
  updatedAt: string;
}

export interface PipelineNode {
  id: number;
  stepOrder: number;
  label: string;
  title: string;
  detail: string;
  meta: string;
  accent: "neutral" | "crimson" | "gold" | string;
}

export interface MediaItem {
  id: number;
  section: "kaizo" | "hardware" | "wall" | "sound" | string;
  title: string;
  subtitle: string;
  description: string;
  imagePath: string;
  videoPath: string | null;
  credit: string;
  matBg: string;
  accent: "neutral" | "crimson" | "gold" | string;
  isWide: boolean;
  isPublished: boolean;
  sortOrder: number;
  updatedAt: string;
}

export interface BootstrapData {
  projects: ProjectItem[];
  pipelines: Record<string, PipelineNode[]>;
  media: {
    kaizo: MediaItem[];
    hardware: MediaItem[];
    wall: MediaItem[];
    sound: MediaItem[];
  };
  copy: Record<string, string>;
  totalViews: number;
  cms: { db: string; r2: boolean };
}

export interface MessageRow {
  id: number;
  name: string;
  email: string;
  topic: string;
  message: string;
  created_at: string;
}

export interface AuditRow {
  id: number;
  action: string;
  entity_type: string;
  entity_id: string;
  summary: string;
  created_at: string;
}
