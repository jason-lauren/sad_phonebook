# TASK: 웹 기반 전화번호 관리 시스템 구현

> 체크박스로 진행 상태를 관리합니다. 완료된 항목은 `[x]`로 표시.

---

## Phase 1. 프로젝트 초기 설정

- [x] **T-01** Next.js 프로젝트 생성
  - `npx create-next-app@latest sad-phonebook --typescript --tailwind --app`
  - 불필요한 보일러플레이트 제거

- [x] **T-02** Supabase 클라이언트 패키지 설치
  - `npm install @supabase/supabase-js`

- [x] **T-03** 환경 변수 파일 설정
  - `.env.local` 생성 (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
  - `.env.local`을 `.gitignore`에 추가

- [x] **T-04** Supabase 유틸리티 파일 생성
  - `lib/supabase.ts` — lazy 초기화 패턴으로 `getSupabase()` export

---

## Phase 2. Supabase 데이터베이스 설정

- [ ] **T-05** Supabase 프로젝트 생성
  - Supabase 콘솔에서 새 프로젝트 생성
  - Project URL 및 anon key 복사 → `.env.local`에 입력

- [ ] **T-06** `contacts` 테이블 생성
  - `supabase_setup.sql` 파일을 Supabase SQL Editor에서 실행
  ```sql
  create table contacts (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    phone text not null,
    created_at timestamptz default now()
  );
  ```

- [ ] **T-07** Row Level Security (RLS) 설정
  - `supabase_setup.sql`에 포함 — RLS 활성화 및 전체 공개 정책 적용

---

## Phase 3. API Routes 구현

- [x] **T-08** 목록 조회 API
  - `GET /api/contacts` — 전체 연락처 반환 (created_at 오름차순)

- [x] **T-09** 연락처 추가 API
  - `POST /api/contacts` — name, phone 받아서 insert

- [x] **T-10** 연락처 수정 API
  - `PUT /api/contacts/[id]` — name, phone 받아서 update

- [x] **T-11** 연락처 삭제 API
  - `DELETE /api/contacts/[id]` — id로 delete

---

## Phase 4. 프론트엔드 구현

- [x] **T-12** 메인 페이지 레이아웃 (`app/page.tsx`)
  - 페이지 타이틀, 추가 폼 + 목록 섹션 구성

- [x] **T-13** 연락처 목록 컴포넌트 (`components/ContactList.tsx`)
  - 이름, 전화번호, 수정·삭제 버튼 표시
  - 데이터 없을 때 빈 상태 메시지 표시

- [x] **T-14** 연락처 추가 폼 컴포넌트 (`components/ContactForm.tsx`)
  - 이름, 전화번호 입력 필드
  - 필수 값 클라이언트 검증
  - 등록 후 폼 초기화 및 목록 갱신

- [x] **T-15** 연락처 수정 인라인 폼 (`ContactList.tsx` 내장)
  - 수정 버튼 클릭 시 기존 값 미리 채워진 인라인 폼 표시
  - 저장 후 목록 갱신

- [x] **T-16** 연락처 삭제 처리
  - 삭제 버튼 클릭 시 `window.confirm` 확인 후 삭제
  - 삭제 후 목록 갱신

---

## Phase 5. 배포

- [ ] **T-17** GitHub 저장소 생성 및 코드 Push
  - `git init` → `git remote add origin` → `git push`

- [ ] **T-18** Vercel 프로젝트 연결
  - Vercel 콘솔에서 GitHub 저장소 import

- [ ] **T-19** Vercel 환경 변수 등록
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

- [ ] **T-20** 배포 확인
  - Vercel 배포 URL에서 CRUD 기능 동작 확인

---

## 완료 기준

| 항목 | 조건 |
|------|------|
| 조회 | 페이지 접속 시 연락처 목록이 표시됨 |
| 추가 | 이름+전화번호 입력 후 등록 시 목록에 즉시 반영 |
| 수정 | 수정 폼에서 저장 시 목록에 즉시 반영 |
| 삭제 | 확인 후 삭제 시 목록에서 즉시 제거 |
| 배포 | Vercel URL에서 모든 기능 정상 동작 |
