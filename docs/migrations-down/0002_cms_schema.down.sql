-- Rollback for 0002_cms_schema.sql
DROP TABLE IF EXISTS audit_log;
DROP TABLE IF EXISTS site_copy;
DROP TABLE IF EXISTS media_items;
DROP TABLE IF EXISTS pipeline_nodes;
-- Note: projects table retains data structure; restore from backup.sql if reverting to v1 schema.
