# Suhas Paunikar — portfolio redesign

Research, references and structure for redoing [suhaspaunikar.framer.website](https://suhaspaunikar.framer.website). Nothing is built yet. This repo holds the thinking, so the build can be fast and deliberate.

**Visual research board:** https://claude.ai/artifact/Mezm3fqLAsq7QQVMtTYsPD (private to you; source in [`research/board/index.html`](research/board/index.html)). It includes playable demos of the three concept directions: scrub the timeline, fill the cart, tidy the desk.

## Status

- **Direction (2 Nov 2026): Director's Cut.**
- **Platform (2 Nov 2026): code, in this repo.** The site lives in [`site/`](site/): Next.js 16, TypeScript, Tailwind CSS v4 and the shadcn/ui structure. To run it: `cd site && npm install && npm run dev`.
- **Main site (30 Nov 2026), at `/`, in the SAHI brand.** Same layout as before, restyled to the SAHI brand guidelines: white pages, Capital Black text, Capital Purple (#66033C) for the main buttons, Lenskart on the timeline, the "Built with AI" cards and the contact panel, Spring Wood (#F9F6F1) behind About, and Capital Black behind the footer. Two typefaces, as the guidelines ask: Hedvig Letters Serif for headlines (standing in for SAHI Season Display Mix) and Google Sans for everything else (standing in for SAHI Sans), with labels in sentence case instead of mono capitals. The timeline steps up from one place to the next, after the steps in the SAHI mark. Since 1 Dec 2026 the copy follows the length and style of [skshi.xyz](https://skshi.xyz/): short lines, a "prev Lenskart, Ting." credit, and one line per case study. Trimmed further the same day to the fewest words that still say it. Code in [`site/components/portfolio/`](site/components/portfolio/), all its words in `copy.ts` there, colour tokens in `site/app/globals.css`, the timeline and visuals in [`site/lib/portfolio.ts`](site/lib/portfolio.ts). The same layout in its first, paper-toned style is V8 at `/v8`.
  - **Hero:** Suhas as a product designer with 4 years of experience, most recently at Lenskart, and an AI builder. On the right, a grey visual made in [fidle.app](https://fidle.app), live as a fidle embed, with three variations to switch between: Metal, Contour and Halftone (`/?visual=contour` opens one directly). The visuals stay grey for now, as placeholders. The places he has worked run along the bottom of the first screen.
  - **Sections:** work at Lenskart (two case studies, two more products) and concepts (fidle.app, Silicon Garden and four design concepts); a short About; Contact.
  - **Footer:** Silicon Garden, from pull request #8, loaded from `site/public/experiments/silicon-garden/footer.html`: the same scene without its own header, footer and tuning panel, and a plain scroll moves the page instead of zooming the tree. `footer.html?bg=0f0f0f` paints the garden's page in Capital Black to match the footer.
  - The fidle embeds are links that carry the whole effect stack (`lib/portfolio.ts`), so a visual can be opened and edited in fidle from that link.
- **Earlier versions:** the edit suite moved to `/v1`; V2 to V7 are unchanged; V8 (`/v8`) is the main site as it was before the SAHI restyle. `/versions` lists all eleven.
- **V9 (`/v9`), 7 Dec 2026: the Figma "Wireframe - 5" built with the taste in `taste/agentmail`.** Mono nav; a hero with an orange paper portfolio folder on a wireframe globe whose coordinates are the career years; **Shipped**, four folders (Pickup in Store, Claim Cashback, Progressive lens measurements, Handheld POS) that open a panel of outcomes with a drawn product mock; **Experiments**, a sideways row of builds and concepts; contact over a giant faint name. Code in [`site/components/home-v9/`](site/components/home-v9/), words in `data.ts` there. Claim Cashback and Handheld POS have no published numbers, so their folders say what was owned.
- **V10 (`/v10`) and V11 (`/v11`), 7 Dec 2026: two more layouts in the same taste, with V9's words.** Neither repeats a layout from the Figma wireframes (hero options, a two-column card grid, the folder tabs).
  - **V10, Index:** a side column holds the name, links, intro and a status card, and stays put on wide screens; beside it, shipped work is a numbered list whose rows open in place (the two written case studies show their own lede and numbers, read from `lib/case-studies`), then the builds in two columns, then contact on the page's one orange band. Code in [`site/components/home-v10/`](site/components/home-v10/).
  - **V11, Inbox:** the home page as a mail app, a nod to what agentmail makes. Mailboxes (Inbox, Shipped, AI builds), search, and a reader; the pinned message is the intro, with an orange envelope where V9 had a folder. Arrow keys or J and K move through the list; the open message is kept in the address (`/v11/#pickup`); on phones it shows the reader or the list, like a mail app. Code in [`site/components/home-v11/`](site/components/home-v11/).
  - The two share V9's words, case art and build art (`site/components/home-v9/`), so an edit there shows in all three.
- **Seven versions of the home page sit side by side.** The main navigation has a tab for each (one "Versions" tab on phones).
  - **`/` (V1):** the edit suite described below.
  - **`/v2`:** a long scrolling page that follows the design system of [agentmail.to](https://www.agentmail.to/) closely: warm near-black, paper panels, one orange and one blue, Figtree (standing in for Aeonik) with JetBrains Mono labels. Type runs 56 / 40 / 32 / 24 / 20 / 16 / 14px at regular weight with -1% tracking. Code in [`site/components/home/`](site/components/home/).
  - **`/v3`:** takes only the mood from AgentMail (warm neutrals, one orange, mono labels, grain). The page is paper and the introduction is a plain first-person paragraph set large. Since 17 Nov 2026 it uses the senior, AI-first positioning from `site/lib/profile.ts`. Code in [`site/components/home-v3/`](site/components/home-v3/).
  - **`/v4`:** learns from five designers' portfolios (shriyap.com, hellosid.in, anukriti.work, snehaha.fyi, dharmeshnayak.com) rather than a product site. Light paper with a dot grid; the bio is a paragraph with highlighted words; the navigation is a pill floating at the bottom; work sits in cards you can filter. Code in [`site/components/home-v4/`](site/components/home-v4/).
  - **`/v5`, `/v6`, `/v7` use a new positioning (16 Nov 2026):** Senior Product Designer, four years, fluent in AI workflows, with measurable results. The earlier careers get one small line. The shared copy is in [`site/lib/profile.ts`](site/lib/profile.ts).
    - **`/v5` Impact first:** "I design products that move the numbers." White, black rules, heavy type, one blue.
    - **`/v6` AI-first:** "I design with AI in the loop, from first prompt to shipped product." Near-black, mono labels, one lime.
    - **`/v7` Senior, plainly:** "I take a product from an unclear problem to a measured result, and I use AI at every step." Serif on cream, deep green.
  - **`/v8` Grey and paper:** the first main site, before the SAHI restyle: paper tones, Figtree with mono labels, one orange. Code in [`site/components/home-v8/`](site/components/home-v8/).
  - **`/v9` Folders:** Wireframe 5 in the agentmail taste. Code in [`site/components/home-v9/`](site/components/home-v9/).
  - **`/v10` Index** and **`/v11` Inbox:** the same taste and words in two other layouts. Code in [`site/components/home-v10/`](site/components/home-v10/) and [`site/components/home-v11/`](site/components/home-v11/).
  - **`/versions`** lists all eleven.
- **V1, the edit suite,** desktop and phone:
  - **Desktop:** an edit suite: a program monitor and a timeline that runs by year. The intro comes first, then three layers: companies at the bottom, the work done there in the middle, and experiments from the same period on top.
  - **Scrubbing:** drag along the years and the monitor cross-dissolves layer by layer. Click a clip to open its page.
  - **Phone:** the playhead stays fixed in the middle and you swipe the timeline under it.
  - **Buttons:** Hire me, Play and the main button use the 21st.dev Liquid Metal Button shader, as do the rings that follow the clip under the playhead.
  - **Case studies:** Pickup in store and AI progressive measurements are built, with placeholders where the pictures will go.
  - **Other pages** (Lab, About, Now, Résumé) are placeholders for now.
- **Wireframes:** https://claude.ai/artifact/5uejqo3LrvrWH5CeczA2Qw (private design canvas). It has the home (desktop and phone, in plastic and liquid-metal versions), both case studies, About, Lab, Now, Résumé, a 404 and the shared components.
- **Still open:**
  - real dates for the Lenskart projects and the experiments (marked ≈);
  - a line on Saoji Spice and the month you're available from;
  - testimonials, asset rights and target market;
  - deploying (Vercel is connected to your account).

---

## TL;DR

1. **Your content is strong; your container is generic.** Real numbers (23 in 100 orders → pickup, 2.5× fewer returns, +20 NPS, 70% faster, live in every Lenskart store), an honest V1-failed story, AI with humans in charge, and a rare backstory (film editor for Netflix, Prime and Zakir Khan → Saoji cloud-kitchen founder → product designer). But the site looks like a default Framer template, says nothing specific in its first 10 seconds, and its case studies are ~12,600px of dense text. → [`01-current-site-audit.md`](research/01-current-site-audit.md)
2. **Reviewers skim.** About 10–15 seconds on a homepage and ~55 seconds per portfolio. 78% judge role fit mainly by the portfolio. Top red flags: confusing structure (48%), long/dense content (42%), obvious AI overuse (43%). "All style, no substance" is the #1 executive critique. **Fun has to make you *faster* to understand, not slower.** → [`02-hiring-insights.md`](research/02-hiring-insights.md)
3. **2026 rewards the human and the specific.** With AI making polished sameness free, the trends that matter are *imperfect by design*, whimsy, expressive type, one strong concept, portfolios as playgrounds, catalogue/trinket and blueprint aesthetics, mono metadata, and grain. Avoid preloaders, generic bento and AI imagery. → [`03-design-trends-2026.md`](research/03-design-trends-2026.md)
4. **Recommended concept: "Director's Cut".** Your portfolio *is an edit*. Case studies become rough cut → test screening → re-edit → box office (your BOPIS story already has exactly that shape). The home is the editing app itself: click a clip on the timeline to open that project (on phones, a phone video editor); the footer rolls real credits. Close second: **"Checkout"**, your portfolio as a beautifully designed store, from the person who designed Lenskart's pickup checkout. → [`06-concept-directions.md`](research/06-concept-directions.md)
5. **Signature ideas that work in any direction:** a **30-second cut / Director's cut** toggle on every case study; a **🌶 Spice level** motion control (Mild = recruiter mode, Saoji = full chaos), which tells your cloud-kitchen story and doubles as accessibility; **playable slices** of your real work (V1 vs V2 cart; align the pupil marker with the loupe); **end-credits footer** with your real collaborators; ⌘K; `llms.txt` for AI screeners. → [`05-interaction-ideas.md`](research/05-interaction-ideas.md)
6. **Structure:** a one-screen home, the edit suite (title card, proof, the timeline as the project index, review notes, *Export · Hire me*), two "Cut" case studies, lab, about, /now, résumé, colophon, a 404 game. The home regions, wireframes and both case studies are mapped in → [`07-site-structure.md`](research/07-site-structure.md)
7. **Build: decided, code in this repo** ([`site/`](site/)). The research suggested Astro; Next.js won because the components you're pulling in (shadcn, 21st.dev) are React, and every page still prerenders as static HTML. Budgets stay the same: LCP < 2s on mid-range Android, no preloader, reduced motion respected. → [`08-build-plan.md`](research/08-build-plan.md)

References with "what to steal" → [`04-references.md`](research/04-references.md) · All sources → [`sources.md`](research/sources.md)

---

## Questions for you (these decide the next step)

1. ~~**Direction**~~: answered, Director's Cut.
2. ~~**Platform**~~: answered, code in this repo ([`site/`](site/)). Still useful to know: roughly when do you need it live?
3. **Target:** which roles and market? India (Bengaluru?), US, or remote? Commerce, AI products, or both? Your Framer account is set to a New York time zone. Are you based there now?
4. **Rights and assets:** can you show Lenskart screens and recordings publicly? Do you have any OML editing work you're allowed to show (even 20 seconds)?
5. **Social proof:** could you get 2–3 short quotes from PMs or engineers you worked with (e.g., Piyush, Vikraman, Rahul, Shivesh)?
6. **Ting:** is there a shipped Ting project strong enough to be a third case study?
7. **Name and domain:** do you own a custom domain? And is "soskiller" a handle you want to use on the site?

---

## Repo layout

```
README.md                          ← you are here
site/                              the portfolio in code (Next.js 16 · TypeScript · Tailwind · shadcn)
  app/                             routes: / (the main site), /v1 (the edit suite), /v2 to /v11 (the other home pages), /versions (the list of them), /lab/silicon-garden, /playground, placeholders for the other pages
  components/portfolio/            the main site at /, in the SAHI brand
  components/home-v8/              home page V8: the main site before the SAHI restyle
  components/home-v9/              home page V9: Wireframe 5 in the agentmail taste (its words and art are shared with V10 and V11)
  components/home-v10/             home page V10: the index layout
  components/home-v11/             home page V11: the inbox layout
taste/agentmail/                   the agentmail.to taste canvas (extract-taste skill)
  components/edit-suite/           home page V1 (/v1): monitor, timelines, export dialog
  components/home/                 home page V2: one file per section, shared type scale in ui.tsx
  components/home-v3/              home page V3
  components/home-v4/              home page V4
  components/home-v5/ … home-v7/   home pages V5 to V7 (new positioning; copy in lib/profile.ts)
  components/ui/                   the 21st.dev Liquid Metal Button (patched) and the shared liquid-metal module
  lib/career.ts                    timeline data: companies, work, experiments and dates
research/
  01-current-site-audit.md         what works / what doesn't today
  02-hiring-insights.md            how reviewers actually read portfolios (2026 data)
  03-design-trends-2026.md         trends with use / careful / avoid verdicts
  04-references.md                 curated references + what to steal
  05-interaction-ideas.md          catalogue of interactions (effort / risk)
  06-concept-directions.md         3 directions + weighted scorecard + recommendation
  07-site-structure.md             sitemap, wireframes, case-study template, copy, content gaps
  08-build-plan.md                 Framer vs code, stack, budgets, 5-week roadmap
  sources.md                       every source used
  board/index.html                 visual research board with interactive concept demos
  board/assets/                    screenshots of the current site (from Framer)
```
