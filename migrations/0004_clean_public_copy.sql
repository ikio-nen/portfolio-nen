-- Clean developer-facing copy stored in D1 (public project copy and pipeline meta).
-- Applied to local and remote D1 on 2026-12-28.
-- Safe to re-run: each statement only changes the exact old phrasing and leaves
-- copy that was edited in /admin alone.

-- Project summaries shown on home cards
UPDATE projects
SET summary = REPLACE(summary, 'Verified live at merlin.745482.xyz.', 'Live at merlin.745482.xyz.')
WHERE slug = 'merlin' AND summary LIKE '%Verified live at merlin.745482.xyz.%';

UPDATE projects
SET summary = REPLACE(summary, ' — verified live at jodiac.pages.dev.', ' — live at jodiac.pages.dev.')
WHERE slug = 'jodiac' AND summary LIKE '%verified live at jodiac.pages.dev.%';

-- Project overviews shown on /projects/:slug
UPDATE projects
SET overview = REPLACE(overview, ' Public site verified HTTP 200 on 2026-12-27.', '')
WHERE slug = 'merlin' AND overview LIKE '%Public site verified HTTP 200 on 2026-12-27.%';

UPDATE projects
SET overview = REPLACE(overview, ' Verified live HTTP 200 on 2026-12-27.', '')
WHERE overview LIKE '%Verified live HTTP 200 on 2026-12-27.%';

UPDATE projects
SET overview = REPLACE(overview, ', verified live HTTP 200 at arambh-health-application.vercel.app on 2026-12-27.', '.')
-- instr() instead of LIKE: SQLite rejects this long LIKE pattern as too complex.
WHERE slug = 'arambh-health'
  AND instr(overview, 'verified live HTTP 200 at arambh-health-application.vercel.app on 2026-12-27.') > 0;

UPDATE projects
SET overview = REPLACE(overview, ' Note: solhustle.xyz returned 404 and the Vercel preview is auth-gated on 2026-12-27, so it is honestly labelled In Progress.', ' Still in progress — no public demo yet.')
WHERE slug = 'solhustle' AND overview LIKE '%auth-gated on 2026-12-27%';

UPDATE projects
SET overview = REPLACE(overview, ' All reels below play directly from local 720p H.264 clips with posters first and zero autoplay.', '')
WHERE slug = 'kaizo' AND overview LIKE '%local 720p H.264 clips%';

-- Pipeline step meta shown on /projects/merlin
UPDATE pipeline_nodes
SET meta = 'Health checks'
WHERE project_slug = 'merlin' AND meta = 'Verified 200';
