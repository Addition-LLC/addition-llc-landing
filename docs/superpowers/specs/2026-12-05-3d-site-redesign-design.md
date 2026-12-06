# Addition+ — Immersive 3D Site Redesign

**Date:** 2026-12-05
**Status:** Awaiting approval
**Repo:** addition-llc-landing
**Revision:** 2 — updated after builder check and client answers

---

## 1. Intent and why

Addition+ sells AI, automation, custom software, mobile and cloud work. The
current site is a competent flat Tailwind marketing page — it *describes* that
capability but does not *demonstrate* it. For a shop whose pitch is "we build
systems that actually run," the website is the cheapest and most honest proof
available, and right now it is not being used as proof.

The redesign turns the site into a conversion surface with **four doors**, all
reachable from the first viewport:

1. Book a call
2. Submit a project brief
3. Talk to a voice agent
4. Chat with a text agent

And it serves **two audiences**: humans, and AI agents acting on behalf of
humans. The second is the genuinely differentiating bet — almost no agency site
is currently legible to an agent doing vendor research. We make Addition+ the
one that is.

## 2. Goals

- **G1.** Four conversion doors, present and obvious above the fold.
- **G2.** One continuous scroll-driven WebGL world; each of the four services is
  a station the camera arrives at.
- **G3.** Dual legibility — the same content readable by a person and parseable
  by an agent, without maintaining two sources of truth.
- **G4.** Hold or improve current SEO. Organic traffic must not be the price of
  the redesign.
- **G5.** Fix the live defects found during the repo study, including the
  fabricated testimonials currently in production (section 8.6).

## 3. Non-goals

- Not rebuilding the blog into a CMS. The existing content collection stays.
- Not a navigable 3D world (approach C below, rejected).
- Not e-commerce or checkout.
- Not multi-language.
- Not touching the VPS or the `production` branch as part of this work.
  Deployment is a separate, explicitly authorised step.
- **Not the investor data room.** Raised by the client during this
  conversation, and deliberately excluded here — see section 11.

## 4. Anti-goals

Things that would make this a failure *even if it technically works*:

- **A1.** The site is beautiful and converts worse than what it replaced.
- **A2.** Mobile visitors get a blank canvas, a janky scroll, or a hot phone.
- **A3.** Core Web Vitals regress far enough to cost organic ranking.
- **A4.** The 3D becomes the product — visitors admire it and leave without
  touching a door.
- **A5.** The agent-readable layer drifts out of sync with the human-readable
  content and starts telling agents things that are not true.

## 5. Constraints

- **Stack is fixed:** Astro 4, SSR (`output: 'server'`), `@astrojs/node` in
  `middleware` mode, Tailwind 3. Build on what is there.
- **Hosting:** VPS, PM2 process `addition`, deployed by GitHub Actions on push
  to the `production` branch. No change proposed.
- **Secrets by env only.** `RESEND_API_KEY` already exists. New keys are added
  the same way; none are committed.
- **Existing routes must keep working:** `/`, `/about`, `/requestQuote`,
  `/articles`, `/articles/[slug]`, `/404`, `/api/send-email`,
  `/articles/api/search.json`.
- **No React in the project.** The installed motion skills assume
  `motion/react`; their APIs do not apply here. Their *principles* do, and are
  carried over in section 8.

## 6. Approaches considered

### A — 3D hero, flat body

A single WebGL scene in the hero; the rest restyled Tailwind.

*Trades off:* ships in roughly two days, zero SEO risk, trivially safe on
mobile. But the 3D is decoration rather than argument, and it does not answer
the brief.

### B — Scroll-driven 3D narrative ← **chosen**

One persistent full-viewport canvas behind the entire document. Scroll progress
drives a camera along a path through a single continuous scene; each service is
a station. All copy lives in real DOM above the canvas.

*Trades off:* the most spectacle per unit of risk. Content stays crawlable
because it was never inside the canvas. Needs a deliberate fallback path, which
section 8.2 specifies. Build is materially longer than A.

