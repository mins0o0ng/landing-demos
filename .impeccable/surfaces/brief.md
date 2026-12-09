# Surface brief (shape) — 2026-12-09

Assumptions inferred from conversation (user rule: no interview until variant selection).

## Hub `/`
- **Visitor:** 소상공인 from a 크몽 link, phone, ~60s. Mode: Persuade.
- **Must understand:** this seller builds working lead pages for businesses like mine, fast and cheap to keep.
- **Sequence:** promise (문의가 시트로 쌓이는 랜딩) → 3 demos as large tappable cards (industry, what the page drives) → how the form→sheet works (mini mock) → packages (STANDARD/DELUXE/PREMIUM, prices) → "크몽에서 주문하기" CTA (href placeholder `#`, real URL later).
- **Focal moment:** sheet-row mock.
- **Anti-goals:** fake reviews/client logos, agency hype copy.

## Demos `/cafe/` `/academy/` `/studio/`
- **Visitor:** the business's end customer. Mode: Persuade. Primary action = submit the inquiry form.
- **Sequence (each):** hero with one CTA to form → 2–3 sections of business proof (menu/curriculum+timetable/packages) → form → visit info → footer disclaimer.
- **States:** form idle / submitting (button disabled) / demo-mode success / error (from form.js). Consent required.
- **Keep:** business names, copy facts, prices, form field names (`name`, `phone`, `message`), `../form.js`.
- **Each demo** must also carry a small "← 포트폴리오로" link back to hub.

## Constraints
Static HTML/CSS, no build. GitHub Pages. Mobile first (360px). Korean `keep-all`.
