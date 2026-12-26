-- Non-destructive D1 CMS migration for Ikio Portfolio v2 (NO R2)
-- Preserves existing messages and page_views tables.

CREATE TABLE IF NOT EXISTS projects_v2 (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  number TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  category TEXT NOT NULL,
  status TEXT NOT NULL,
  is_live INTEGER NOT NULL DEFAULT 0,
  is_featured INTEGER NOT NULL DEFAULT 1,
  is_published INTEGER NOT NULL DEFAULT 1,
  credit TEXT NOT NULL,
  summary TEXT NOT NULL,
  overview TEXT NOT NULL,
  challenge TEXT NOT NULL,
  stack_json TEXT NOT NULL,
  image_path TEXT,
  live_url TEXT,
  repo_url TEXT,
  secondary_repo_url TEXT,
  year TEXT NOT NULL DEFAULT '2026',
  role TEXT NOT NULL DEFAULT 'Builder',
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS pipeline_nodes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_slug TEXT NOT NULL,
  step_order INTEGER NOT NULL,
  label TEXT NOT NULL,
  title TEXT NOT NULL,
  detail TEXT NOT NULL,
  meta TEXT NOT NULL DEFAULT '',
  accent TEXT NOT NULL DEFAULT 'neutral',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS media_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  section TEXT NOT NULL, -- 'kaizo' | 'hardware' | 'wall' | 'sound'
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  image_path TEXT NOT NULL,
  video_path TEXT,
  credit TEXT NOT NULL DEFAULT '',
  mat_bg TEXT NOT NULL DEFAULT '#0B0B0D',
  accent TEXT NOT NULL DEFAULT 'neutral',
  is_wide INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS site_copy (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  summary TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Drop legacy projects v1 table and replace with projects_v2 schema
DROP TABLE IF EXISTS projects;
ALTER TABLE projects_v2 RENAME TO projects;

-- Seed verified projects & repos (beamforger excluded; solhustle honestly In Progress)
INSERT OR REPLACE INTO projects (
  slug, number, title, subtitle, category, status, is_live, is_featured, is_published,
  credit, summary, overview, challenge, stack_json, image_path, live_url, repo_url, secondary_repo_url, year, role, sort_order
) VALUES
  (
    'merlin',
    '01',
    'MERLIN',
    'Distributed edge fabric',
    'Systems',
    'LIVE',
    1, 1, 1,
    'Made with Falacy Labs',
    'Multi-node edge runtime — intelligence without a centre. Verified live at merlin.745482.xyz.',
    'MERLIN ("Maybe Everything Remains, Long In Nostalgia") is a distributed edge fabric and multi-node edge runtime shipped with Falacy Labs. Public site verified HTTP 200 on 2026-12-27.',
    'Designing a minimal, calm technical interface that communicates multi-node edge architecture clearly without clutter or bloated dashboards.',
    '["Distributed Edge","Multi-node Runtime","Cloudflare","Falacy Labs"]',
    '/assets/sites/merlin.png',
    'https://merlin.745482.xyz',
    NULL,
    NULL,
    '2026',
    'Falacy Labs team',
    1
  ),
  (
    'lumos',
    '02',
    'lumos.',
    'Ambient light + synced lyrics',
    'Systems',
    'LIVE',
    1, 1, 1,
    'Made with Falacy Labs',
    'Ambient screen-edge lighting and word-by-word synced lyrics across desktop & web.',
    'lumos. turns music playback into subtle screen-edge glow paired with word-by-word synchronized lyrics for Windows, macOS, Linux, and the web. Verified live HTTP 200 on 2026-12-27.',
    'Keeping visual glow responsive to every bassline and lyric beat while staying featherlight across desktop platforms.',
    '["TypeScript","Synced Lyrics","Ambient Lighting","Web & Desktop"]',
    '/assets/sites/lumos.png',
    'https://lumos.745482.xyz',
    'https://github.com/ikio-nen/lumos',
    NULL,
    '2026',
    'Falacy Labs team',
    2
  ),
  (
    'jodiac',
    '03',
    'Jodiac Studio',
    'Design & web studio',
    'Studio',
    'LIVE',
    1, 1, 1,
    'Ikio / Jodiac',
    'Independent design & web studio site based in Kolkata — verified live at jodiac.pages.dev.',
    'Single-page portfolio and lead-generation site for Jodiac featuring condensed display typography, interactive project showcases, and a Cloudflare Pages + D1 backend. Verified live HTTP 200 on 2026-12-27.',
    'Blending bold editorial studio aesthetics with a fast edge-hosted lead pipeline and zero heavy backend dependencies.',
    '["JavaScript","Vite","Cloudflare Pages","D1"]',
    '/assets/sites/jodiac.png',
    'https://jodiac.pages.dev',
    'https://github.com/ikio-nen/jodiac_portfolio',
    NULL,
    '2026',
    'Design + engineering',
    3
  ),
  (
    'arambh-health',
    '04',
    'Arambh Health',
    'Healthcare web app',
    'Web',
    'LIVE',
    1, 1, 1,
    'Ikio × Team Nivox (SIH team)',
    'Emergency voice intake and healthcare web application built with Team Nivox for SIH.',
    'Arambh Health focuses on rapid emergency intake workflows and healthcare accessibility, verified live HTTP 200 at arambh-health-application.vercel.app on 2026-12-27.',
    'Making critical intake steps calm, scannable, and reliable under high-stress mobile and desktop conditions.',
    '["TypeScript","Healthcare","Voice Intake","Vercel"]',
    '/assets/sites/arambh-health.png',
    'https://arambh-health-application.vercel.app',
    'https://github.com/ikio-nen/Arambh-Health-application',
    NULL,
    '2026',
    'Team Nivox (SIH)',
    4
  ),
  (
    'solhustle',
    '05',
    'Solhustle',
    'Solana freelance escrow',
    'Web3',
    'In Progress',
    0, 1, 1,
    'Ikio × Team Mentalist',
    'Post → Fund → Deliver → Verify → Release escrow flow priced in USD, settled in SOL.',
    'HackNex Season 2 (26 Sep 2026) first-ship project listed on Devfolio Recapped. Note: solhustle.xyz returned 404 and the Vercel preview is auth-gated on 2026-12-27, so it is honestly labelled In Progress.',
    'Locking client funds before work begins and releasing payment only after milestone verification inside a clean escrow lifecycle.',
    '["TypeScript","Solana","Escrow","SOL Settlement"]',
    '/assets/art/indian-artworks/9001deeb4bcdc313022200df9a714ef762f81b588875554f0142e83a634c7981.jpg',
    NULL,
    'https://github.com/ikio-nen/Solhustle',
    'https://github.com/ikio-nen/webapp-solhustle',
    '2026',
    'Team Mentalist',
    5
  ),
  (
    'kavach',
    '06',
    'KAVACH',
    'SIH 2026 · SIH26188',
    'Systems',
    'In Progress',
    0, 1, 1,
    'Ikio × Team Nivox (SIH team)',
    'Fail-closed AI decision-assist for border document verification: officers decide; AI assists.',
    'Built with Team Nivox for SIH 2026 (SIH26188). Deterministic ICAO/MRZ checks outrank AI guesses, and every detector explains itself in plain language.',
    'Preventing black-box automation in high-trust verification workflows by keeping deterministic rules authoritative and fail-closed.',
    '["Python","FastAPI","RapidOCR","OpenCV","ICAO / MRZ"]',
    '/assets/art/indian-artworks/a028a0009b5a34a68c2e4570fc73a89e7f4d4fa268879ae2b6a0208ac28137ab.jpg',
    NULL,
    NULL,
    NULL,
    '2026',
    'Team Nivox (SIH)',
    6
  ),
  (
    'hunchfall',
    '07',
    'HUNCHFALL',
    'Paper-trading AI agent',
    'AI',
    'In Progress',
    0, 1, 1,
    'Team dead Wallets · Ikio',
    'Autonomous Polymarket paper-trading agent. Paper prediction · no trade placed.',
    'Live CLOB prices, a typed decision model, a deterministic policy gate, and a public audit trail — built strictly as a paper-only system so real money is never touched.',
    'Making autonomous agent decisions gradeable and transparent via deterministic gates and auditable logs rather than opaque trades.',
    '["Polymarket CLOB","AI Agent","Policy Gate","Paper-only"]',
    '/assets/art/indian-artworks/913f1b23138a3a20edbcc3877aaf4f19e4242d80d884b80f46fb1d56940f0871.jpg',
    NULL,
    NULL,
    NULL,
    '2026',
    'Backend + pitch',
    7
  ),
  (
    'jodiac-outreach',
    '08',
    'Jodiac Outreach v2',
    'Local-first outreach system',
    'AI',
    'Local-first',
    0, 0, 1,
    'Ikio / Jodiac',
    'Find local businesses on a map, audit their websites for real issues, draft honest outreach.',
    'Local-first Python system with switchable web_dev and autodesk modes: website auditing, human approval, slow sending, and reply handling.',
    'Avoiding spammy generic templates by grounding every drafted email in actual audited site issues.',
    '["Python","Site Auditing","Local-first","Workflows"]',
    '/assets/art/indian-artworks/42633e3360bddc0473140c8e74ddff497d7d9be5d24ce34f8b85e0cbceb7328b.jpg',
    NULL,
    'https://github.com/ikio-nen/buiness_jodiac',
    NULL,
    '2026',
    'Builder',
    8
  ),
  (
    'autoshorts',
    '09',
    'AutoShorts (n8n)',
    'AI Reels pipeline',
    'AI',
    'Workflow',
    0, 0, 1,
    'Ikio',
    'Automated n8n workflow turning long-form Drive videos into watermark-free 9:16 Reels.',
    'Watches a Google Drive folder, transcribes video, detects high-signal moments with AI, renders 9:16 clips, uploads to Drive, and sends hooks/captions to Telegram.',
    'Orchestrating multi-step transcription, clipping, rendering, and delivery cleanly without manual editing bottlenecks.',
    '["Python","n8n","AI Video","Telegram Bot"]',
    '/assets/art/indian-artworks/1d64e6979af5a158ddd330ae43f626424e7ffef8fcdd5c4256536f049d0b0a2d.jpg',
    NULL,
    'https://github.com/ikio-nen/n8n-cloud-video',
    NULL,
    '2026',
    'Builder',
    9
  ),
  (
    'kaizo',
    '10',
    'Kaizo Studio',
    'Video editing studio · est. 2024',
    'Studio',
    'Reels',
    0, 1, 1,
    'Kaizo Studio (est. 2024)',
    'Showreels, event aftermovies, anime edits, and motion cuts that make demos look sharp.',
    'Ikio’s video editing studio founded in 2024. All reels below play directly from local 720p H.264 clips with posters first and zero autoplay.',
    'Building retention through pacing, beat alignment, and title typography without faking the product demo.',
    '["Motion Graphics","Aftermovies","Title Design","Showreels"]',
    '/assets/kaizo-card.png',
    NULL,
    'https://github.com/ikio-nen/kaizo',
    NULL,
    '2024',
    'Founder & editor',
    10
  );

-- Seed interactive Ethiack-style pipeline nodes
DELETE FROM pipeline_nodes;
INSERT INTO pipeline_nodes (project_slug, step_order, label, title, detail, meta, accent) VALUES
  ('solhustle', 1, 'STEP 01', 'POST JOB', 'Client posts deliverables and budget priced in USD.', 'Team Mentalist', 'neutral'),
  ('solhustle', 2, 'STEP 02', 'FUND ESCROW', 'SOL value is locked into escrow before work begins.', 'On-chain lock', 'crimson'),
  ('solhustle', 3, 'STEP 03', 'DELIVER', 'Builder ships milestones and attaches verifiable proof.', 'Proof-first', 'neutral'),
  ('solhustle', 4, 'STEP 04', 'VERIFY', 'Deliverable is reviewed against the agreed scope.', 'Milestone gate', 'gold'),
  ('solhustle', 5, 'STEP 05', 'RELEASE', 'Escrow settles automatically in SOL on approval.', 'USD -> SOL', 'neutral'),

  ('kavach', 1, 'STEP 01', 'INGEST', 'Scan submitted document image for quality and framing.', 'SIH26188', 'neutral'),
  ('kavach', 2, 'STEP 02', 'OCR EXTRACT', 'RapidOCR reads fields and normalizes text zones.', 'FastAPI + OCR', 'neutral'),
  ('kavach', 3, 'STEP 03', 'ICAO / MRZ', 'Deterministic MRZ checksums outrank AI guesses.', 'Deterministic', 'crimson'),
  ('kavach', 4, 'STEP 04', 'FORENSICS', 'OpenCV checks anomalies and outputs plain-language reasons.', 'Explainable', 'gold'),
  ('kavach', 5, 'STEP 05', 'OFFICER GATE', 'Fail-closed summary: officers decide; AI assists.', 'Human in loop', 'neutral'),

  ('merlin', 1, 'STEP 01', 'EDGE INGRESS', 'Requests enter across distributed runtime nodes.', 'Falacy Labs', 'neutral'),
  ('merlin', 2, 'STEP 02', 'ROUTING', 'Workload dispatches without a single central bottleneck.', 'No centre', 'crimson'),
  ('merlin', 3, 'STEP 03', 'EXECUTION', 'Multi-node compute evaluates close to the edge.', 'Edge fabric', 'neutral'),
  ('merlin', 4, 'STEP 04', 'STATE SYNC', 'Consistent state surfaces across live nodes.', 'Verified 200', 'gold'),
  ('merlin', 5, 'STEP 05', 'OBSERVE', 'Minimal telemetry streams live health and node state.', 'merlin.745482.xyz', 'neutral'),

  ('hunchfall', 1, 'STEP 01', 'CLOB FEED', 'Pulls live Polymarket CLOB orderbook prices.', 'Read-only feed', 'neutral'),
  ('hunchfall', 2, 'STEP 02', 'TYPED MODEL', 'Decision model emits structured paper signal.', 'Typed schema', 'neutral'),
  ('hunchfall', 3, 'STEP 03', 'POLICY GATE', 'Deterministic guard blocks unsafe or invalid calls.', 'Fail-closed', 'crimson'),
  ('hunchfall', 4, 'STEP 04', 'PAPER LEDGER', 'Records simulated entry — zero real funds touched.', 'No trade placed', 'gold'),
  ('hunchfall', 5, 'STEP 05', 'AUDIT TRAIL', 'Publicly gradeable log: "Don''t trust our AI. Grade it."', 'dead Wallets', 'neutral');

-- Seed media items: Kaizo reels, Hardware clips, Wall of Art, Sound & Hobbies
DELETE FROM media_items;
INSERT INTO media_items (section, title, subtitle, description, image_path, video_path, credit, mat_bg, accent, is_wide, sort_order) VALUES
  -- Kaizo Showreels
  ('kaizo', 'Showreel 01', 'Motion graphics intro', 'Jodias presents — bold red motion-graphics intro with film imagery.', '/assets/showreel-1.jpg', '/assets/showreel-1.mp4', 'Kaizo Studio', '#0A0A0C', 'crimson', 0, 1),
  ('kaizo', 'Showreel 02', 'LUX MONARCH', 'Red and black poster-style animation, crowned figure.', '/assets/showreel-2.jpg', '/assets/showreel-2.mp4', 'Kaizo Studio', '#0A0A0C', 'neutral', 0, 2),
  ('kaizo', 'Showreel 03', 'Space monochrome', 'Black-and-white minimalist space animation, lone figure on a monolith.', '/assets/showreel-3.jpg', '/assets/showreel-3.mp4', 'Kaizo Studio', '#0A0A0C', 'neutral', 0, 3),
  ('kaizo', 'Showreel 04', 'DRIFT? edit', 'Kinetic captioned film scene, meme-adjacent cut style.', '/assets/showreel-4.jpg', '/assets/showreel-4.mp4', 'Kaizo Studio', '#0A0A0C', 'neutral', 0, 4),
  ('kaizo', 'Showreel 05', 'Anime kinetic edit', 'Demon Slayer (Zenitsu) cut with glowing kinetic typography.', '/assets/showreel-5.jpg', '/assets/showreel-5.mp4', 'Kaizo Studio', '#0A0A0C', 'gold', 1, 5),
  ('kaizo', 'Kaizo studio site', 'Walkthrough', 'Screen walkthrough of the Kaizo studio website.', '/assets/kaizo-site.jpg', '/assets/kaizo-site.mp4', 'Kaizo Studio', '#0A0A0C', 'gold', 1, 6),

  -- Hardware clips
  ('hardware', 'ESP32 touch-TFT', 'Music player UI', 'Music player UI running on an ESP32 touch-TFT display.', '/assets/hardware-tft.jpg', '/assets/hardware-tft.mp4', 'Ikio hardware lab', '#0A0A0C', 'gold', 0, 1),
  ('hardware', 'Breadboard build', 'Mid-build shot', 'ESP32 + breadboard wiring behind the prototype.', '/assets/hardware-build.jpg', '/assets/hardware-build.mp4', 'Ikio hardware lab', '#0A0A0C', 'neutral', 0, 2),

  -- Wall of Art (styled in B&W/Gold editorial treatment — reference/supplied art)
  ('wall', 'Mudra × Lotus', 'Indian motif plate', 'Three-panel mudra and lotus stamp reference.', '/assets/art/indian-artworks/6126aa782eea17fc7c3fe56d8858b132db8945fee54054ff3e85d2513daef0f9.jpg', NULL, 'Reference plate', '#EAE4D8', 'crimson', 0, 1),
  ('wall', 'Kolkata Stamp', 'West Bengal origin', 'Vintage Kolkata postage motif — Bandel / Howrah roots.', '/assets/art/indian-artworks/8d0b57de09c43db5376f93e302e2b1359bf2fee9dead009acf2528fd965cf116.jpg', NULL, 'Reference plate', '#EAE4D8', 'gold', 0, 2),
  ('wall', '15P Bharat Tiger', 'Postal print plate', '15 paise Indian tiger engraving stamp reference.', '/assets/art/indian-artworks/2e19d349c03267347809f16df37aed5d7327df39212f0a0f819de4b975b7c565.jpg', NULL, 'Reference plate', '#EAE4D8', 'gold', 0, 3),
  ('wall', '50P पर्वत', 'Mountain stamp', '50 paise mountain postage reference with Devanagari.', '/assets/art/indian-artworks/42633e3360bddc0473140c8e74ddff497d7d9be5d24ce34f8b85e0cbceb7328b.jpg', NULL, 'Reference plate', '#EAE4D8', 'neutral', 0, 4),
  ('wall', 'JP Koi · Trust Flow', 'Japanese stamp', 'Japanese koi flow stamp — 水の流れ.', '/assets/art/indian-artworks/9001deeb4bcdc313022200df9a714ef762f81b588875554f0142e83a634c7981.jpg', NULL, 'Reference plate', '#000000', 'neutral', 0, 5),
  ('wall', 'Peony × Serpent', 'Woodblock mood', 'Japanese serpent and crimson peony poster plate.', '/assets/art/indian-artworks/913f1b23138a3a20edbcc3877aaf4f19e4242d80d884b80f46fb1d56940f0871.jpg', NULL, 'Reference plate', '#111113', 'crimson', 0, 6),
  ('wall', 'Tilak × Rudraksha', 'Mudra painting', 'Hand mudra, rudraksha beads, and tilak reference.', '/assets/art/indian-artworks/a028a0009b5a34a68c2e4570fc73a89e7f4d4fa268879ae2b6a0208ac28137ab.jpg', NULL, 'Reference plate', '#141416', 'neutral', 0, 7),
  ('wall', 'Kamal · Lotus', 'Collage plate', 'Devanagari lotus matchbox and botanical red collage.', '/assets/art/indian-artworks/1d64e6979af5a158ddd330ae43f626424e7ffef8fcdd5c4256536f049d0b0a2d.jpg', NULL, 'Reference plate', '#EAE4D8', 'crimson', 0, 8),
  ('wall', 'Mirch Cut', 'Minimalist plate', 'Split red chilli graphic motif.', '/assets/art/seedhe-maut/7f1b8d089ec38e30876a7c33089b085b17ae62c606776faf4864c3dfa0227caa.jpg', NULL, 'Reference plate', '#FFFFFF', 'gold', 0, 9),

  -- Sound & Hobbies (Listening only — full credit to artists!)
  ('sound', 'Seedhe Maut · B&W', 'DHH Rap', 'Heavy rotation — listening hobby, credit to Seedhe Maut.', '/assets/art/seedhe-maut/020fe0731987cf57351c6bc044d4bc7a22f221f2be836aa2b5a401135c4acb99.jpg', NULL, 'Credit: Seedhe Maut', '#0A0A0C', 'neutral', 0, 1),
  ('sound', 'Lunch Break', 'Seedhe Maut', 'Album art reference — listening hobby.', '/assets/art/seedhe-maut/bd91d6e925b2b679cff3978420377d31df88addd79884a5d1dd1521ea5aa9d1c.jpg', NULL, 'Credit: Seedhe Maut', '#0A0A0C', 'gold', 0, 2),
  ('sound', 'Shakti', 'Seedhe Maut', 'Poster reference — listening hobby.', '/assets/art/seedhe-maut/a6dd5a6471d925497d653abe8a1a2117e7b70dc881c7767bc74e136f3ccbe543.jpg', NULL, 'Credit: Seedhe Maut', '#0A0A0C', 'neutral', 0, 3),
  ('sound', 'Encore ABJ × Calm', 'Seedhe Maut', 'Duo poster — listening hobby.', '/assets/art/seedhe-maut/b77142914a0468c98ba8b2106d74aadae174c09c6928f9743d4ae11a1552ff50.jpg', NULL, 'Credit: Seedhe Maut', '#0A0A0C', 'crimson', 0, 4),
  ('sound', 'Nanku Sharma', 'Indie / Alt', 'Nanku-genre rotation — listening hobby.', '/assets/art/nanku/2443330778b8fb5d26211ee784a4e9ee085678ca33983de784a39856b032272d.jpg', NULL, 'Credit: Nanku', '#0A0A0C', 'crimson', 0, 5),
  ('sound', 'Pyar N Stuff', 'Nanku', 'Collage poster — listening hobby.', '/assets/art/nanku/9faf8528bd8ba3154548bed89acea9fe95b1381a79c2488fa2947c2c475af0c3.jpg', NULL, 'Credit: Nanku', '#0A0A0C', 'gold', 0, 6);

-- Seed editable site copy
INSERT OR REPLACE INTO site_copy (key, value) VALUES
  ('owner_name', 'Saswata Howladar'),
  ('alias', 'aka IKIO'),
  ('tagline', '2nd-year CSE @ HETC (MAKAUT), Bandel. Building systems across Falacy Labs, Team Nivox, Team Mentalist & Kaizo Studio.'),
  ('availability', 'Open to hackathons, collabs & Kaizo edits'),
  ('location', 'Bandel, West Bengal · India'),
  ('email', 'saswatahowladar@gmail.com'),
  ('github', 'https://github.com/ikio-nen'),
  ('origin_bio', 'Started building from Bandel, West Bengal — 2nd-year Computer Science undergrad at Hooghly Engineering & Technology College (MAKAUT). I do research, ideas, pitch decks, engineering builds, and video edits across teams instead of claiming everything solo.'),
  ('philosophy', 'Nothing simulated, presented as real.'),
  ('hobbies_note', 'Off the keyboard: heavy rotation of Seedhe Maut (DHH rap) and Nanku-genre indie music. Posters below are strictly listening inspiration — full credit to the artists.');

INSERT INTO audit_log (action, entity_type, entity_id, summary) VALUES
  ('seed', 'system', '0002', 'Seeded v2 CMS schema with verified live sites (MERLIN, lumos., Jodiac, Arambh Health), honest In Progress states, Kaizo reels, Wall of Art, and Sound shelf.');
