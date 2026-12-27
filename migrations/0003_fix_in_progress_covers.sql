-- Replace unrelated /assets/art/* paths on In Progress projects with branded concept covers.
UPDATE projects SET image_path = '/assets/projects/solhustle.svg'       WHERE slug = 'solhustle';
UPDATE projects SET image_path = '/assets/projects/kavach.svg'          WHERE slug = 'kavach';
UPDATE projects SET image_path = '/assets/projects/hunchfall.svg'       WHERE slug = 'hunchfall';
UPDATE projects SET image_path = '/assets/projects/jodiac-outreach.svg' WHERE slug = 'jodiac-outreach';
UPDATE projects SET image_path = '/assets/projects/autoshorts.svg'      WHERE slug = 'autoshorts';
