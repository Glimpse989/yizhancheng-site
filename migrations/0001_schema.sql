-- 慢慢画 · D1 表结构
-- 执行：wrangler d1 execute manman-db --remote --file migrations/0001_schema.sql

create table if not exists works (
  id text primary key,
  slug text unique not null,
  title text not null,
  category text not null default '色彩练习',
  medium text default '',
  size_text text default '',
  spent text default '',
  date text not null,
  one_line text default '',
  body text default '',
  cover_url text not null,
  status text not null default 'published',
  created_at text not null
);

create index if not exists idx_works_status_date on works (status, date desc);

create table if not exists comments (
  id text primary key,
  name text not null,
  content text not null,
  mood text,
  work_slug text,
  status text not null default 'visible',
  created_at text not null
);

create index if not exists idx_comments_work on comments (work_slug, created_at desc);
create index if not exists idx_comments_created on comments (created_at desc);
