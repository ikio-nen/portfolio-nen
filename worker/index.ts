const ALLOWED_TOPICS = new Set(["general", "hackathon", "kaizo", "engineering"]);
const ALLOWED_MEDIA_SECTIONS = new Set(["kaizo", "hardware", "wall", "sound"]);
const ALLOWED_ACCENTS = new Set(["neutral", "crimson", "gold"]);
const MAX_BODY_BYTES = 32_768;
const SESSION_COOKIE = "ikio_admin_session";
const SESSION_TTL_SEC = 60 * 60 * 24;

type ProjectRow = {
  id: number;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  is_live: number;
  is_featured: number;
  is_published: number;
  credit: string;
  summary: string;
  overview: string;
  challenge: string;
  stack_json: string;
  image_path: string | null;
  live_url: string | null;
  repo_url: string | null;
  secondary_repo_url: string | null;
  year: string;
  role: string;
  sort_order: number;
  updated_at: string;
};

type PipelineRow = {
  id: number;
  project_slug: string;
  step_order: number;
  label: string;
  title: string;
  detail: string;
  meta: string;
  accent: string;
  updated_at: string;
};

type MediaRow = {
  id: number;
  section: string;
  title: string;
  subtitle: string;
  description: string;
  image_path: string;
  video_path: string | null;
  credit: string;
  mat_bg: string;
  accent: string;
  is_wide: number;
  is_published: number;
  sort_order: number;
  updated_at: string;
};

function json(data: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      ...extraHeaders,
    },
  });
}

function logInfo(message: string, extra?: Record<string, unknown>): void {
  console.log(JSON.stringify({ level: "info", message, ...extra }));
}

function logError(message: string, error: unknown, extra?: Record<string, unknown>): void {
  console.error(
    JSON.stringify({
      level: "error",
      message,
      error: error instanceof Error ? error.message : String(error),
      ...extra,
    })
  );
}

function getAdminToken(env: Env): string | undefined {
  return (env as Env & { ADMIN_TOKEN?: string }).ADMIN_TOKEN;
}

async function readJsonBody<T>(request: Request): Promise<T | null> {
  const len = request.headers.get("Content-Length");
  if (len && Number(len) > MAX_BODY_BYTES) return null;
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return null;
  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

async function sha256Equal(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b)),
  ]);
  return crypto.subtle.timingSafeEqual(ha, hb);
}

async function hmacSign(message: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function parseCookie(header: string, name: string): string | null {
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return rest.join("=") || null;
  }
  return null;
}

async function isAuthorized(request: Request, env: Env): Promise<{ ok: boolean; configured: boolean }> {
  const secret = getAdminToken(env);
  if (!secret) return { ok: false, configured: false };

  const authHeader = request.headers.get("Authorization") ?? "";
  const bearer = authHeader.match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
  if (bearer && (await sha256Equal(bearer, secret))) {
    return { ok: true, configured: true };
  }

  const cookieVal = parseCookie(request.headers.get("Cookie") ?? "", SESSION_COOKIE);
  if (cookieVal) {
    const [expStr, sig] = cookieVal.split(".");
    const exp = Number(expStr);
    if (expStr && sig && Number.isFinite(exp) && exp > Math.floor(Date.now() / 1000)) {
      const expectedSig = await hmacSign(`admin:${expStr}`, secret);
      if (await sha256Equal(sig, expectedSig)) {
        return { ok: true, configured: true };
      }
    }
  }

  return { ok: false, configured: true };
}

function mapProject(row: ProjectRow) {
  let stack: string[] = [];
  try {
    const parsed = JSON.parse(row.stack_json);
    if (Array.isArray(parsed)) stack = parsed.map(String);
  } catch {
    stack = [];
  }
  return {
    id: row.id,
    slug: row.slug,
    number: row.number,
    title: row.title,
    subtitle: row.subtitle,
    category: row.category,
    status: row.status,
    isLive: row.is_live === 1,
    isFeatured: row.is_featured === 1,
    isPublished: row.is_published === 1,
    credit: row.credit,
    summary: row.summary,
    overview: row.overview,
    challenge: row.challenge,
    stack,
    imagePath: row.image_path,
    liveUrl: row.live_url,
    repoUrl: row.repo_url,
    secondaryRepoUrl: row.secondary_repo_url,
    year: row.year,
    role: row.role,
    sortOrder: row.sort_order,
    updatedAt: row.updated_at,
  };
}