### C — Explorable 3D world

A navigable environment with navigation in 3D space.

*Trades off:* highest ceiling on impressiveness, worst on everything the brief
actually asks for. A visitor who arrived to book a call must first learn to
pilot. Crawlers and agents see almost nothing, which directly contradicts G3.

**Chosen: B.** Picked by the client in conversation. A is too timid for the
brief; C fights G1, G3 and G4 simultaneously.

## 7. Visual direction

Decided by me as design lead, stated here so it can be rejected.

### Concept

The site renders as a **computational substrate** — a volumetric field that
ignites on load, resolves into the Addition+ mark, and then reorganises itself
into the shape of each service as the camera moves through it. The subject
matter is systems assembling themselves; the hero shows exactly that.

### Colour

Thin-film iridescence rather than the blue-on-slate that every developer tool
already owns. A dichroic spectrum is a *material* effect that cannot be faked in
flat CSS, so the medium justifies itself.

| Token | Hex | Role |
|---|---|---|
| `deep` | `#04060E` | blue-black base, the void the substrate sits in |
| `violet` | `#6B4BFF` | spectrum low |
| `cyan` | `#38D8F0` | spectrum mid |
| `gold` | `#FFC46B` | spectrum high, the warm end |
| `mist` | `#C8CEE0` | body text on dark |
| `paper` | `#F2F4FA` | inverted action surfaces |

**Structural rule:** the world is dark; **every surface where the visitor can
act inverts to paper.** Four doors, project form, chat panel — all light. Light
means "do something here." This encodes hierarchy rather than decorating it.

The spectrum appears only in the canvas and on focus/active states. Never as a
text gradient.

### Typography

One superfamily, **width** as the contrast axis:

- Display: **Archivo Expanded**, 700/800
- Body: **Archivo**, 400/500
- Figures: Archivo tabular. No monospace in UI chrome; mono only where literal
  JSON is shown on screen.

Line length under 80 characters. Sentence case throughout — no tracked-out
all-caps eyebrow labels.

### Layout

Four full-viewport stations, copy left-aligned and set large, canvas working
behind and to the right. Explicitly **not** a grid of identical rounded cards.

**Page structure (decided by the client):** the homepage becomes a single
focused conversion surface — the four doors, then the four stations, and
nothing else. `Case`, `Team` and the old `Contact` section move to `/about`.

Consequences, which are work items rather than details:

- The navbar links `/#services`, `/#projects`, `/#team`, `/#contact` all break.
  Navigation is rebuilt around the new structure, with the old anchors
  redirected to their `/about` equivalents so inbound links survive (G4).
- Social proof leaves the homepage. Mitigated by making the four doors do more
  work, and by keeping one line of proof near them rather than a full section.

### Motion discipline

One orchestrated non-user-triggered moment for the whole site: the load
sequence, where the substrate ignites and resolves. Everything after that is
driven by the visitor's own scroll, pointer or click.

### Design self-check

Reviewed against the known generated-design tells. Two parts of the first plan
were defaults rather than choices, and were revised:

- blue-600 on slate-900 — the current site *and* the universal dev-tool
  default. Replaced with the dichroic spectrum.
- three identical rounded service cards — replaced with full-viewport stations.

Accepted risk: iridescence is harder to keep tasteful than a flat accent.
Mitigated by restraint everywhere else.

## 8. The how — decided

### 8.1 Rendering

- **Three.js**, loaded in an Astro island, hydrated `client:idle`.
- One `canvas`, `position: fixed; inset: 0; z-index: -1`, `aria-hidden="true"`.
- Geometry generated in shaders — instanced meshes, point fields, raymarched
  SDFs. **No `.glb`/`.gltf` model downloads**, to keep the payload small and the
  look coherent.
- Scroll position normalised to `0..1`, driving camera position along a spline
  plus per-station shader uniforms. Scroll is read passively and smoothed; the
  page never hijacks or virtualises scrolling.

