# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS + one shared `form.js`, no build step. Deployed to GitHub Pages (`mins0o0ng/landing-demos`). Chosen in conversation; keep it framework-free so each demo is a single file a buyer could receive.

## Users

1. **Primary: a Korean small-business owner browsing 크몽 for a landing-page freelancer.** Café owner, academy director, one-person studio. Not technical. Opens the portfolio link from a 크몽 product page, usually on a phone, and decides in under a minute whether this seller "gets" businesses like theirs.
2. **Secondary: the end visitor of each demo business** (café customer, academy parent, photo client). The demos must work as real conversion pages for them, because that is what the buyer is judging.

## Product Purpose

A portfolio that sells the seller's 크몽 landing-page service. Three fictional-business demos prove range (different industries, different looks) and one shared capability: an inquiry form that lands in Google Sheets with an email alert. Success = a buyer opens a demo, recognizes their own business type, and orders or messages on 크몽.

## Positioning

Not "pretty templates". Each demo is a working lead-capture page: inquiry form → Google Sheet + email alert, free hosting so the client pays ₩0/month upkeep, 3–6 day delivery. Neighboring 크몽 sellers show screenshots; this seller shows live, responsive, accessible pages.

## Operating Context

- Buyer arrives from a 크몽 product page (external links may be restricted there; screenshots of these demos may stand in).
- Mobile-first viewing; buyers forward links to partners via KakaoTalk.
- Packages on sale: STANDARD ₩150,000 / DELUXE ₩350,000 / PREMIUM ₩700,000 (see Obsidian note `크몽 상세페이지 문구`).

## Capabilities and Constraints

- Shared `form.js`: `ENDPOINT` empty = demo mode message; set = POST to Apps Script (`apps-script/Code.gs`) which appends a row and emails the owner. Must be preserved.
- Every form has a required personal-data consent checkbox.
- All businesses are fictional; every page says so in the footer. No real brand names, people, or addresses.
- Prices, hours, and menu items on demos are illustrative.

## Brand Commitments

Demo business names already in use: 온새미 로스터리 (café), 로직수학 (academy), 빛담 스튜디오 (studio). No seller brand/logo yet (inferred: none exists).

## Evidence on Hand

No real photos, testimonials, client logos, or reviews. Do not fabricate any of them, including "고객 후기" on demos beyond clearly illustrative placeholders. Imagery: user-generated images first; when none exists, use free-license stock (Unsplash free license, Pexels), credited in the footer. No Unsplash+ or photos showing brands/logos. Do not label photos as AI-generated (user request 2026-12-20).

## Product Principles

1. Each demo must look like a different, specific business, not one template recolored.
2. The inquiry form is the hero capability; it must be obvious, short, and trustworthy on every demo.
3. Mobile first: a buyer judges on a phone.
4. Honest: fictional and illustrative content is labeled; nothing pretends to be real.

## Accessibility & Inclusion

WCAG AA contrast, keyboard focus states, labelled form fields, `prefers-reduced-motion` respected. Korean text set for readability (no letter-spaced Hangul body copy).

<!-- Inferred from the conversation, not a separate interview (user's pipeline rule: only stop at variant selection). -->