function mapMedia(row: MediaRow) {
  return {
    id: row.id,
    section: row.section,
    title: row.title,
    subtitle: row.subtitle,
    description: row.description,
    imagePath: row.image_path,
    videoPath: row.video_path,
    credit: row.credit,
    matBg: row.mat_bg,
    accent: row.accent,
    isWide: row.is_wide === 1,
    isPublished: row.is_published === 1,
    sortOrder: row.sort_order,
    updatedAt: row.updated_at,
  };
}

function normalizeSlug(raw: unknown): string {
  if (typeof raw !== "string") return "/";
  const t = raw.trim().slice(0, 120);
  if (!t || !t.startsWith("/")) return "/";
  return t.replace(/\/+$/, "") || "/";
}

function cleanPath(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const t = raw.trim();
  if (!t) return null;
  if (t.startsWith("/")) return t.slice(0, 260);
  return null;
}

function cleanUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const t = raw.trim();
  if (!t) return null;
  try {
    const parsed = new URL(t);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.toString();
    return null;
  } catch {
    return null;
  }
}

async function writeAudit(env: Env, action: string, entityType: string, entityId: string, summary: string) {
  await env.DB.prepare(
    "INSERT INTO audit_log (action, entity_type, entity_id, summary) VALUES (?, ?, ?, ?)"
  )
    .bind(action, entityType, entityId, summary.slice(0, 240))
    .run();
}