### 8.2 Fallback ladder (serves A2, A3)

Carried over from the motion skills' principles, adapted to vanilla Astro:

1. `prefers-reduced-motion: reduce` → canvas never initialises. Static spectrum
   gradient. **Overrides everything below.**
2. `navigator.hardwareConcurrency <= 4`, or no WebGL2 context → static gradient.
3. Mobile viewport → reduced particle counts and a shortened camera path, or
   static gradient if the frame budget is missed.
4. Full experience otherwise.

Every rung shows **identical content**. The canvas is decorative in the
accessibility tree, so nothing is lost on any rung. All `window`/`navigator`
reads are guarded; initial DOM state matches server output so there is no flash.

Only `transform` and `opacity` are animated. Layout properties are never
animated.

### 8.3 Motion tokens

A small shared token file (durations, easings, distances) mirroring the motion
skill's structure, consumed as CSS custom properties and by the Three.js code.
No hardcoded durations or easings in component files.

### 8.4 The four doors

| Door | Implementation | Env |
|---|---|---|
| Book a call | Cal.com embed — open source, free tier, self-hostable later | `PUBLIC_CAL_LINK` |
| Submit a project | Existing `/requestQuote` form, restyled, **with the template bug fixed** | `RESEND_API_KEY` |
| Voice agent | Vapi web SDK — low latency, assistant configured in their dashboard | `PUBLIC_VAPI_PUBLIC_KEY`, `PUBLIC_VAPI_ASSISTANT_ID` |
| Chat agent | Claude API via a **server** route `POST /api/chat`, SSE streaming | `ANTHROPIC_API_KEY` (server-only) |

Exact Claude model id and request parameters are to be confirmed against the
`claude-api` reference at build time rather than asserted here.

The chat agent's system prompt is generated from `services.json` plus a short
sales brief, so there is one source of truth (serves A5).

**Launch is gated on all four doors working.** No door ships disabled or as
"coming soon". The client provisions the Cal.com, Vapi and Anthropic accounts
during the build. This supersedes risk R1.

#### Agent speech boundary (decided by the client)

Both agents **never quote prices, timelines, or availability.** They explain
capability, answer technical questions, and route to a call or the project
brief. Any pricing or scheduling question is handed off to a human.

This is enforced in three places, not one, because a system prompt alone is not
a control:

1. System prompt instruction.
2. A refusal-and-handoff path the model is given as the explicit correct
   response to commercial questions.
3. For voice, the Vapi assistant configured with the same boundary.

#### Agent cost and abuse controls

`POST /api/chat` is public and spends real money per request. Settled as my
call, flagged here to be overruled:

- Per-IP rate limit and a global daily request ceiling; past the ceiling the
  door degrades to the brief form rather than erroring.
- Capped max turns and context length per conversation.
- No transcript persistence by default (see privacy, 8.7).

### 8.5 Agent-readable layer (G3)

All generated from the same `services.json`:

- `/llms.txt` — plain-text capability summary at the conventional path.
- `/api/capabilities.json` — services, what each includes, engagement shapes,
  and how to initiate contact, as structured JSON.
- Expanded JSON-LD — `Organization` (exists today) plus `Service` entries.
- Semantic HTML with real headings, because the copy was never inside the
  canvas.

### 8.6 Defect fixes folded in (G5)

**Fabricated content currently in production — highest priority:**

- `src/components/SwiperSlider.astro` — the five testimonials are a Figma
  template's demo data. Names are "John Johnson", "Ana Banana", "Camilo
  Corintio"; every caption reads "Marketing dierector at XYZ" including the
  typo; the quote praises **Positivus**, the template vendor, not Addition+.
  These are fabricated client endorsements shown as genuine. **Remove.**
  `Testimonial.astro` and `SwiperSlider.astro` are deleted, and the `swiper`
  dependency with them if nothing else uses it.
- Client logos in `public/clients/` were not confirmed as real clients.
  Removed until confirmed.

