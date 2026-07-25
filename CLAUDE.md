# Project: Foundry AI marketing site

## What this is
Single-page marketing site for Foundry AI, a productized GTM systems agency.

## Stack
- Next.js (App Router), TypeScript, Tailwind, shadcn/ui
- Deployed on Vercel
- No database — static content only

## Brand
COLOR
- Background base: #0A0A0B (near-black, never pure #000)
- Surface / cards: #131316
- Border: rgba(255,255,255,0.08)
- Text primary: #F5F5F7
- Text secondary: rgba(245,245,247,0.60)
- Accent gradient: linear-gradient(100deg, #2563EB, #22D3EE, #8B5CF6)
- Accent solid: #22D3EE

TYPE
- Headings: Space Grotesk, bold (700), tight letter-spacing (-0.02em)
- Body: Inter, 400/500, normal tracking

FORM
- Radius: 10px buttons/inputs, 14px cards, 999px pills
- Borders over shadows — 1px low-opacity border, not drop shadows
- Spacing scale: 4/8/12/16/24/32/48/64 only
- Transitions: 150ms ease-out, nothing bouncy

GRADIENT DISCIPLINE
The gradient is a signal, not a theme. Use it ONLY on: the wordmark,
one primary CTA, and at most one accent element. Never behind body text.

## Conventions
- TypeScript, not JavaScript
- Server components by default
- All colors as Tailwind theme tokens — never hardcode a hex value in a component
- Components under 200 lines

## Don't
- Don't add testimonials, client logos, or fabricated metrics
- Don't add features not asked for
