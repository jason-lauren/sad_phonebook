-- 1. contacts 테이블 생성
create table contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  created_at timestamptz default now()
);

-- 2. Row Level Security 활성화
alter table contacts enable row level security;

-- 3. 전체 공개 정책 (로그인 불필요)
create policy "allow_select" on contacts for select using (true);
create policy "allow_insert" on contacts for insert with check (true);
create policy "allow_update" on contacts for update using (true) with check (true);
create policy "allow_delete" on contacts for delete using (true);