**Content confirmed real by the client:** the team in `Data/team.json`, and the
four case studies in `Case.astro`. The client will supply additional case
studies and current projects.

**Broken behaviour:**

- `src/pages/api/send-email.ts` — `"${timeline}"` and `"${contactCombined}"` are
  plain strings inside a template literal, so the email renders the literal text
  `${timeline}`. Fix to real interpolation.
- `src/pages/articles/index.astro` — replace `mockArticles` with
  `getCollection('blog')`. Its current slugs match no real post, so every link
  404s.
- `src/components/Case.astro` — all four "Learn more" links point at
  `/case-studies/*` routes that do not exist. Either build the detail pages or
  drop the links; building them is preferred now that the client is supplying
  more case studies.
- Wire the orphaned `/articles/api/search.json` endpoint to the sidebar search.
- Replace placeholder `sameAs` social URLs in the JSON-LD.
- Move the Resend recipient to an env var rather than a hardcoded personal
  address.

### 8.7 Settled by me after the builder check

Flagged so they can be overruled.

- **Privacy.** Voice sends visitor audio to Vapi; chat sends visitor text to
  Anthropic. A privacy policy page is added, with a pre-call disclosure on the
  voice door. Transcripts are not persisted by default.
- **Theme.** `Layout.astro` reads `localStorage.theme`, but no toggle exists
  anywhere in the codebase — it only follows OS preference. Nothing shipped is
  being removed. New surfaces get one fixed treatment; `/about` and `/articles`
  keep their existing `dark:` variants.
- **Measurement.** There is no analytics, `robots.txt` or `sitemap.xml` in the
  repo, which makes A1 and A3 unfalsifiable as written. Privacy-friendly
  analytics is added with events on all four doors, plus a Core Web Vitals and
  ranking snapshot taken **before** cutover so a baseline exists.
- **Frame budget.** 50fps sustained over a 2-second sample. The capability
  check stays conservative until a real low-end Android is available to test
  against.
- **Branch.** Work lands on `redesign/3d` off `main`, never `production`. The
  five uncommitted domain-migration changes are committed to `main` first so
  they are not entangled with this.

## 9. Left to the builder

- Exact camera spline and per-station shader authoring — the design fixes
  palette, concept and station count, not the specific noise functions.
- Particle counts and LOD thresholds, tuned against a real frame budget.
- Copy for the four stations, drafted from the existing `longDescription`
  fields and brought back for review.
- Whether `/about` and `/articles` get the full canvas or a static backdrop.
  Recommendation: static backdrop, so reading pages stay cheap.

## 10. Open risks

- **R1.** ~~Accounts do not exist.~~ Superseded: launch is gated on all four
  doors, and the client provisions the accounts during the build. The risk is
  now schedule, not degradation — if an account is late, launch waits.
- **R2.** Frame budget on low-end Android is the real unknown. The fallback
  ladder is the mitigation, and rung 2 is deliberately conservative.
- **R3.** Archivo Expanded must be self-hosted or served from Google Fonts with
  `font-display: swap` to avoid a layout shift against G4.
- **R4.** Moving `Case` and `Team` off the homepage removes social proof from
  the highest-traffic page. If the measured conversion rate drops after
  cutover, the first thing to try is bringing a condensed proof strip back
  alongside the doors.
- **R5.** The client is supplying additional case studies and current project
  material. Until it arrives, `/about` is thinner than intended. This gates
  the `/about` build, not the homepage.

## 11. Follow-on project: investor data room

Raised by the client in this conversation and **deliberately out of scope here.**

The ask: a document room holding case studies and project material for
investors, accessible to Addition+ and people they invite.

That is not a section of a marketing site. It needs authentication, per-user
invitations, document upload and permission management, and an audit trail of
who accessed what. It also holds the most sensitive material the company has,
which means its security surface deserves its own design rather than a
subsection of a redesign brief.

**Proposed order:** ship the 3D site first; design and build the data room
second, as its own project with its own document. The marketing site can link
to it with a plain "Investor access" route once it exists.
