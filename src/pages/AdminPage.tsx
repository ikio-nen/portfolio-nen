import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  FolderGit2,
  Image as ImageIcon,
  FileText,
  Inbox,
  LogOut,
  Plus,
  Trash2,
  ArrowLeft,
  Save,
  AlertTriangle,
} from "lucide-react";
import type { AuditRow, MediaItem, MessageRow, ProjectItem } from "@/lib/types";
import { Badge, Button, Input, Select, Textarea } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

type Tab = "overview" | "projects" | "media" | "copy" | "messages";

interface OverviewData {
  counts: { projects: number; media: number; messages: number; views: number };
  audit: AuditRow[];
  r2Enabled: boolean;
  limits: { d1Free: string; assetsFree: string };
}

const EMPTY_PROJECT = {
  slug: "",
  number: "11",
  title: "",
  subtitle: "",
  category: "Systems",
  status: "In Progress",
  isLive: false,
  isFeatured: false,
  isPublished: true,
  credit: "Ikio",
  summary: "",
  overview: "",
  challenge: "",
  stackText: "",
  imagePath: "",
  liveUrl: "",
  repoUrl: "",
  secondaryRepoUrl: "",
  year: "2026",
  role: "Builder",
  sortOrder: 11,
};

export function AdminPage({ onDataChanged }: { onDataChanged: () => void }) {
  const [auth, setAuth] = useState<{ checking: boolean; ok: boolean; configured: boolean }>({
    checking: true,
    ok: false,
    configured: true,
  });
  const [tokenInput, setTokenInput] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [tab, setTab] = useState<Tab>("overview");
  const [toast, setToast] = useState<string>("");

  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [copyRows, setCopyRows] = useState<Array<{ key: string; value: string }>>([]);
  const [messages, setMessages] = useState<MessageRow[]>([]);

  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [pForm, setPForm] = useState(EMPTY_PROJECT);

  const [mForm, setMForm] = useState({
    section: "wall",
    title: "",
    subtitle: "",
    description: "",
    imagePath: "/assets/art/",
    videoPath: "",
    credit: "",
    matBg: "#0B0B0D",
    accent: "neutral",
    sortOrder: 20,
  });

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3200);
  };

  const loadAll = useCallback(async () => {
    const [ovRes, prRes, mdRes, cpRes, msRes] = await Promise.all([
      fetch("/api/admin/overview"),
      fetch("/api/admin/projects"),
      fetch("/api/admin/media"),
      fetch("/api/admin/site-copy"),
      fetch("/api/admin/messages"),
    ]);
    if (ovRes.status === 401) {
      setAuth({ checking: false, ok: false, configured: true });
      return;
    }
    if (ovRes.ok) setOverview((await ovRes.json()) as OverviewData);
    if (prRes.ok) setProjects(((await prRes.json()) as { projects: ProjectItem[] }).projects);
    if (mdRes.ok) setMedia(((await mdRes.json()) as { media: MediaItem[] }).media);
    if (cpRes.ok)
      setCopyRows(((await cpRes.json()) as { copy: Array<{ key: string; value: string }> }).copy);
    if (msRes.ok) setMessages(((await msRes.json()) as { messages: MessageRow[] }).messages);
  }, []);

  useEffect(() => {
    fetch("/api/admin/session")
      .then((r) => r.json())
      .then((s: { authenticated: boolean; configured: boolean }) => {
        setAuth({ checking: false, ok: s.authenticated, configured: s.configured });
        if (s.authenticated) void loadAll();
      })
      .catch(() => setAuth({ checking: false, ok: false, configured: true }));
  }, [loadAll]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginErr("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: tokenInput }),
    });
    const body = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok) {
      setLoginErr(body.error || "Login failed.");
      return;
    }
    setTokenInput("");
    setAuth({ checking: false, ok: true, configured: true });
    await loadAll();
    flash("Signed in to D1 CMS.");
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuth({ checking: false, ok: false, configured: true });
  };

  const startEdit = (p: ProjectItem) => {
    setEditingSlug(p.slug);
    setPForm({
      slug: p.slug,
      number: p.number,
      title: p.title,
      subtitle: p.subtitle,
      category: p.category,
      status: p.status,
      isLive: p.isLive,
      isFeatured: p.isFeatured,
      isPublished: p.isPublished,
      credit: p.credit,
      summary: p.summary,
      overview: p.overview,
      challenge: p.challenge,
      stackText: p.stack.join(", "),
      imagePath: p.imagePath ?? "",
      liveUrl: p.liveUrl ?? "",
      repoUrl: p.repoUrl ?? "",
      secondaryRepoUrl: p.secondaryRepoUrl ?? "",
      year: p.year,
      role: p.role,
      sortOrder: p.sortOrder,
    });
  };

  const saveProject = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      ...pForm,
      stack: pForm.stackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    const isNew = editingSlug === "__new__";
    const url = isNew ? "/api/admin/projects" : `/api/admin/projects/${editingSlug}`;
    const method = isNew ? "POST" : "PUT";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = (await res.json()) as { error?: string };
    if (!res.ok) {
      flash(`Error: ${body.error || "save failed"}`);
      return;
    }
    setEditingSlug(null);
    await loadAll();
    onDataChanged();
    flash(isNew ? "Project created." : "Project saved.");
  };

  const deleteProject = async (slug: string) => {
    if (!window.confirm(`Delete project "${slug}"?`)) return;
    await fetch(`/api/admin/projects/${slug}`, { method: "DELETE" });
    setEditingSlug(null);
    await loadAll();
    onDataChanged();
    flash(`Deleted ${slug}.`);
  };

  const addMedia = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/media", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mForm),
    });
    const body = (await res.json()) as { error?: string };
    if (!res.ok) {
      flash(`Error: ${body.error || "failed"}`);
      return;
    }
    setMForm({ ...mForm, title: "", subtitle: "", description: "", credit: "" });
    await loadAll();
    onDataChanged();
    flash("Media item added (repo path saved).");
  };

  const deleteMedia = async (id: number) => {
    await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
    await loadAll();
    onDataChanged();
    flash("Media item removed.");
  };

  const saveCopy = async (e: FormEvent) => {
    e.preventDefault();
    const updates: Record<string, string> = {};
    for (const r of copyRows) updates[r.key] = r.value;
    const res = await fetch("/api/admin/site-copy", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ updates }),
    });
    if (res.ok) {
      await loadAll();
      onDataChanged();
      flash("Site copy updated in D1.");
    }
  };

  const deleteMessage = async (id: number) => {
    await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    await loadAll();
    flash("Message deleted.");
  };

  if (auth.checking) {
    return (
      <div className="min-h-screen flex items-center justify-center font-mono text-xs text-[#A3A098]">
        Checking CMS session...
      </div>
    );
  }

  if (!auth.ok) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md glass-deep p-7 space-y-5">
          <div className="space-y-1">
            <span className="font-mono-label text-[10px] text-[#C41E3A]">IKIO // D1 CMS</span>
            <h1 className="font-display text-4xl text-[#F5F5F0]">Admin Sign In</h1>
            <p className="text-xs text-[#A3A098]">
              Enter your Worker <code className="text-[#D4AF37]">ADMIN_TOKEN</code> secret. Issues a
              24h HttpOnly session cookie.
            </p>
          </div>

          {!auth.configured && (
            <div className="border border-[#C41E3A] bg-[#C41E3A]/15 p-3 font-mono text-[11px] text-[#F26378]">
              CMS sign-in is not configured yet. The site owner must set the{" "}
              <code>ADMIN_TOKEN</code> secret and redeploy. (Local dev: add it to <code>.dev.vars</code>.)
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-3">
            <Input
              type="password"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder="Paste ADMIN_TOKEN..."
              autoFocus
              required
            />
            {loginErr && <p className="font-mono text-[11px] text-[#F26378]">{loginErr}</p>}
            <div className="flex items-center justify-between gap-3">
              <Button type="submit" variant="gold">
                Sign in →
              </Button>
              <Link to="/" className="font-mono text-[10.5px] text-[#A3A098] hover:text-[#F5F5F0]">
                ← Back to site
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const NAV: Array<{ id: Tab; label: string; icon: typeof LayoutDashboard; count?: number }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "projects", label: "Projects", icon: FolderGit2, count: projects.length },
    { id: "media", label: "Media (Repo)", icon: ImageIcon, count: media.length },
    { id: "copy", label: "Site Copy", icon: FileText },
    { id: "messages", label: "Inbox", icon: Inbox, count: messages.length },
  ];

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[240px_1fr] bg-black/75 backdrop-blur-md">
      {/* Sidebar */}
      <aside className="border-b lg:border-b-0 lg:border-r border-white/15 bg-[#050507] p-4 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div>
            <div className="font-display text-3xl text-[#F5F5F0] leading-none">
              IKIO <span className="text-[#D4AF37]">CMS</span>
            </div>
            <div className="font-mono-label text-[9px] text-[#A3A098] mt-1">D1 · NO R2</div>
          </div>

          <nav className="space-y-1">
            {NAV.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2.5 text-left font-mono text-[11px] border-l-2 transition-colors cursor-pointer",
                    tab === item.id
                      ? "border-l-[#D4AF37] bg-[#D4AF37]/10 text-[#F5F5F0]"
                      : "border-l-transparent text-[#A3A098] hover:text-[#F5F5F0] hover:bg-white/5"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-3.5 h-3.5" /> {item.label}
                  </span>
                  {item.count !== undefined && (
                    <span className="text-[10px] text-[#D4AF37]">{item.count}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-white/15 pt-4">
          <Link
            to="/"
            className="flex items-center gap-2 px-3 py-2 font-mono text-[10.5px] text-[#A3A098] hover:text-[#F5F5F0]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> View live site
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 font-mono text-[10.5px] text-[#F26378] hover:bg-[#C41E3A]/15 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="p-5 md:p-8 space-y-6 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
          <div className="font-mono-label text-[11px] text-[#A3A098]">
            CMS / <span className="text-[#D4AF37]">{tab}</span>
          </div>
          {toast && (
            <div className="border border-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1 font-mono text-[11px] text-[#D4AF37]">
              {toast}
            </div>
          )}
        </div>

        {/* No-R2 honest notice */}
        <div className="border border-[#D4AF37]/40 bg-[#D4AF37]/5 px-4 py-3 flex items-start gap-3 text-xs text-[#CFCBC2]">
          <AlertTriangle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#D4AF37]">No R2 bucket configured:</strong> This CMS stores text,
            links, and repo asset paths in Cloudflare D1 only. Add new images/videos under{" "}
            <code className="text-[#F5F5F0]">public/assets/</code> and paste their{" "}
            <code className="text-[#F5F5F0]">/assets/...</code> path below.
          </div>
        </div>

        {tab === "overview" && overview && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Projects", val: overview.counts.projects },
                { label: "Media items", val: overview.counts.media },
                { label: "Inbox messages", val: overview.counts.messages },
                { label: "Total views", val: overview.counts.views },
              ].map((c) => (
                <div key={c.label} className="glass-panel p-5">
                  <div className="font-display text-4xl text-[#D4AF37]">{c.val}</div>
                  <div className="font-mono-label text-[9.5px] text-[#A3A098] mt-1">{c.label}</div>
                </div>
              ))}
            </div>

            <div className="glass-panel p-5 space-y-2 text-xs text-[#CFCBC2] font-mono">
              <div className="text-[#D4AF37]">STORAGE LIMITS &amp; BACKUP</div>
              <div>D1 Free: {overview.limits.d1Free}</div>
              <div>Static Assets Free: {overview.limits.assetsFree}</div>
              <div className="pt-2 text-[#A3A098]">
                Backup: <code className="text-[#F5F5F0]">npm run db:export</code>
              </div>
            </div>

            <div className="glass-panel divide-y divide-white/10">
              <div className="px-4 py-2.5 font-mono-label text-[10px] text-[#D4AF37]">Recent Audit Log</div>
              {overview.audit.map((a) => (
                <div key={a.id} className="px-4 py-2.5 flex flex-wrap justify-between gap-2 text-xs">
                  <span className="text-[#F5F5F0]">
                    <span className="text-[#C41E3A] font-mono mr-2">[{a.action}]</span>
                    {a.summary}
                  </span>
                  <span className="font-mono text-[10px] text-[#A3A098]">{a.created_at}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "projects" && (
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-6 items-start">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="font-display text-3xl text-[#F5F5F0]">Projects</h2>
                <Button
                  variant="gold"
                  size="sm"
                  onClick={() => {
                    setEditingSlug("__new__");
                    setPForm(EMPTY_PROJECT);
                  }}
                >
                  <Plus className="w-3.5 h-3.5" /> New project
                </Button>
              </div>
              <div className="glass-panel divide-y divide-white/10">
                {projects.map((p) => (
                  <div
                    key={p.slug}
                    className="p-4 flex items-center justify-between gap-3 hover:bg-white/5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-[10px] text-[#A3A098]">{p.number}</span>
                        <span className="font-display text-2xl text-[#F5F5F0] leading-none">{p.title}</span>
                        <Badge tone={p.isLive ? "live" : p.status === "In Progress" ? "wip" : "neutral"}>
                          {p.status}
                        </Badge>
                        {!p.isPublished && <Badge tone="muted">Hidden</Badge>}
                      </div>
                      <div className="font-mono text-[10px] text-[#A3A098] mt-1 truncate">
                        {p.credit} · {p.liveUrl ?? "no live URL"}
                      </div>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => startEdit(p)}>
                      Edit
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {editingSlug && (
              <form onSubmit={saveProject} className="glass-deep p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <h3 className="font-display text-2xl text-[#D4AF37]">
                    {editingSlug === "__new__" ? "New Project" : `Edit: ${pForm.title}`}
                  </h3>
                  <Button type="button" variant="ghost" size="sm" onClick={() => setEditingSlug(null)}>
                    Cancel
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    value={pForm.slug}
                    disabled={editingSlug !== "__new__"}
                    onChange={(e) => setPForm({ ...pForm, slug: e.target.value })}
                    placeholder="slug (e.g. my-app)"
                    required
                  />
                  <Input
                    value={pForm.number}
                    onChange={(e) => setPForm({ ...pForm, number: e.target.value })}
                    placeholder="01"
                  />
                </div>
                <Input
                  value={pForm.title}
                  onChange={(e) => setPForm({ ...pForm, title: e.target.value })}
                  placeholder="Title"
                  required
                />
                <Input
                  value={pForm.subtitle}
                  onChange={(e) => setPForm({ ...pForm, subtitle: e.target.value })}
                  placeholder="Subtitle"
                />
                <Input
                  value={pForm.credit}
                  onChange={(e) => setPForm({ ...pForm, credit: e.target.value })}
                  placeholder="Credit (e.g. Made with Falacy Labs)"
                />
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    value={pForm.category}
                    onChange={(e) => setPForm({ ...pForm, category: e.target.value })}
                    placeholder="Category"
                  />
                  <Select
                    value={pForm.status}
                    onChange={(e) => setPForm({ ...pForm, status: e.target.value })}
                  >
                    <option>LIVE</option>
                    <option>In Progress</option>
                    <option>Local-first</option>
                    <option>Workflow</option>
                    <option>Reels</option>
                  </Select>
                </div>
                <div className="flex flex-wrap gap-4 text-xs font-mono py-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pForm.isLive}
                      onChange={(e) => setPForm({ ...pForm, isLive: e.target.checked })}
                    />
                    Verified Live
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pForm.isPublished}
                      onChange={(e) => setPForm({ ...pForm, isPublished: e.target.checked })}
                    />
                    Published
                  </label>
                </div>
                <Textarea
                  rows={2}
                  value={pForm.summary}
                  onChange={(e) => setPForm({ ...pForm, summary: e.target.value })}
                  placeholder="Short summary"
                />
                <Textarea
                  rows={3}
                  value={pForm.overview}
                  onChange={(e) => setPForm({ ...pForm, overview: e.target.value })}
                  placeholder="Overview"
                />
                <Textarea
                  rows={2}
                  value={pForm.challenge}
                  onChange={(e) => setPForm({ ...pForm, challenge: e.target.value })}
                  placeholder="Challenge"
                />
                <Input
                  value={pForm.stackText}
                  onChange={(e) => setPForm({ ...pForm, stackText: e.target.value })}
                  placeholder="Stack (comma-separated)"
                />
                <Input
                  value={pForm.imagePath}
                  onChange={(e) => setPForm({ ...pForm, imagePath: e.target.value })}
                  placeholder="/assets/sites/example.png"
                />
                <Input
                  value={pForm.liveUrl}
                  onChange={(e) => setPForm({ ...pForm, liveUrl: e.target.value })}
                  placeholder="https://... (verified 200 only)"
                />
                <Input
                  value={pForm.repoUrl}
                  onChange={(e) => setPForm({ ...pForm, repoUrl: e.target.value })}
                  placeholder="https://github.com/..."
                />
                <div className="flex items-center justify-between pt-2">
                  {editingSlug !== "__new__" ? (
                    <Button type="button" variant="crimson" size="sm" onClick={() => deleteProject(editingSlug)}>
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </Button>
                  ) : (
                    <span />
                  )}
                  <Button type="submit" variant="gold" size="sm">
                    <Save className="w-3.5 h-3.5" /> Save
                  </Button>
                </div>
              </form>
            )}
          </div>
        )}

        {tab === "media" && (
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6 items-start">
            <div className="glass-panel divide-y divide-white/10">
              {media.map((m) => (
                <div key={m.id} className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={m.imagePath}
                      alt={m.title}
                      className="w-14 h-14 object-contain bg-black border border-white/15 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-display text-xl text-[#F5F5F0] leading-none">{m.title}</div>
                      <div className="font-mono text-[9.5px] text-[#A3A098] truncate">
                        [{m.section}] {m.imagePath}
                      </div>
                    </div>
                  </div>
                  <Button variant="crimson" size="sm" onClick={() => deleteMedia(m.id)}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              ))}
            </div>

            <form onSubmit={addMedia} className="glass-deep p-5 space-y-3">
              <h3 className="font-display text-2xl text-[#D4AF37]">Add Repo Media Item</h3>
              <Select value={mForm.section} onChange={(e) => setMForm({ ...mForm, section: e.target.value })}>
                <option value="wall">wall (Wall of Art)</option>
                <option value="sound">sound (Sound &amp; Hobbies)</option>
                <option value="kaizo">kaizo (Showreel)</option>
                <option value="hardware">hardware (ESP32)</option>
              </Select>
              <Input
                value={mForm.title}
                onChange={(e) => setMForm({ ...mForm, title: e.target.value })}
                placeholder="Title"
                required
              />
              <Input
                value={mForm.subtitle}
                onChange={(e) => setMForm({ ...mForm, subtitle: e.target.value })}
                placeholder="Subtitle"
              />
              <Input
                value={mForm.imagePath}
                onChange={(e) => setMForm({ ...mForm, imagePath: e.target.value })}
                placeholder="/assets/..."
                required
              />
              <Input
                value={mForm.videoPath}
                onChange={(e) => setMForm({ ...mForm, videoPath: e.target.value })}
                placeholder="/assets/...mp4 (optional)"
              />
              <Input
                value={mForm.credit}
                onChange={(e) => setMForm({ ...mForm, credit: e.target.value })}
                placeholder="Credit"
              />
              <Button type="submit" variant="gold" size="sm" className="w-full">
                <Plus className="w-3.5 h-3.5" /> Add item
              </Button>
            </form>
          </div>
        )}

        {tab === "copy" && (
          <form onSubmit={saveCopy} className="glass-deep p-6 space-y-4 max-w-3xl">
            <h2 className="font-display text-3xl text-[#F5F5F0]">Editable Site Copy</h2>
            {copyRows.map((row, idx) => (
              <label key={row.key} className="block space-y-1">
                <span className="font-mono-label text-[9.5px] text-[#D4AF37]">{row.key}</span>
                <Textarea
                  rows={row.value.length > 90 ? 3 : 1}
                  value={row.value}
                  onChange={(e) => {
                    const next = [...copyRows];
                    next[idx] = { ...row, value: e.target.value };
                    setCopyRows(next);
                  }}
                />
              </label>
            ))}
            <Button type="submit" variant="gold">
              <Save className="w-3.5 h-3.5" /> Save site copy
            </Button>
          </form>
        )}

        {tab === "messages" && (
          <div className="glass-panel divide-y divide-white/10">
            {messages.length === 0 ? (
              <div className="p-8 text-center font-mono text-xs text-[#A3A098]">No messages yet.</div>
            ) : (
              messages.map((m) => (
                <div key={m.id} className="p-5 flex flex-col sm:flex-row justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#F5F5F0]">{m.name}</span>
                      <a href={`mailto:${m.email}`} className="font-mono text-xs text-[#D4AF37]">
                        {m.email}
                      </a>
                      <Badge tone="neutral">{m.topic}</Badge>
                    </div>
                    <p className="text-sm text-[#CFCBC2] whitespace-pre-wrap">{m.message}</p>
                    <div className="font-mono text-[10px] text-[#A3A098]">{m.created_at}</div>
                  </div>
                  <Button
                    variant="crimson"
                    size="sm"
                    onClick={() => deleteMessage(m.id)}
                    className="self-start shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </Button>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