async function handlePublicApi(request: Request, url: URL, env: Env): Promise<Response | null> {
  const { pathname } = url;
  const method = request.method;

  if (pathname === "/api/health" && method === "GET") {
    await env.DB.prepare("SELECT 1 AS ok").first();
    return json({ ok: true, db: "connected", r2: false });
  }

  if (pathname === "/api/bootstrap" && method === "GET") {
    const [projectsRes, pipelineRes, mediaRes, copyRes, viewsRow] = await Promise.all([
      env.DB.prepare(
        "SELECT * FROM projects WHERE is_published = 1 ORDER BY sort_order ASC, id ASC"
      ).all<ProjectRow>(),
      env.DB.prepare(
        "SELECT * FROM pipeline_nodes ORDER BY project_slug ASC, step_order ASC"
      ).all<PipelineRow>(),
      env.DB.prepare(
        "SELECT * FROM media_items WHERE is_published = 1 ORDER BY section ASC, sort_order ASC, id ASC"
      ).all<MediaRow>(),
      env.DB.prepare("SELECT key, value FROM site_copy").all<{ key: string; value: string }>(),
      env.DB.prepare("SELECT COALESCE(SUM(views), 0) AS total FROM page_views").first<{ total: number }>(),
    ]);

    const copy: Record<string, string> = {};
    for (const row of copyRes.results) copy[row.key] = row.value;

    const pipelines: Record<string, Array<{
      id: number;
      stepOrder: number;
      label: string;
      title: string;
      detail: string;
      meta: string;
      accent: string;
    }>> = {};
    for (const n of pipelineRes.results) {
      if (!pipelines[n.project_slug]) pipelines[n.project_slug] = [];
      pipelines[n.project_slug].push({
        id: n.id,
        stepOrder: n.step_order,
        label: n.label,
        title: n.title,
        detail: n.detail,
        meta: n.meta,
        accent: n.accent,
      });
    }

    const media = {
      kaizo: mediaRes.results.filter((m) => m.section === "kaizo").map(mapMedia),
      hardware: mediaRes.results.filter((m) => m.section === "hardware").map(mapMedia),
      wall: mediaRes.results.filter((m) => m.section === "wall").map(mapMedia),
      sound: mediaRes.results.filter((m) => m.section === "sound").map(mapMedia),
    };

    return json(
      {
        projects: projectsRes.results.map(mapProject),
        pipelines,
        media,
        copy,
        totalViews: viewsRow?.total ?? 0,
        cms: { db: "connected", r2: false },
      },
      200,
      { "Cache-Control": "public, max-age=30, stale-while-revalidate=120" }
    );
  }

  if (pathname === "/api/projects" && method === "GET") {
    const { results } = await env.DB.prepare(
      "SELECT * FROM projects WHERE is_published = 1 ORDER BY sort_order ASC, id ASC"
    ).all<ProjectRow>();
    return json({ projects: results.map(mapProject) });
  }

  if (pathname.startsWith("/api/projects/") && method === "GET") {
    const slug = pathname.slice("/api/projects/".length).trim();
    if (!slug) return json({ error: "Project slug required" }, 400);
    const [row, nodesRes] = await Promise.all([
      env.DB.prepare("SELECT * FROM projects WHERE slug = ? AND is_published = 1")
        .bind(slug)
        .first<ProjectRow>(),
      env.DB.prepare("SELECT * FROM pipeline_nodes WHERE project_slug = ? ORDER BY step_order ASC")
        .bind(slug)
        .all<PipelineRow>(),
    ]);
    if (!row) return json({ error: "Project not found" }, 404);
    return json({
      project: mapProject(row),
      pipeline: nodesRes.results.map((n) => ({
        id: n.id,
        stepOrder: n.step_order,
        label: n.label,
        title: n.title,
        detail: n.detail,
        meta: n.meta,
        accent: n.accent,
      })),
    });
  }

  if (pathname === "/api/views" && method === "POST") {
    const body = await readJsonBody<{ slug?: unknown }>(request);
    if (!body) return json({ error: "Invalid JSON payload" }, 400);
    const slug = normalizeSlug(body.slug);
    const row = await env.DB.prepare(
      `INSERT INTO page_views (slug, views, updated_at)
       VALUES (?, 1, datetime('now'))
       ON CONFLICT(slug) DO UPDATE SET views = views + 1, updated_at = datetime('now')
       RETURNING views`
    )
      .bind(slug)
      .first<{ views: number }>();
    const total = await env.DB.prepare("SELECT COALESCE(SUM(views), 0) AS total FROM page_views").first<{ total: number }>();
    return json({ slug, views: row?.views ?? 1, totalViews: total?.total ?? 1 });
  }

  if (pathname === "/api/contact" && method === "POST") {
    const body = await readJsonBody<{ name?: unknown; email?: unknown; topic?: unknown; message?: unknown }>(request);
    if (!body) return json({ error: "Invalid JSON payload" }, 400);

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const topicRaw = typeof body.topic === "string" ? body.topic.trim().toLowerCase() : "general";
    const topic = ALLOWED_TOPICS.has(topicRaw) ? topicRaw : "general";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || name.length > 100) return json({ error: "Name is required (max 100 chars)." }, 400);
    if (!email || email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: "Enter a valid email address." }, 400);
    }
    if (!message || message.length > 2000) return json({ error: "Message is required (max 2000 chars)." }, 400);

    const row = await env.DB.prepare(
      "INSERT INTO messages (name, email, topic, message) VALUES (?, ?, ?, ?) RETURNING id, created_at"
    )
      .bind(name, email, topic, message)
      .first<{ id: number; created_at: string }>();

    logInfo("contact message saved", { id: row?.id, topic });
    return json({ ok: true, id: row?.id ?? null, createdAt: row?.created_at ?? null }, 201);
  }

  // Legacy token-protected messages route kept compatible
  if (pathname === "/api/messages" && method === "GET") {
    const auth = await isAuthorized(request, env);
    if (!auth.configured) return json({ error: "ADMIN_TOKEN secret is not configured." }, 503);
    if (!auth.ok) return json({ error: "Unauthorized" }, 401);
    const { results } = await env.DB.prepare(
      "SELECT id, name, email, topic, message, created_at FROM messages ORDER BY id DESC LIMIT 100"
    ).all();
    return json({ messages: results });
  }

  return null;
}

