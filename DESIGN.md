# Design System — landing-demos

## Product Context
- **What this is:** 크몽 랜딩페이지 외주 포트폴리오. 허브 1장 + 가상 업체 데모 3장.
- **Who it's for:** 크몽에서 외주를 찾는 소상공인(폰으로 봄). 데모는 각 업체의 손님 입장에서도 실제로 작동해야 함.
- **Project type:** marketing site ×4 (Persuade mode).
- **Rule:** 네 표면은 **서로 다른 시각 세계**를 가진다. 공통은 접근성 바닥, 폼 구조, 푸터의 "가상 업체" 고지뿐.

## Shared floor (all surfaces)
- Korean fonts follow design-pipeline "한글 글꼴 규칙". Korean body: Pretendard (CDN `orioncactus/pretendard@v1.3.9`), 16–18px, line-height 1.65–1.75, no letter-spacing on Hangul body.
- `word-break: keep-all` on Korean headings and body.
- Contrast WCAG AA, visible `:focus-visible`, touch targets ≥ 44px, `prefers-reduced-motion` respected.
- Form: visible labels, required consent checkbox, `[data-msg]` live region, shared `../form.js`.
- No eyebrow/kicker labels above headings. No emoji icons. No fabricated reviews/logos.
- Spacing base 8px. Max content 1120px.

## Surface worlds

### Hub — "견적서" (seller portfolio)
- **Direction:** printed spec sheet / quote document. Ruled lines, numbered rows, tabular prices. Says "this person is precise and delivers".
- **Type:** Wanted Sans Variable 800 for h1–h3; Pretendard body. IBM Plex Mono only on digit/Latin-only spans (sheet times, phone masks, prices, package names). Never on Korean text.
- **Color:** paper `#f7f8fa`, ink `#0f1115`, rule `#d5d9e0`, muted `#4a5160`, accent sheet-green `#137333` (= 구글시트 연동 capability; used only on the form/sheet motif and primary CTA).
- **Signature:** a live mock of "문의 → 시트 행 추가" (form row appearing in a sheet grid).

### Café — 온새미 로스터리 "봉투 진열대"
- **Direction:** bright product shelf after Verve (measurements and deviations in `REFERENCE.md`). Large coffee bags lead; subscription section shows two full-width photos.
- **Type:** 나눔스퀘어 네오 (`NanumSquareNeoExtraBold`, `font-weight:400` + `font-synthesis:none`) for headings; Pretendard body. On the bag artwork only: 마루 부리 Bold for names and logo, Pretendard 600 for small print.
- **Color:** ground `#ffffff`, band `#f1f3ee`, card `#eceeea`, ink `#17202a`, muted `#4f5963`, line `#d9ded8`, accent `#b93d27` (hover `#a0321f`), strip `#2c4a5e`. Bags `#ecbb4c` / `#c9472f` / `#2c4a5e`.
- **Layout:** max content 1232px (exception to the shared 1120px).
- **Signature:** three full-color bags with bean name and roast date (3D renders made for this page).

### Academy — 로직수학 "채점된 노트"
- **Direction:** graph-paper notebook + red-pen grading. Bright, orderly, parents trust it.
- **Type:** SUIT 800 for h1–h3 and logo; Pretendard body; IBM Plex Mono only on time/price digits.
- **Color:** paper `#ffffff` with 24px grid lines `#e6ecf5`, ink navy `#14213d`, muted `#4b5568`, red-pen `#d62828` (accents, circles, underlines; CTA bg with white text), soft `#f3f6fb`.
- **Signature:** hand-drawn SVG red circle/underline on key phrase; timetable as a clean table.

### Studio — 빛담 스튜디오 "창가의 빛"
- **Direction:** gallery, quiet. Big serif Korean type, generous white, one warm light gradient.
- **Type:** Noto Serif KR 500 headings (600 logo); Pretendard body.
- **Color:** wall `#f2f1ee`, ink `#121212`, muted `#5f5c57`, rule `#cfcbc4`, light `#f6d9a8 → #f2f1ee` gradient used once (hero window light).
- **Signature:** a CSS "window light" falling across the hero and photo placeholders.

## Motion
- minimal-functional. Hover/focus 150–200ms ease-out. One entrance at most per page; none under reduced motion.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-12-09 | Four distinct worlds, shared a11y/form floor | PRODUCT principle 1: demos must not read as one recolored template |
| 2026-12-09 | Café goes dark, not cream | Previous cream build flagged as AI-default; roastery reads stronger dark |
| 2026-12-20 | Café goes light (body #fffcf7), espresso only in strip/footer/sticky | User disliked full dark ground; verified benchmarks (빈브라더스·프릳츠·테라로사·커피리브레) all light |
| 2026-12-22 | Café rebuilt from Verve reference: full-color bags, 나눔스퀘어 네오 headings, 마루 부리 on bags | User picked draft 2 of 3, then rejected the sans lettering on the bags |
| 2026-12-09 | Hub accent = sheet green | Ties visual identity to the differentiating capability (form → Google Sheets) |
| 2026-12-09 | Fonts replaced after user review | Latin mono on Korean text fell back; Hahmlet/Gowun Batang read odd. User picked from specimen: hub Wanted Sans, café 마루 부리, academy SUIT, studio Noto Serif KR |
| 2026-12-09 | Studio uses Unsplash photos (credited in footer) | Grey placeholders read as unfinished |
| 2026-12-09 | Defaults chosen without interview | User rule: only stop at variant selection (design-shotgun) |