async function handleAdminApi(request: Request, url: URL, env: Env): Promise<Response> {
  const { pathname } = url;
  const method = request.method;

  if (pathname === "/api/admin/login" && method === "POST") {
    const secret = getAdminToken(env);
    if (!secret) return json({ error: "ADMIN_TOKEN secret is not configured on this Worker." }, 503);
    const body = await readJsonBody<{ token?: unknown }>(request);
    const provided = typeof body?.token === "string" ? body.token.trim() : "";
    if (!provided || !(await sha256Equal(provided, secret))) {
      return json({ error: "Invalid admin token." }, 401);
    }
    const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;
    const sig = await hmacSign(`admin:${exp}`, secret);
    const secureFlag = url.protocol === "https:" ? "; Secure" : "";
    return json(
      { ok: true, expiresAt: exp },
      200,
      {
        "Set-Cookie": `${SESSION_COOKIE}=${exp}.${sig}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_TTL_SEC}${secureFlag}`,
      }
    );
  }

  if (pathname === "/api/admin/logout" && method === "POST") {
    return json(
      { ok: true },
      200,
      { "Set-Cookie": `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0` }
    );
  }

  if (pathname === "/api/admin/session" && method === "GET") {
    const auth = await isAuthorized(request, env);
    return json({ authenticated: auth.ok, configured: auth.configured, r2Enabled: false });
  }

  // All remaining /api/admin/* routes require valid session or Bearer token
  const auth = await isAuthorized(request, env);
  if (!auth.configured) return json({ error: "ADMIN_TOKEN secret is not configured." }, 503);
  if (!auth.ok) return json({ error: "Unauthorized" }, 401);

  if (pathname === "/api/admin/overview" && method === "GET") {
    const [proj, media, msgs, views, audit] = await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS c FROM projects").first<{ c: number }>(),
      env.DB.prepare("SELECT COUNT(*) AS c FROM media_items").first<{ c: number }>(),
      env.DB.prepare("SELECT COUNT(*) AS c FROM messages").first<{ c: number }>(),
      env.DB.prepare("SELECT COALESCE(SUM(views), 0) AS c FROM page_views").first<{ c: number }>(),
      env.DB.prepare("SELECT * FROM audit_log ORDER BY id DESC LIMIT 20").all(),
    ]);
    return json({
      counts: {
        projects: proj?.c ?? 0,
        media: media?.c ?? 0,
        messages: msgs?.c ?? 0,
        views: views?.c ?? 0,
      },
      audit: audit.results,
      r2Enabled: false,
      limits: {
        d1Free: "500 MB per database (text/links only)",
        assetsFree: "20,000 files / 25 MiB max per file",
      },
    });
  }

  if (pathname === "/api/admin/projects" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT * FROM projects ORDER BY sort_order ASC, id ASC").all<ProjectRow>();
    return json({ projects: results.map(mapProject) });
  }

  if (pathname === "/api/admin/projects" && method === "POST") {
    const b = await readJsonBody<Record<string, unknown>>(request);
    if (!b) return json({ error: "Invalid JSON" }, 400);
    const slug = String(b.slug ?? "").trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").slice(0, 60);
    const title = String(b.title ?? "").trim().slice(0, 80);
    if (!slug || !title) return json({ error: "Slug and title are required." }, 400);

    const stack = Array.isArray(b.stack) ? b.stack.map((s) => String(s).trim()).filter(Boolean) : [];
    await env.DB.prepare(
      `INSERT INTO projects (
        slug, number, title, subtitle, category, status, is_live, is_featured, is_published,
        credit, summary, overview, challenge, stack_json, image_path, live_url, repo_url, secondary_repo_url,
        year, role, sort_order, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`
    )
      .bind(
        slug,
        String(b.number ?? "99").slice(0, 6),
        title,
        String(b.subtitle ?? "").slice(0, 120),
        String(b.category ?? "Systems").slice(0, 40),
        String(b.status ?? "In Progress").slice(0, 40),
        b.isLive ? 1 : 0,
        b.isFeatured ? 1 : 0,
        b.isPublished === false ? 0 : 1,
        String(b.credit ?? "Ikio").slice(0, 100),
        String(b.summary ?? "").slice(0, 320),
        String(b.overview ?? "").slice(0, 2000),
        String(b.challenge ?? "").slice(0, 1200),
        JSON.stringify(stack),
        cleanPath(b.imagePath),
        cleanUrl(b.liveUrl),
        cleanUrl(b.repoUrl),
        cleanUrl(b.secondaryRepoUrl),
        String(b.year ?? "2026").slice(0, 12),
        String(b.role ?? "Builder").slice(0, 60),
        Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : 99
      )
      .run();

    await writeAudit(env, "create", "project", slug, `Created project ${title}`);
    return json({ ok: true, slug }, 201);
  }

  if (pathname.startsWith("/api/admin/projects/") && method === "PUT") {
    const slug = pathname.slice("/api/admin/projects/".length).trim();
    const b = await readJsonBody<Record<string, unknown>>(request);
    if (!slug || !b) return json({ error: "Invalid request" }, 400);

    const existing = await env.DB.prepare("SELECT * FROM projects WHERE slug = ?").bind(slug).first<ProjectRow>();
    if (!existing) return json({ error: "Project not found" }, 404);

    const stack = Array.isArray(b.stack)
      ? b.stack.map((s) => String(s).trim()).filter(Boolean)
      : JSON.parse(existing.stack_json);

    await env.DB.prepare(
      `UPDATE projects SET
        number = ?, title = ?, subtitle = ?, category = ?, status = ?,
        is_live = ?, is_featured = ?, is_published = ?, credit = ?,
        summary = ?, overview = ?, challenge = ?, stack_json = ?,
        image_path = ?, live_url = ?, repo_url = ?, secondary_repo_url = ?,
        year = ?, role = ?, sort_order = ?, updated_at = datetime('now')
       WHERE slug = ?`
    )
      .bind(
        String(b.number ?? existing.number).slice(0, 6),
        String(b.title ?? existing.title).slice(0, 80),
        String(b.subtitle ?? existing.subtitle).slice(0, 120),
        String(b.category ?? existing.category).slice(0, 40),
        String(b.status ?? existing.status).slice(0, 40),
        b.isLive !== undefined ? (b.isLive ? 1 : 0) : existing.is_live,
        b.isFeatured !== undefined ? (b.isFeatured ? 1 : 0) : existing.is_featured,
        b.isPublished !== undefined ? (b.isPublished ? 1 : 0) : existing.is_published,
        String(b.credit ?? existing.credit).slice(0, 100),
        String(b.summary ?? existing.summary).slice(0, 320),
        String(b.overview ?? existing.overview).slice(0, 2000),
        String(b.challenge ?? existing.challenge).slice(0, 1200),
        JSON.stringify(stack),
        b.imagePath !== undefined ? cleanPath(b.imagePath) : existing.image_path,
        b.liveUrl !== undefined ? cleanUrl(b.liveUrl) : existing.live_url,
        b.repoUrl !== undefined ? cleanUrl(b.repoUrl) : existing.repo_url,
        b.secondaryRepoUrl !== undefined ? cleanUrl(b.secondaryRepoUrl) : existing.secondary_repo_url,
        String(b.year ?? existing.year).slice(0, 12),
        String(b.role ?? existing.role).slice(0, 60),
        b.sortOrder !== undefined && Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : existing.sort_order,
        slug
      )
      .run();

    await writeAudit(env, "update", "project", slug, `Updated project ${String(b.title ?? existing.title)}`);
    return json({ ok: true, slug });
  }

  if (pathname.startsWith("/api/admin/projects/") && method === "DELETE") {
    const slug = pathname.slice("/api/admin/projects/".length).trim();
    await env.DB.prepare("DELETE FROM projects WHERE slug = ?").bind(slug).run();
    await writeAudit(env, "delete", "project", slug, `Deleted project ${slug}`);
    return json({ ok: true });
  }

  if (pathname === "/api/admin/media" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT * FROM media_items ORDER BY section ASC, sort_order ASC, id ASC").all<MediaRow>();
    return json({ media: results.map(mapMedia) });
  }

  if (pathname === "/api/admin/media" && method === "POST") {
    const b = await readJsonBody<Record<string, unknown>>(request);
    if (!b) return json({ error: "Invalid JSON" }, 400);
    const section = String(b.section ?? "");
    const title = String(b.title ?? "").trim().slice(0, 100);
    const imagePath = cleanPath(b.imagePath);
    if (!ALLOWED_MEDIA_SECTIONS.has(section) || !title || !imagePath) {
      return json({ error: "Valid section, title, and repo image_path starting with / are required (no R2 uploads)." }, 400);
    }
    const accent = ALLOWED_ACCENTS.has(String(b.accent)) ? String(b.accent) : "neutral";
    const row = await env.DB.prepare(
      `INSERT INTO media_items (section, title, subtitle, description, image_path, video_path, credit, mat_bg, accent, is_wide, is_published, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`
    )
      .bind(
        section,
        title,
        String(b.subtitle ?? "").slice(0, 120),
        String(b.description ?? "").slice(0, 400),
        imagePath,
        cleanPath(b.videoPath),
        String(b.credit ?? "").slice(0, 100),
        String(b.matBg ?? "#0A0A0C").slice(0, 20),
        accent,
        b.isWide ? 1 : 0,
        b.isPublished === false ? 0 : 1,
        Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : 99
      )
      .first<{ id: number }>();

    await writeAudit(env, "create", "media", String(row?.id ?? ""), `Added ${section} item: ${title}`);
    return json({ ok: true, id: row?.id }, 201);
  }

  if (pathname.startsWith("/api/admin/media/") && method === "DELETE") {
    const id = Number(pathname.slice("/api/admin/media/".length));
    if (!Number.isFinite(id)) return json({ error: "Invalid ID" }, 400);
    await env.DB.prepare("DELETE FROM media_items WHERE id = ?").bind(id).run();
    await writeAudit(env, "delete", "media", String(id), `Removed media item #${id}`);
    return json({ ok: true });
  }

  if (pathname === "/api/admin/site-copy" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT key, value, updated_at FROM site_copy ORDER BY key ASC").all();
    return json({ copy: results });
  }

  if (pathname === "/api/admin/site-copy" && method === "PUT") {
    const b = await readJsonBody<{ updates?: Record<string, unknown> }>(request);
    if (!b?.updates || typeof b.updates !== "object") return json({ error: "updates object required" }, 400);
    const stmts = Object.entries(b.updates)
      .slice(0, 30)
      .map(([k, v]) =>
        env.DB.prepare(
          "INSERT INTO site_copy (key, value, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')"
        ).bind(k.slice(0, 60), String(v ?? "").slice(0, 1200))
      );
    if (stmts.length) await env.DB.batch(stmts);
    await writeAudit(env, "update", "site_copy", "batch", `Updated ${stmts.length} site copy field(s)`);
    return json({ ok: true, updated: stmts.length });
  }

  if (pathname === "/api/admin/messages" && method === "GET") {
    const { results } = await env.DB.prepare(
      "SELECT id, name, email, topic, message, created_at FROM messages ORDER BY id DESC LIMIT 200"
    ).all();
    return json({ messages: results });
  }

  if (pathname.startsWith("/api/admin/messages/") && method === "DELETE") {
    const id = Number(pathname.slice("/api/admin/messages/".length));
    if (!Number.isFinite(id)) return json({ error: "Invalid ID" }, 400);
    await env.DB.prepare("DELETE FROM messages WHERE id = ?").bind(id).run();
    await writeAudit(env, "delete", "message", String(id), `Deleted message #${id}`);
    return json({ ok: true });
  }

  return json({ error: "Admin endpoint not found" }, 404);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      try {
        if (url.pathname.startsWith("/api/admin/")) {
          return await handleAdminApi(request, url, env);
        }
        const pub = await handlePublicApi(request, url, env);
        return pub ?? json({ error: "API route not found" }, 404);
      } catch (error) {
        logError("api request failed", error, { method: request.method, path: url.pathname });
        return json({ error: "Internal server error" }, 500);
      }
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
