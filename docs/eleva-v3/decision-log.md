# Eleva.care v3 Decision Log

Status: Living

## Purpose

This document is the lightweight companion to the ADR system.

Use it to track:

- notable decisions that do not yet justify a full ADR
- temporary decisions that need later confirmation
- decision status changes that should stay visible to the team

## How To Use This Log

Each entry should include:

- date
- decision summary
- owner
- status
- related docs or ADRs
- next review date if the decision is provisional

## Status Values

- `proposed`
- `active`
- `needs-review`
- `superseded`

## Current Entries

### 2026-11-23: Direction E reaches every public page (D2.3, D2.4, D3.3, D3.4, D8.3 in part) (needs-review)

- **Owner:** founder, with the public-site track. **Review:** when the
  seven-seat panel has judged the pages.
- **Why.** The founder, after the homepage: "continue the design
  implementation across all the web project".
- **Made once, for the whole public site.**
  - _Paper and type scale._ `apps/web/src/app/styles.css` sets a cooler
    paper, matching rules and quiet surfaces, and a smaller heading scale
    (48px at most, 36px for a section). It applies to `apps/web` only;
    `@eleva/ui` tokens are unchanged, so no dashboard moves.
  - _No label above a heading._ `SectionHeader` lost its `eyebrow`; the
    landing and pillar templates lost theirs; nineteen `eyebrow` keys and
    three `headingAccent` keys left the words in each language. No heading
    carries an italic phrase.
  - _The closing block._ `CtaBand` is now a full-width coral field, the
    last section of a page, with ink text and an optional second door.
    Coral appears nowhere else on a page.
  - _The deep field._ `Section tone="primary"` is the deep teal, once a
    page.
  - _The expert card._ One card for the homepage and the directory
    (`@eleva/ui/blocks/expert-card`): portrait on the sand field, the
    expert's own line, name, areas, the registration mark, languages,
    price, and what it opens.
  - _One portrait frame_ (`expertPortraitFrame`): the profile header,
    related experts, About's leadership and advisors, and the author of Our
    story all use it. Ten team cut-outs are in the media library
    (`team-*-cutout`).
  - _Steps and reassurance._ `Steps` keeps numbers, since these are real
    sequences, but quiet ones. `TrustStrip` is a ruled list: no tiles.
  - _Shapes._ 24px for cards and frames, 12px for small controls, the
    pill. Static cards have a hairline and no shadow.
  - _Footer._ The wordmark at full width, the operator line (legal name,
    tax number, registered address: it was already published on the Terms
    page and in the booking footer), and links at least 28px tall.
- **Pages this reaches:** directory and area pages, expert profile,
  booking steps and confirmation, About, Our story, Become an expert, For
  clinics, Contact, Newsletter, Podcast, Community, Evidence-based care,
  Trust, legal pages, Photo credits, not found.
- **Also fixed on the way.** The three pillar pages had no `h1`; they have
  one now.
- **Not changed.** The structure of the booking steps, the profile's
  sections, the header and its menus. Those are their own slices (D8.2,
  D2.3). On a phone the profile still sets the name on the portrait over a
  dark shade.
- **Before production:** copy the ten `team-*-cutout` objects to the
  production public bucket, or those portraits will not load there.
- **Checked.** Types and lint in `apps/web`, `apps/docs`, `@eleva/ui`,
  `@eleva/site-chrome`, `@eleva/media`; unit tests; the three languages
  carry the same keys; the automated accessibility run has no failure on
  eleven pages at two widths.
- **Captures from 2026-11-23:**
  `design-audit/captures/2026-11-23-site-direction-e/`.
- **Panel, 2026-12-07 (round 6, seven new blind judges).** After merging
  `main` into the stack, three versions were captured from a local server
  with fictional experts: P, this branch (every public page); Q, only the
  homepage in direction E (`design/d3.1-homepage`); R, today's `main`.
  Every seat ranked P first. Q was ruled out by every seat that compared
  it: the change of design after the first click, and its footer without
  the operator line.

  | Seat               | P            | Q    | R    |
  | ------------------ | ------------ | ---- | ---- |
  | 1 Awwwards (panel) | 8.05 (C 7.5) | 7.65 | 6.55 |
  | 1 Awwwards (own)   | 6.90         | 6.68 | 6.10 |
  | 2 UI               | 7.5          | 7.0  | 6.5  |
  | 3 UX               | 7.5          | 7.0  | 6.0  |
  | 4 Writing          | 7.0          | 6.5  | 6.5  |
  | 5 GDPR             | 8.5          | 8.0  | 7.5  |
  | 6 Compliance, a11y | 8.0          | 7.0  | 7.0  |
  | 7 Security         | 8.0          | 8.0  | 8.0  |

  **P does not pass.** The homepage, directory, profile and booking read
  as one system and sit near 8.5; the gap is elsewhere:
  - _P1, UI:_ About, Become an expert and For clinics are still one older
    template (split hero, icon grid, coral band); photos have no single
    treatment (stock desk scene, a prop photo on About, rough advisor
    cut-outs).
  - _P1, writing:_ About promises results ("transforming women's health
    outcomes"); Become an expert and For clinics keep the "before" copy of
    `voice-notes.md`, and For clinics says "before launch" three times.
  - _P1, UX:_ booking step 1 asks again for the way of meeting chosen on
    the profile; cards show no next free time or way of meeting, and the
    directory filters by area only.
  - _Seat 6's P1 on the sort order was the stand-in data:_ the real query
    sorts by name by default (`packages/db/src/queries/public-offers.ts`).
  - _P2, shared code, not this design:_ the CSP allows inline scripts;
    BotID is off in production as configured; the booking return keeps the
    Stripe client secret and the visitor's contact details in
    `sessionStorage`; `ConsentGate` shows embeds when the consent backend
    variable is unset; the banner has no cookie-policy link.
  - _Not proven:_ booking steps 2 to 4 and the payment step, keyboard
    focus, the mega menus, Portuguese and Spanish.

- **Fix round after round 6 (2026-12-07).** UI and writing on the pages
  outside the homepage, directory, profile and booking. Not re-judged yet.
  - _About_ opens with the founder's own words and a link to the full
    letter, then the founders and the eight advisors on the sand field
    (each with one line about their own work, no promised results), who
    does what on the deep field ("we provide the technology; your expert
    provides your care", said once), what we hold to as a ruled list, and
    the coral close (See the experts; Become an expert beside it). The
    stock photos and the "4 care areas" count are gone.
  - _Become an expert:_ a short hero with a drawn booking, three drawn
    product pieces (profile, services, weekly hours), the fee on the deep
    field with a worked example computed from `DEFAULT_COMMISSION_BPS`
    (€100, €15, €85, as in the Payments terms), and questions in the
    professional's own words (payout timing among them).
  - _For clinics:_ what a clinic gets in plain words, how we start (three
    steps on the deep field), and a conversation as the action (a mail to
    the partnerships mailbox, shared with Contact through
    `apps/web/src/lib/contact-channels.ts`). "Team organization", "seat
    pricing", "Operational owner", "modality" and every "before launch"
    are gone, and so is the empty-lobby photo.
  - _Shared:_ `apps/web/src/components/marketing/parts.tsx` holds the
    page frame, heading styles, the drawn product piece, the one ruled
    accordion (homepage, Become an expert, the profile's questions and
    service details) and the member close. The old `MarketingPage`
    template is deleted. A coral band without a second door puts its
    action in the right-hand column. The expert profile now ends with the
    coral close. The 404 is a large heading, two actions and the
    homepage's question list.
  - _Writing:_ Contact ("seeing, correcting or deleting your data", "Find
    an answer"); Our story (founder's voice in the heading, lead and
    section titles; "world-class", "cutting-edge" and "reinventing the
    wheel" cut); Evidence-based care rewritten plainly, with native
    Portuguese and Spanish bodies for the first time; Newsletter
    ("Subscribe", what arrives, Beehiiv named once beside the action);
    the Learn menu (plain lines, Femme Focus listed once); the footer
    column is "Company"; the directory's lead; "You pay when you book,
    unless the session is free"; the profile's cancellation line uses the
    booking step's words ("Full refund if you cancel at least … before").
  - _Visual:_ the Trust index is two serif-headed ruled lists; long-form
    body text is 17px in the darker grey; the phone gutter is 16px on
    long-form, legal, trust and error pages; Contact and the pillar pages
    sit in the body column.
  - _Not done:_ the "Top Expert · paid plan" badge keeps its name. The
    Terms (§8), Expert agreement (§11), Payments terms and the members'
    help FAQ all name the plan "Top Expert", so a new label needs a terms
    revision first.
  - _Founder input needed:_ a sample of newsletter topics or issues; how
    often Femme Focus arrives; reply times for Contact and for clinics;
    clinic pricing and partnership terms; whether the badge should become
    "Featured · paid placement" (and the terms with it).
  - _Captures:_ `scratchpad/panel/A2/` of the fix session (not
    committed).

- **UX fix round (2026-12-07).** The panel's UX P1s and P2s for the
  homepage, directory, profile and booking. Not re-judged yet.
  - _Profile to booking:_ times and "See all times" carry the way to meet
    (and the time, when one was picked) in the booking URL
    (`?mode=…&start=…`); the funnel opens at the first unanswered step
    (`initialFunnelStep`), so a carried time opens on "Your details" and a
    carried way on "Pick a time". A carried time that is no longer open
    falls back to the times with the way kept. "See all times" carries the
    way only when one option offers it (two places still ask which).
  - _Profile:_ the booking card asks how to meet first (a shared
    `SegmentedControl` in `@eleva/ui`), then lists each time once. The
    phone bar shows the lowest paid price and the next open time ("From
    €60" / "Next: Tue, 8 Dec, 15:00") beside "See times"; desktop shows
    "See times" and the next free time beside the name. One cached set of
    slot requests feeds the card, the bar and the hero line.
  - _Cards:_ homepage and directory share `DirectoryExpertCard`: price,
    session length, how you meet and languages ("PT · EN") in four fixed
    labelled slots that do not wrap at 390px (three ways show as named
    icons). `GET /public/experts` gained `modes`, `minDurationMinutes` and
    `maxDurationMinutes` per card and a `mode` filter (Zod, OpenAPI; one
    aggregate in the existing price subquery, no extra query; cache key
    bumped to `public-experts:v2`).
  - _Not done: next open time on cards._ It needs each expert's schedule,
    bookings and external calendars for every card; calendar busy times
    are third-party calls per expert, and leaving them out would show
    times that are taken. The next open time stays on the profile.
  - _Directory filters:_ language and how you meet sit beside the areas
    (sort still only from 12 experts). Phones open one bottom sheet with a
    live "Show N experts" counted from the directory when it fits on one
    page; desktop is a compact row. No results offer to remove each filter
    on its own, or to see everyone.
  - _Booking step 1 on phones:_ a fixed bottom bar with the step's action
    ("Choose how you'll meet" until a way is chosen), a check and tint on
    the chosen card, the cancellation line kept in the phone summary
    (dated once a time is known), and "From €60" in the summary until a
    way is chosen. The summary already shows the expert's photo.
  - _Homepage on phones:_ the hero is shorter (still one headline, one
    line, one action); the question list starts on the first screen at
    390x844.
  - _Captures:_ `scratchpad/panel/A3/` against the stand-in API (not
    committed).

### 2026-11-23: The real homepage is rebuilt in direction E (D3.1 and D3.2) (needs-review)

- **Owner:** founder, with the public-site track. **Review:** when the
  seven-seat panel has judged the page.
- **What changed.** `apps/web` homepage, all three languages. The founder
  asked for the real page in direction E, with the founding team's real
  names, photographs and roles as context.
  - **Hero.** The original film (`hero-intro`), one question, one line, one
    action. The question changes scene by scene through the film
    (`apps/web/src/lib/home-questions.ts` holds the timing); the page
    heading, the line and the action do not. Phones and reduced motion get
    the poster and the opening question.
  - **No panel behind the words.** The founder rejected the dark box:
    "more premium and subtle, can be a glass effect and grading dark or a
    dropshadow on the font but not that cut". The words sit on the film,
    over a feathered dark grade, an edgeless blur and a light text shadow.
    Measured on eleven scenes with the words hidden: the brightest pixel
    behind the headline gives 4.8 to 1 at worst, behind the line 7.4 to 1.
  - **The film's controls stay quiet** (founder, same day): the pause
    control is a small round icon button, and the line "The people in this
    film are models" is a small muted note in the corner of the picture,
    not a pill that reads as an action. The note is there because the film
    sets first-person health questions beside recognisable faces. It keeps
    4.8 to 1 at worst across the film's scenes.
  - **The film can be paused.** `ElevaVideo` in `@eleva/media` gained an
    optional pause button and a playhead callback; the film runs for 131
    seconds, so a pause control is required (WCAG 2.2.2).
  - **Questions.** Ten, each linking to its area of care. An area with
    nobody listed links to the whole directory, so no question is a dead
    end. Area chips show only areas with a listed expert.
  - **Every film scene has its own question, for a different visitor**
    (founder, same day: he liked that the words "are aligned with the video
    running"). Ten scenes: women of every age, two friends, pregnancy, a
    newborn, cooking, a baby's foot, a woman comforted, friends laughing on
    a ride, cloth pads, an older woman at a café. Every film question is
    also in the list below it.
  - **Experts.** The first three from the public directory, in the
    directory's own order, with the sentence that says how it is ordered
    and the link to the ranking terms. Each card: portrait, headline, name,
    areas, the registration mark, languages, price from. With nobody
    listed, or the directory unreachable, the section is absent and the
    page still reads.
  - **Portraits are cut out and set on one sand field** (founder, same
    day, correcting my earlier reading: "make a cut-off the images like the
    playground from the correct images to align all the images portraits to
    the design"). The frame is the same for experts and advisors. A
    photograph with a transparent background shows the sand through it; one
    that has not been cut out fills the frame, so the page works with both.
  - **Then:** how experts are checked (deep teal, once), how booking works
    with pictures of the product, three advisors and a count of the rest,
    five questions before booking, and a coral closing block with the
    member's action and the professional's.
  - **Paper.** The page sets a cooler `--background` on its own wrapper.
    `@eleva/ui` is unchanged, so no dashboard moves.
- **Copy about experts no longer says "her".** One founding expert is a
  man.
- **Dropped from the homepage:** the care-area photo grid, the advisor
  quote (HOME-13: it read as a claim about treatment), the "belief" block
  and the trust strip. `home.services.*` stays; the header menu and About
  use it.
- **Not on the page, and why.** No "next free time" on a card: the
  directory endpoint does not return one, and three extra calls per visit
  is not acceptable; it needs a field on `GET /public/experts` (platform
  track). No price range in the FAQ and no advisors' institutions: not
  confirmed. No "nobody pays to appear here": a paid plan exists.
- **The cut-outs need two things that are not in this change.**
  - _Experts._ The directory serves the photograph each expert uploaded.
    To show cut-outs, the platform needs a step that removes the background
    and stores the result beside the original (a second address on
    `GET /public/experts`), and upload guidance: head and shoulders, with
    room above the head. Until then the homepage shows cut-outs only for
    experts whose stored photograph is already one. The seven founding
    experts' cut-outs are made and kept in the private library, ready for
    the migration.
  - _Advisors._ Three cut-outs were added to the media library
    (`team-*-cutout`) in the development bucket. **Before this is deployed
    to production, the same three objects must be copied to the production
    public bucket**, or the three portraits will not load there.
- **Not judged.** No panel has seen the real page. The GDPR and security
  seats can now run, since this is a real page.
- **What the founder's content will show.** The founding team's headlines
  on the live MVP are in English only and several are lists, not
  sentences. Each expert should write one sentence in each language.
- **Real people stay out of this repository.** Captures made with the
  founding team's photographs are kept in the private
  `design-references` repository. Captures here use the fictional demo
  experts: `design-audit/captures/2026-11-23-d3.1/01-homepage/`.
- **Local preview without a database.** The Neon quota still fails local
  and CI database work, so the page was run against a stand-in for
  `GET /public/experts`. Nothing of it is in the repository.

### 2026-11-23: Four brand directions for the public site, judged blind twice (D8.1) (needs-review)

- **What was built (design slice D8.1, playground only).** `apps/poc` gains
  `/brand-lab`: the same homepage, expert profile and step before payment in
  four directions, with the fictional demo experts. A Tide (evolves cream
  and teal), B Clay and Aubergine (a change of colour), C Folio (led by
  type), and D Estuary, built after the first panel from what its judges
  asked for. No product page changed. Captures:
  `design-audit/captures/2026-11-23-brand-lab/`.
- **Decision needed from the founder:** which direction the public site
  takes. Nothing is chosen. The record of each direction, with palettes and
  calculated contrast, is `design-audit/brand-directions.md`.
- **Blind panel, round 1** (A, B, C under neutral letters; four judges, each
  alone, who saw captures, saved criteria and published Awwwards scores,
  and no notes or names):

  | Seat                           | A Tide | B Clay | C Folio |
  | ------------------------------ | ------ | ------ | ------- |
  | Awwwards jury (panel scale)    | 7.60   | 7.20   | 7.70    |
  | Awwwards' own scale (estimate) | 6.50   | 6.24   | 6.65    |
  | UI and visual design           | 7.5    | 6.5    | 8.0     |
  | UX and flow                    | 7.5    | 6.5    | 7.0     |
  | UX writing (same words in all) | 7.5    | 7.5    | 7.5     |
  | Trust and accessibility        | 8.0    | 6.5    | 7.5     |

  B came last on every seat: on a phone a decorative shape covered a
  heading and a sentence (P1), and colour had no fixed job. The judges
  agreed on the way forward: C's type and discipline with A's hero.

- **Blind panel, round 2** (new judges; A, C and D under new letters):

  | Seat                           | A Tide | C Folio | D Estuary |
  | ------------------------------ | ------ | ------- | --------- |
  | Awwwards jury (panel scale)    | 7.35   | 7.35    | 7.90      |
  | Awwwards' own scale (estimate) | 6.32   | 6.53    | 6.70      |
  | UI and visual design           | 7.0    | 7.5     | 8.0       |
  | UX and flow                    | 7.0    | 6.5     | 8.0       |
  | UX writing                     | 7.0    | 6.5     | 8.0       |
  | Trust and accessibility        | 6.5    | 6.0     | 8.0       |

  D is first on every seat. **No direction has reached 8.5, so nothing
  here passes the gate**, and the gate is for product pages in any case:
  it applies to each page of `apps/web` when it is rebuilt in the chosen
  direction.

- **Founder's first reaction to D (2026-11-23):** the hero has too much
  in it; it should be clean and have one goal. Changed the same day: D's
  hero is now the headline, one line, one labelled search with its button
  and one large photograph. The need chips and the experts follow it. The
  header keeps its links and loses its second "Find an expert" button, so
  the first screen has one action. **Not judged again**: the scores above
  are for the busier hero.
- **A hero film in place of the still (founder, 2026-11-23).** He asked for
  a video like the one on today's homepage. Today's is 131 seconds and
  35 MB, cut from clips in very different light, and three of its scenes
  (a woman in distress, a fairground ride, a product shot) do not belong on
  a calm first screen. The lab has a new cut: six clips from Pexels in one
  soft, warm light (an expert guiding a woman, pregnancy, a newborn, a
  video consultation, midlife, friends), 22.8 seconds, a seamless loop,
  2.0 MB as MP4 and 1.7 MB as WebM at 1280 by 720, silent. Phones and
  reduced motion get the poster only and never download it, and it has a
  pause button because it moves for longer than five seconds. Credits are
  in `apps/poc/public/brand-lab/film/credits.json`. **Not done:** it is
  not in the media library or on the media host, it is not on the live
  homepage, the cut for production should be made at 1920 wide, and no
  judge has seen it.
- **Founder's second reaction, and direction E (2026-11-23).** A to D need
  more character; a design that leans on a typeface "looks a little bit AI
  slop"; "even the OURA ring is more fun to read"; use Anthropic's
  frontend-design skill; no "rainbow or funfair". The skill's list of marks
  of a generated page matched A to D closely (cream page with a serif
  display, one italic phrase, labels above headings, numbered markers, an
  arrow on every link). Direction E, "In her words", is built from what
  women ask: the film fills the first screen with one question and one
  action, and the question changes with the film, clip by clip; need-first
  browsing is eight questions; experts are introduced by their own words;
  colour is two flat fields, the brand's teal and coral. A first attempt
  with a sunrise gradient and five tints was dropped before it was shown.
  **The blind judges had preferred the type-led direction; the founder's
  taste decides, and E has not been judged.**
- **What stands between D and 8.5** (the judges' lists, merged): a hero
  photograph with real scale, graded like the portraits; the real pay step
  (card form, consent, promo code, tax number); a fuller profile with a
  registration block that says who checked and when; a priced expert higher
  on a phone; one hairline colour and three type voices; a few lines of
  copy; the company's number and address in the footer and a seller and VAT
  line in the summary (facts the founder supplies).
- **A finding for the live homepage (HOME-13, P2, assigned to D3.2).** Three
  judges, each alone, flagged the advisor quote on today's homepage: it
  reads as a treatment claim, in clinical words, at display size. Proposed:
  a plain statement of what advisors do, her role as "Advisor to Eleva",
  and counsel reads the final wording.
- **Not proven.**
  - Judges saw stills. Motion, hover, focus order, keyboard use and screen
    readers were not judged. Contrast was calculated for the palettes and
    estimated by judges from JPEG pixels.
  - The playground pages use fictional experts, times and prices, and
    their forms are not wired. The card step, thank-you page, empty and
    error states and the no-photo expert card are not in the lab.
  - Scores of A and C fell between rounds beside a stronger neighbour, so
    a score is comparable only within its round.
  - No member has seen any direction. The brand seat's suggested five-second
    test with women aged 28 to 55 has not been run.
  - Portuguese and Spanish were not set in any direction; long words in a
    serif headline at 390px are untested.
  - Newsreader, Bricolage Grotesque and Figtree are self-hosted in the
    playground only (SIL Open Font Licence 1.1); nothing was added to
    `@eleva/ui`.
- Owner: founder (the choice), Track E thread (the build).
- Related: `design-audit/brand-directions.md`, `design-audit/judges-panel.md`,
  `design-audit/plan.json` (D8.1), `apps/poc/src/app/brand-lab/`.
- Next review: when the founder has chosen.
- **Blind panel, rounds 3 and 4 (D beside E), same day.** The founder asked
  what the panel thinks of E. Five new judges per round, neutral letters,
  with machine measurements and the page's words as text. Three judging
  criteria were first changed to match his decisions (hero with one goal,
  needs or search straight after it, no required display size) in
  `01-homepage` and `15-brand-art-direction`.

  | Seat                           | R3: D | R3: E | R4: D | R4: E, second pass |
  | ------------------------------ | ----- | ----- | ----- | ------------------ |
  | Awwwards jury (panel scale)    | 7.90  | 7.75  | 7.90  | 8.15               |
  | Awwwards' own scale (estimate) | 6.83  | 6.86  | 6.65  | 6.84               |
  | UI and visual design           | 8.0   | 7.5   | 8.0   | 7.5                |
  | UX and flow                    | 8.0   | 7.0   | 7.5   | 8.0                |
  | UX writing                     | 7.5   | 8.0   | 7.5   | 8.0                |
  | Compliance and accessibility   | 7.5   | 6.5   | 7.5   | 8.0                |

  Round 3 found two blocking faults in E's hero (the button changed its
  destination with the film; white text crossed bright film) and a weak
  page below it. E was revised between the rounds: a fixed action, words
  on a panel, three equal expert cards with price and registration, steps
  that show the product, a coral closing block, and a keyboard-operable
  picker on the booking path (shared with D). After round 4, four of five
  judges would build on E. All ten said E meets the founder's three taste
  rules and D does not. **Nothing has reached 8.5.**

- **Open after round 4:** one treatment for expert portraits (the founder
  has ruled out black and white), a visual element of its own for the middle
  of the page, the company's legal details, the film licence for
  first-person health questions beside faces, and the tax and payment
  wording. The list is in `brand-directions.md`. Fixes applied after round 4
  are not judged.
- **Not claimed:** "nobody pays to appear here". The live site has a paid
  "Top Expert" plan, so the listing line only says how the three shown were
  chosen. Advisors' institutions and the €50 to €70 range shown in the lab
  are unconfirmed.
- **Founder, 2026-11-23, on E after rounds 3 and 4:** "I think we are in a
  right direction... keep going?" E is the working direction for the public
  site. It is not yet a signed-off brand: no page has passed the panel.
- **Round 5 (E alone, third pass, new judges):** Awwwards seat 8.25 (own
  scale 6.63), UI 7.5, UX 8.0, writing 8.0, compliance and accessibility
  8.0. Before the round every portrait was cut out and set on one sand
  field at one face size (the founder had ruled out black and white), and a
  row of professions was added under the questions. The scores have
  levelled off near 8.0. What is left is stock film and portraits, a visual
  element of Eleva's own for the middle of the page, facts only the founder
  has, and states a static page cannot show.
- **Recommendation recorded:** stop polishing the playground and build the
  real homepage in `apps/web` (D3.1) in this direction, where the remaining
  findings can be closed and the GDPR and security seats can run.
- **A product requirement this raises (not built):** the portrait rule needs
  a background-removal step for expert photographs and upload guidance (head
  and shoulders, room above the head). That belongs to the platform track.

### 2026-12-07: Public-site hardening: CSP nonce is an accepted risk; BotID production checklist (active)

- Owner: engineering. Source: a blind security and privacy review of `apps/web`.
- **Shipped in this change:** the booking return keeps no contact details and
  no Stripe client secret in `sessionStorage` (the paid `POST /bookings/confirm`
  returns the guest's own contact to the reservation-token holder, only on the
  confirmation itself or within 30 minutes of payment; a failed redirect asks
  `POST /payments/checkout-session` for the open session again, dropping a
  promotion code that no longer applies and ending the hold only on a 404 or
  a hold/slot code).
  The reservation token stays: it is the hold's only guest credential and dies
  with the hold. `ConsentGate` fails closed (same backend decision as the
  banner; only `NEXT_PUBLIC_ELEVA_CONSENT_GATE_BYPASS=1` outside production
  skips it) and names the provider; the Beehiiv iframe is sandboxed. The
  banner and dialog link the cookie policy and privacy notice. CSP gains
  `default-src 'self'`, `object-src 'none'` and, on Vercel production builds,
  `upgrade-insecure-requests`. Every Next app sets `poweredByHeader: false`.
- **CSP nonce: not adopted; `script-src 'unsafe-inline'` is an accepted risk.**
  Next.js 16 applies a nonce only to dynamically rendered pages (it reads it
  from the request CSP at render time; static and ISR HTML has no nonce, so a
  nonce CSP would block its inline bootstrap scripts). A `next build` of
  `apps/web` on 2026-12-07 shows every marketing route as dynamic (ƒ) today,
  only because the root layout's `ConsentShell` reads `cookies()`. Making the
  marketing pages static is the intended direction, and a nonce would lock
  them dynamic; the nonce would also have to reach next-themes, c15t and every
  other inline script in every app that shares this CSP, with no browser
  proof in this change. Mitigations in place: a host allowlist on
  `script-src`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors
'none'`, no `'unsafe-eval'` outside dev. **Follow-up:** (1) take
  `cookies()` out of the root layout so marketing pages prerender (consent
  language from the route locale instead); (2) then add a nonce CSP from
  `proxy.ts` only on the signed-in zones (`apps/app`, `apps/expert`,
  `apps/team`, `apps/account`, `apps/admin`), which are dynamic anyway, and
  keep `'unsafe-inline'` plus `experimental.sri` (external chunks only) on
  prerendered marketing pages. Review when (1) ships.
- **BotID stays `off` in production.** What has to be true to turn it on:
  - `elevacare-web`: `NEXT_PUBLIC_BOTID_SAME_ORIGIN_API=true` and
    `NEXT_PUBLIC_API_URL` set (rebuild), so the funnel calls
    `eleva.care/api/*` (BotID 1.5.11 never signs cross-origin requests).
  - `elevacare-api`: `BOTID_MODE=monitor`, later `enforce`;
    `BOTID_EXTRA_ALLOWED_HOSTS=eleva.care` (staging: `dev.eleva.care`).
  - BotID Deep Analysis on for both projects (Firewall → Bot Management;
    Enterprise team), because every funnel route checks `deepAnalysis` and the
    client and server levels must match.
  - The client `protect` list must name every enforceable route the funnel
    calls. This change adds the missing `bookings/hold/extend` (under
    `enforce` every hold extension would have been blocked) and a test that
    holds the list to the API's `enforceable: true` routes.
  - **Open gap before `enforce`:** `POST /sessions/{bookingId}/join` is
    enforceable, but the guest and member join pages in `apps/app` (and the
    expert join in `apps/expert`) call `api.eleva.care` cross-origin with no
    BotID client, so `enforce` would block every join. Before `enforce`, either
    give those zones a same-origin rewrite plus `initBotId`, or make the join
    route monitor-only (its signed grant already authenticates the caller).
  - **Staging proof still owed** (`operator-tasks/botid-staging-validation.md`):
    two networks give two rate-limit keys that match Vercel's forwarded IP;
    real bookings log `isBot: false` and a scripted POST logs `isBot: true`
    in `monitor`, then gets `403` in `enforce` while real bookings pass. Only
    then a separate production PR.
- Related: AUD-017 entry (2026-10-06), `packages/observability/src/csp.ts`,
  `apps/api/src/lib/bot-protection.ts`, `apps/web/src/lib/funnel-return.ts`.

### 2026-12-07: Eleva's DPO is its external accountant (active)

- Owner: founder. Replaces the external DPO service decided on 2026-10-29.
- **Who:** Eleva's external accountant, who also handles its legal and
  financial matters, under a written service contract at no fee (GDPR
  art. 37(6)). Portugal needs no certification (Lei 58/2019 art. 9). The
  person is named in the signed letter and in the CNPD communication, not
  in this public repository.
- **Why it can work:** the founder decides purposes and means and cannot be
  the DPO (WP243 §3.5); an outside accountant is not one of the conflicting
  roles.
- **Guardrails** (`legal/dpo-appointment.md` §4): as DPO, they do not assess
  their own accounting processing (the founder reviews it against
  `standards/law-and-privacy.md`); they do not represent Eleva against data
  subjects or the CNPD in a data-protection dispute; they see health data
  only when a task needs it. The accounting engagement has its own art. 28
  terms.
- **Still to do:** sign the appointment letter (Portuguese text), publish
  the contact as `privacy@eleva.care`, communicate the DPO to the CNPD.
- The roadmap's DPO (P-), counsel (C-) and accountant (A-) questions go to
  the same person; anything that needs a lawyer stays marked so.

### 2026-12-07: No paid security or legal review before launch; Eleva's own gold standard (active)

- Owner: founder. "We are a small application in development and beta
  testing ... I do not need to pay anyone anything for now."
- **Replaces F-14's shortlist** of penetration testers and DPO services
  (#489), which is removed.
- **`docs/eleva-v3/standards/`** is the bar instead, built only from free,
  public sources: `security.md` (122 controls on OWASP ASVS 5.0, the API
  Security Top 10 2023 and the Top 10:2025, each with a free check and a
  CI / before launch / quarterly self-test plan) and `law-and-privacy.md`
  (about 60 obligations from the GDPR, Lei 58/2019, Lei 41/2004, EDPB and
  CNPD guidance, the EU AI Act, ERS rules, consumer and platform law,
  payments and tax, accessibility and NIS2, each with a self-check). It is
  not legal advice; `[Lawyer]` and `[Unverified]` items stay listed.
- **A council reviews against it**: five seats (security, privacy, health
  sector, consumer and platform, accessibility and copy), each item scored
  2/1/0, a seat passing at 8.5 of 10 with no `Must` item at 0, before launch
  and then quarterly. Nobody is paid.
- **Phase 13 and Phase 15** gate on the free self-test against
  `standards/security.md` instead of a paid penetration test.
- **DPO:** likely required once health data is a core activity; it may be
  someone inside the company at no cost, but not the founder (WP243). The
  choice is the founder's; `legal/dpo-appointment.md` is updated then.
- **Found, to verify:** NIS2 does not apply below medium size; the EU AI
  Act's transparency duties for AI-generated text apply before the AI
  session summary is switched on (off today).
- Related: `standards/README.md`, `execution-plan/remaining-roadmap.md` F-14.

### 2026-12-07: Founder answers F-03; F-02 and F-14 move (active)

- Owner: founder.
- **F-03: one staff role decides alone.** A staff member with the review
  permission decides a licence or a clinic's verification without a second
  person. Two-person approval (12.14) applies to money only: large refunds
  and held payouts (12.16). 12.12 keeps one table of who may do what.
- **F-02:** engineering may read the MVP with the values in
  `eleva-care-app`'s environment, read only. The local copy's database
  password is out of date, so 14.3 waits for a fresh pull of those values.
  Nothing was written to the MVP; the live Clerk key was not used.
- **F-14:** a sourced shortlist of EU penetration testers and DPO services,
  with questions to ask and estimated budgets, is in
  `operator-tasks/pentest-and-dpo-shortlist.md`. The choice is the founder's.
- Related: `execution-plan/remaining-roadmap.md` section 4.

### 2026-12-07: Database tests run on a Postgres inside CI; Neon only for database changes (13.25b) (active)

- Owner: founder (engineering). Second part of 13.25, after the baseline
  (13.25a). The founder keeps one Neon project (2026-12-06), so the
  allowance production shares is protected here instead.
- **`db-local` (new workflow)** runs every pull request's database tests on
  Postgres 17 inside the CI machine: the baseline, then `db:migrate` and the
  policies, then the same RLS, class and integration suites as
  `neon-branch-migrate-and-rls`. The app's role is `neondb_owner` with the
  rights it has on Neon (not a superuser; bypasses row-level security).
- **Neon's driver reaches it through Neon's local proxy**
  (`ghcr.io/timowilhelm/local-neon-http-proxy`, pinned by digest), one per
  database. Neon's docs name it for local use of the serverless driver.
  `packages/db/src/neon-local.ts` sends only the hosts in
  `NEON_LOCAL_PROXY_HOSTS` there; unset, nothing changes, and it never acts
  on Vercel's production.
- **`neon-branch-migrate-and-rls` keeps its name and stays required**, but
  creates a Neon branch only when the pull request changes the database:
  `packages/db/src/{migrations,rls,schema,migrate}/`, `packages/db/scripts/`
  or these two workflows. Otherwise it passes at once and says why.
- Not yet: `db-local` as a required check (after it has passed on a few pull
  requests), and the seeded e2e with the apps signed in (13.25c).
- Related: `.github/workflows/db-local.yml`, `.github/workflows/neon-branch.yml`.

### 2026-12-06: An empty database starts from a baseline (13.25a) (active)

- Owner: founder (engineering). First part of 13.25 (a seeded database for
  e2e in CI).
- **Found:** the migrations cannot build a database from nothing. `0003`
  drops a constraint that `0002` created under another name, and running
  them on an empty database stops there. Production, its branches and every
  CI branch never noticed: they all descend from a database that already had
  the schema. The files cannot be corrected, because a migration is recorded
  by the hash of its text and an edited file would run again on production.
- **Decided:** an empty database is built from a baseline. `pnpm --filter
@eleva/db db:baseline` (and `db:baseline:audit`) loads
  `src/migrations/baseline/{main,audit}.sql`, the schema of production at
  `0079` (audit at `0000`), and records the journal rows of every migration up
  to it, in one transaction; `db:migrate` then adds what came after. It
  refuses a database that already has tables.
- The snapshot is schema only: no rows, owners or grants, and not Neon's own
  `neon_auth` schema (unused by the code). `scripts/baseline-snapshot.sh`
  moves it forward; nobody edits it by hand.
- **Checked on 2026-12-06** on an empty local Postgres 17: both databases
  build, nothing is pending after them, and the result has production's 68
  tables, 85 policies and 55 tables with row-level security.
- Not yet: running it through Neon's driver against a local proxy (13.25b,
  with the CI job), and the seed for e2e.
- Related: `packages/db/src/migrate/baseline.ts`.

### 2026-12-06: Founder answers F-01, F-05 and F-07; O-1 done (active)

- Owner: founder.
- **F-01: live invoicing opens before launch.** Platform-fee invoices are a
  launch gate. The path is the one already written down: TOConline
  previous-API FT header, lines, finalize, Comunicar AT, then the v1 Recibo
  and the email. `issueInvoice()` stays closed until that path is wired and
  the accountant signs it; the AUD-007 waiver (payouts without an invoice)
  ends at launch. Phase 15 keeps invoicing in its acceptance.
- **F-05: who is paid for a clinic's booking.** The clinic's Stripe account
  is paid when a member books one of its experts. The commission is 0% only
  for bookings made through the clinic's own page; elsewhere the usual
  commission applies. 11.13 and 11.17 build on this.
- **F-07: who manages a clinic's admins.** The owner and the clinic's admins
  may invite or remove admins. Nobody may remove the owner. 11.10 builds on
  this (the roadmap had assumed the owner only).
- **O-1 done.** Migration `0079` was not on production: a staff decision on
  a clinic's verification saved, and its notice failed. It was applied on
  2026-12-06 after a restore branch; the notification check now has the
  `clinic.*` kinds and the journal has 83 rows.
- Still open with the founder: F-02 (the MVP database role), F-03 (staff
  roles and a second approver), F-14 (penetration test, DPO provider).
- Related: `execution-plan/remaining-roadmap.md` section 4.

### 2026-12-06: Before launch, the tick runs every six hours (13.36) (active)

- Owner: founder. Decided on 2026-12-06, when December's database
  allowance stood at 35 of 100 compute-hours after six days.
- **The tick is now `/workflows/tick/six-hourly`, at 00:00, 06:00, 12:00
  and 18:00 UTC** (`apps/api/vercel.json`, `@eleva/config/background-jobs`).
  Its twelve jobs, their period and their grace follow it. Production's
  database wakes about four times a day for it instead of 24: roughly 3
  to 4 compute-hours a month instead of 15.
- **What a person waits for does not wait for it.** Holds, published
  events and video removals were already started when created (13.35).
  **A request to book now starts its own expiry at its deadline**
  (`POST /bookings/confirm`). When Stripe's webhook confirms instead of
  the browser, the tick is still the only start: such a request may lapse
  up to six hours late. That is accepted before launch.
- **What waits longer:** the audit drainer (audit rows reach the audit
  store within six hours), follow-up digests, the room and attendance
  sweeps, seat syncs, invoicing retries, and the last step of every retry
  ladder (after about an hour of failures, the next try is the tick).
- QStash's payout jobs keep their own schedule (every two hours) and are
  not part of this decision.
- Before launch: decide whether to go back to hourly (one line in
  `TICK_SCHEDULES`), with real traffic and a paid plan in view.
- Related: #474 (13.35), #482, `apps/api/src/lib/run-job-at.ts`

### 2026-11-23: A production change runs only on an approval the owner signed and pushed (15.2) (active)

- Problem: the cutover changes production one step at a time (Vercel
  variables, Stripe's live webhook, the queue's schedules, DNS). ADR-019
  asks for one approval for each of those steps. An approval given in a
  chat cannot be checked afterwards, and the one asking for it can
  misread it.
- Change (Phase 15.2): `scripts/cutover-gate.mjs`. A step goes through
  today's cutover log
  (`docs/eleva-v3/operator-tasks/cutover-log-YYYY-MM-DD.md`, one file per
  UTC day) in three lines:
  - `pnpm cutover:gate propose <step> -- <command...>` writes
    `<step> | proposed | <time> | <command>`; the operator commits it;
  - the owner adds `<step> | approved | @rodrigobarona | <time>` below
    it, in a commit they sign and push;
  - `pnpm cutover:gate <step> -- <command...>` runs the command and
    writes `started`, then `executed` or `failed`.
- **What the gate asks before it runs anything.** The command is, word
  for word, the one proposed above the approval, and that proposal was
  committed before the approval and not changed since. The commit that
  wrote the approval line is on GitHub, authored and committed by the
  owner's account, signed with a key registered on it (GitHub's reason
  must be `valid`), and less than four hours old. The `gh` login on the
  machine cannot add a signing key to the account.
- **An approval says yes to a command, not to a step number.** The plan
  has the operator print the command and wait. Then the owner approves
  what a chat showed, and the gate would run whatever came after the
  step's name. So the command is written to the file first and the owner
  approves what they read there.
- **A commit GitHub makes in the owner's name is refused.** A commit
  written on github.com, and every squash merge on `main`, names the
  owner as author and is made and signed by GitHub. An agent working
  with the owner's GitHub login can produce one, so it cannot be what
  separates the owner's approval from the operator's reading of a chat.
  The cost: an approval cannot be given from github.com on a phone. The
  owner needs a signing key that the operator cannot use without them.
  This machine has no signing key today.
- **The commit is the approval, not the text.** The gate asks git which
  commit wrote the line (`git blame`, without its search for moved or
  copied text), so a later commit to the file changes nothing, an
  approval edited after it was committed no longer counts, a line copied
  from elsewhere is the copier's, and a log moved onto today's name is
  refused because its lines were committed under another name. A fresh
  time typed into the line does not make an old commit fresh, and
  neither does a rebase by someone else. A clone with part of the
  history is refused, because there git names the newest commit as the
  writer of every line.
- **One approval, one run.** `started` is written before the command,
  with the commit that approved it; `executed` or `failed` (with the
  exit code or the signal) after it. Any of the three uses the approval
  up. Those lines are not committed until the operator commits them, so
  the gate also notes inside `.git` that the approval was used: `git
stash`, `reset` and `clean` do not reach it, and every worktree of the
  clone sees it. If the log cannot be written, nothing runs and the
  approval is still good.
- What the command printed goes to
  `docs/eleva-v3/operator-tasks/cutover-evidence/`, which git ignores,
  in files only the operator's user can read: output can hold secrets.
  The gate refuses a command that looks like it carries a secret on its
  command line, since the command is written to the log. That is a net
  for the common shapes, not a proof.
- Where this departs from the plan's text, or adds to it: the
  `proposed`, `started` and `failed` lines; the command must match the
  proposal; the maker of the commit must be the owner (the plan names
  the author only); the login's scopes are looked at; of several
  approval lines for one step the last is read; the step's name may end
  in a letter (`B.9r`); the command runs from the repository root,
  without a shell, with its output through a pipe and kept outside git;
  refused as well are a command with a line break or a likely secret, a
  commit dated after now, a clone with part of the history, a log moved
  from another day, and "GitHub could not be asked"; cutover logs are
  left out of the commit hook's formatting.
- Proof: 45 tests (`scripts/cutover-gate.test.mjs`, run in CI with the
  other script tests). Missing, stale and foreign approvals each have
  their cases. Six tests run the command itself in scratch repositories
  with a stand-in for `gh`. Sixteen ways of breaking the gate were tried
  by hand and each fails a test.
- **A fault the tests found:** run through a path with a symbolic link
  in it, the script did nothing and exited 0, which would have read as a
  step that ran. It now knows itself by its real path.
- Review: two independent reviewers, one after the other. The first
  scored 7 correctness, 6 security, 7 tests, 7.5 write-up, with one
  blocker (the GitHub-made commit). The second scored 7.5, 7, 7.5, 8 and
  showed four ways to run without a fresh approval (a stash and a
  shifted line, a clean, a moved log, a second worktree) and that an
  approval named no command. All of it is answered here; this version
  has not been scored.
- **Not proven, and the first thing to try:** nothing here has asked the
  real GitHub. That a signed commit of the owner answers `committer` =
  the owner and reason `valid`, that a commit made on github.com answers
  `web-flow`, and what a file written through GitHub's API with the
  owner's token answers, are read from GitHub's documented behaviour and
  from this repository's own merges, not from a call. The trial in the
  catalog (one signed approval, one written through github.com) settles
  it, and is to be done before the day. It has not gated a real command
  either: the scripts it will wrap are 15.3.
- Known limits. The gate trusts the `gh` and `git` on the operator's
  machine: it keeps an operator who means well from running on a misread
  or stale approval, not one who edits the script. It is as strong as
  the owner's signing key is out of the operator's reach. A token of the
  kind that lists no scopes cannot be checked for the right to add keys.
  The note that an approval was used is in one clone; another clone
  learns it from the committed log. It reads the log of the current UTC
  day only. A tool that asks a question only on a terminal will not ask
  it under the gate. A command that exits with 2 looks like a refusal by
  its exit code; the log tells them apart.
- Operator, before the cutover: the signing key; `commit.gpgsign true`
  and a verified email in the owner's clone; the trial above.
- Owner: engineering (the gate); the founder (every approval line)
- Related: ADR-019; `execution-plan/phases/15-launch-cutover.md`
  (section B of the prompt); `operator-tasks/scripts-catalog.md`

### 2026-11-23: The public site gets its own track, a full rethink and a seven-seat panel (active)

- **Decision (founder, 2026-11-23):** the public site (homepage, expert
  explorer and profile, checkout, marketing, landing and content pages) is
  its own track, Track E, worked in its own thread and worktree. Every design
  choice on it is open: "ALL design changes are possible. From the brand
  colors to the website, image, ALL, rethink all." The voice stays. The logo
  stays unless the founder asks for a new one (the founder named colours,
  the website and images; the logo is this entry's reading, to be confirmed).
- **Scope split.** Track E owns D3.1 to D3.4, D2.3, D2.4, D6.1, checkout and
  thank-you polish, and the content pages. Track D keeps the signed-in
  product (D2.5, D4, D5, D7.6 to D7.8). Recorded in
  `execution-plan/remaining-roadmap.md` section 5. A change to a shared
  package that would alter a dashboard is agreed in the pull request first.
- **Research saved (no product code in this change).** A six-seat panel
  searched Mobbin and Awwwards:
  - 119 new Mobbin reference entries in `_context/mobbin/library/`: homepage (14),
    explorer (8), profile (10), booking funnel (19), marketing pages (11),
    trust and legal (16), and two new surfaces, `14-content-pages` (17) and
    `15-brand-art-direction` (24).
  - 23 Awwwards-recognised sites in `_context/awwwards/library/`, each with
    screenshots of the live site and, for Sites of the Day, the jury scores
    Awwwards published. `_context/awwwards/evaluation.md` records how the
    Awwwards jury scores, with a source beside every fact.
  - 16 new findings: BRAND-01 to BRAND-07, HOME-12, DISC-10, PROF-15,
    BOOK-22 to BOOK-25, TRUST-17. Each is assigned to a slice in
    `design-audit/plan.json`, which gains Phase 8 (D8.1 a brand direction,
    D8.2 checkout on a phone, D8.3 content pages).
  - `design-audit/brand-directions.md`: three brand directions with
    palettes, type, imagery and calculated contrast. **Proposed, not
    chosen.** The founder chooses after seeing them on real pages (D8.1).
  - `design-audit/voice-notes.md`: ten writing rules with a before and after.
    Some "after" lines carry facts nobody has confirmed (how often the
    newsletter goes out, a reply time, a fee example in euros); each is
    marked and must be true before it ships.
- **The panel for the public site** is `design-audit/judges-panel.md`: seven
  blind seats (Awwwards jury, UI, UX, UX writing, GDPR, compliance and
  accessibility, security), each 8.5 or more to pass. The Awwwards seat uses
  Awwwards' four parameters and weights (design 40%, usability 30%,
  creativity 20%, content 10%).
- **One choice to confirm with the founder.** The Sites of the Day in the
  library scored 7.11 to 7.73 on Awwwards' own scale, and an Honorable
  Mention needs 6.5. An 8.5 on that scale is above every winner we saved. So
  the Awwwards seat gives two numbers: one on the panel's scale (8.5 means
  "stands beside the saved references"), which is the gate, and an honest
  estimate on Awwwards' scale, which is recorded and is not a gate.
- **Not proven, and limits.**
  - Nothing was built or captured, so no judge has scored anything yet.
  - Awards, dates and scores were copied from Awwwards pages on 2026-11-23.
    Sixteen of the 23 sites are Honorable Mentions, which publish no scores.
    Two entries (11 and 23) were awarded for an earlier design than the one
    captured; five have changed their hero since the award. Each entry says so.
  - No well-known women's health brand has an Awwwards award in the listings
    searched, and Mobbin has no menopause, pelvic health or midwifery site.
    Those references are structural.
  - Twenty-one of the 24 brand references were checked from Mobbin's
    previews, three at full size.
  - The content pages have references and criteria but no captures or
    findings yet.
  - The checklists in `judges-panel.md` name EU laws and WCAG criteria as
    review prompts. They are not legal advice and no lawyer has read them.
  - Reference screenshots belong to their owners. **Founder, 2026-11-23:
    keep them in a private library shared across projects.** Done the same
    day: `rodrigobarona/design-references` (private) holds every reference
    from this repository, 401 catalogued entries. The 200 screenshots added
    by this change were taken out of it before merge and live only there;
    the notes and links stay here, and the audit page reads images from
    `_context/design-references` when the library is linked. Screenshots
    committed to `main` before that date are still public here, and stay in
    its history whatever is done next; removing them from the working tree
    is the founder's call, because the other tracks save references the
    same way.
- Owner: founder (direction, brand choice), Track E thread (work).
- Related: `design-audit/judges-panel.md`, `design-audit/brand-directions.md`,
  `design-audit/voice-notes.md`, `design-audit/plan.json` (Phase 8),
  `execution-plan/remaining-roadmap.md` (section 5).
- Next review: when the founder has chosen a brand direction (D8.1).

### 2026-12-02: Signing in with Google asks once; only a calendar connection asks for consent and offline access (active)

- Why: the founder's rule is that a member signs in with Google without
  being asked for calendar access, and calendar access is asked only from
  an expert's "connect calendar" step. The scopes already followed it. The
  consent screen did not: the Google provider carried `prompt: "consent"`
  and `accessType: "offline"`, which Better Auth sends on every Google
  flow. A member met Google's consent screen at each sign-in, and Eleva
  kept a refresh token for everyone who signed in with Google, with no use
  for it.
- Change: the provider has neither option. The calendar connection sends
  both itself, as `additionalParams` on `linkSocial`
  (`CALENDAR_OAUTH_PARAMS` in `@eleva/auth/client`, beside the scopes).
  Better Auth 1.7 documents per-request parameters for this case. What an
  expert sees when connecting a calendar is the same as before.
- What follows:
  - Sign-in: Google shows consent the first time only. No `prompt` is
    sent, so a person with one Google session is not shown the account
    chooser either. `prompt: "select_account"` on the provider would always
    show it; not chosen, as the shortest path is Google's default.
  - Fewer tokens held: a new sign-in stores an access token that lasts
    about an hour and no refresh token. Refresh tokens stored before this
    change stay until the account is disconnected or deleted.
  - An expert who signs in with the Google account whose calendar is
    connected keeps the connection. Better Auth leaves a stored refresh
    token alone when a sign-in brings none (`handleOAuthUserInfo` drops
    undefined token fields), and the sign-in sends
    `include_granted_scopes=true`, so the fresh access token still covers
    the calendar.
  - Adding Google as a way to sign in from the account's Security page
    sends no extra parameters, so it shows no consent screen after the
    first time.
- Proof: `packages/auth/src/server/auth-google.memory.test.ts` drives the
  real configuration and reads the address a browser is sent to, for
  sign-in, the calendar connection, the Security page link and Outlook.
  Two of its nine tests fail on the configuration before this change.
- Not proven: a round trip through Google itself (the consent screen as a
  person sees it; a stored refresh token still working after a later
  sign-in). The steps are in `operator-tasks/google-oauth-setup.md`, steps
  6 and 7, for `dev.eleva.care`.
- Supersedes: the provider line in the copy-paste prompt of
  `execution-plan/phases/02-better-auth-foundation.md`, which still shows
  both options on the provider. The phase file is left as written.
- Owner: engineering
- Reference: `packages/auth/src/server/auth.ts` (`socialProviders`),
  `packages/auth/src/client.ts`,
  `apps/expert/src/app/expert/[orgSlug]/calendars/calendar-manager.tsx`

### 2026-12-02: The MVP runs Clerk; the migration reads the real MVP, not the snapshot (F-02, in part) (active)

- Decision (founder, 2026-12-02): the MVP in production uses Clerk. A move
  to WorkOS was planned and then dropped, and v3 uses Better Auth (ADR-017).
  Three things that are not to be mixed: the MVP is Clerk, v3 is Better
  Auth, and the copy in `_context/clone-repo/eleva-care-app` is the dropped
  WorkOS version.
- Evidence, read on 2026-12-02 without changing anything: the site at
  `eleva.care` serves a Clerk live key; Clerk's production instance has
  `eleva.care` as its primary domain and had active users that month;
  `main` of `eleva-care-app` depends on `@clerk/nextjs`, and its schema is
  keyed on `clerkUserId`.
- What changes: the snapshot is not the source for Phase 14. Two of
  ADR-019's constraints describe the dropped version and not production
  (`needs-review` for those two, the rest of the ADR stands): "passwords
  cannot be exported", and "records sit in a vault that must be decrypted
  before the provider is cancelled". In production the MVP encrypts session
  notes itself with a key from its environment, so 14.15 needs that key
  from the operator and waits on no provider.
- Recorded in `execution-plan/remaining-roadmap.md`: section 3 (answered),
  F-02 (narrowed), section 8 under Phase 14 (people, sign-in, roles, Google
  ids, notes, the tables that differ), section 12, and the risk table of
  `execution-plan/README.md`.
- New question for the founder, F-17: the MVP sells session packs, used up
  with a promotion code, and v3 has no packs. v3 also refuses a promotion
  code that covers the whole price.
- Still open, and the founder's (F-02): who grants a read-only role on the
  MVP's database, and Clerk's user export. The export must carry the
  Google ids and the role in each person's public metadata, because roles
  are not in the database.
- Not done here: the Phase 14 file and ADR-019 still describe the dropped
  version as the source. They are corrected with the inventory (14.3),
  before any mapper is written.
- Left out on purpose: Clerk's application and instance identifiers. The
  operator has them; this repository is public.
- Owner: founder (decision, access) + engineering (plan)
- Reference: `execution-plan/remaining-roadmap.md`,
  `execution-plan/phases/14-mvp-migration.md`,
  `adrs/ADR-019-mvp-migration-and-cutover.md`

### 2026-12-02: v3 keeps its own Google Cloud project; Google's review of calendar access is open (active)

- Founder, 2026-12-02: Eleva has two Google Cloud projects, kept apart. The
  MVP's holds the client that Clerk uses. v3's own holds the Better Auth
  client, and its review by Google is open. Follows the two entries of
  2026-11-16 (narrower Google access; verification prep), whose "not yet"
  for the submission is now done: it was sent on 2026-11-16.
- Why they stay apart: Google reviews one list of scopes per project, and
  the MVP's declares broad calendar scopes that v3 neither needs nor could
  justify; a permission given to one client counts for every client in the
  same project, so a shared project would hand v3 what people granted the
  MVP; and the cap of 100 users for an unverified app is counted over a
  project's life and cannot be reset.
- Tracked as O-15 in `execution-plan/remaining-roadmap.md`. The steps
  (while the review is open, at the cutover, when the MVP retires) are in
  `operator-tasks/google-oauth-setup.md`.
- When the MVP retires: its Google client is deleted, then its project.
  Nothing is carried into v3.
- Owner: founder (Google Cloud console) + engineering (guide)
- Reference: `operator-tasks/google-oauth-setup.md`,
  `packages/auth/src/client.ts` (`CALENDAR_OAUTH_SCOPES`)

### 2026-11-23: The roadmap after a night of seven slices, and a database over its allowance, production included (active)

- `execution-plan/remaining-roadmap.md` is updated to `main` at `3a4bec75`.
  Merged since the review of 2026-11-21: 13.2 (#456), 13.3 (#457), 12.5
  (#458), 11.7 (#459), 13.28 (#460), 13.4 (#461), 12.6 (#462). The
  review's findings 1 to 4 and 7 are fixed. Eight slices are open and
  wait to merge: 12.7 (#463), 14.2 (#465), 13.34 (#466), 13.18 (#467),
  13.10 (#468), 13.13 (#469), 13.5 (#470), 14.22 (#471).
- **The database is over its monthly allowance, and production is on
  it.** One Neon project on the free plan holds production, development
  and the pull-request branches. Since about 02:45 UTC on 2026-11-23
  every branch answers "exceeded the quota": production reads that are
  not cached fail with a 500, nothing local that needs a database runs,
  and every pull request's database job fails, so nothing merges until
  the plan is changed or the new period begins on 1 December (O-2).
- **This entry first said production reads worked. They did not.** The
  read used to check was one the API answers from its cache. An uncached
  read and production's logs showed the failure; lesson 21 is rewritten
  around that.
- **The cause was measured afterwards** (Neon's API and production's
  logs, read only): production's own branch used 92.6 of the 110.5
  compute-hours of the period, because the job that runs every minute
  keeps its compute awake: sixteen days around the clock since 2026-11-07,
  about 180 hours in a month by itself. The night's runs brought the stop
  forward; left as it was it returns about the 18th of every month
  without them. Slice 13.35 (#474) is the fix.
- New for people, in the roadmap's section 4: F-15 (the rules an API key
  must follow before one can be made again), F-16 (whether a key may read
  a staff queue), P-08 (who reads and reviews the staff access log), the
  interim sentence staff read (P-03), prorated seat charges on first
  sync (A-03), and seven operator actions (O-7 to O-13).
- Six lessons (17 to 22): score every fix again; a recorded read happens
  only when a person asks; tell the browser how long, not when; prove it
  in the real app; production shares the database allowance, and a cached
  answer is not a check; say what was written and not run.
- Owner: engineering (the plan); operator (O-2 first); founder, DPO and
  accountant (their rows)
- Related: `execution-plan/remaining-roadmap.md`

### 2026-11-23: The MVP's signed-in addresses go to their new place (14.22) (active)

- Problem: in the MVP an expert's pages sat at the root of the site
  (`/appointments`, `/booking/schedule`, `/setup`). In v3 the first word of
  an address is a public profile unless it is reserved, and `appointments`,
  `booking`, `register` and `unauthorized` were not. An old bookmark opened
  "page not found", and an expert could have taken one of those words as a
  username and received everyone's old links.
- Change (Phase 14.22): `@eleva/config/legacy-private-routes` is the map,
  and the gateway answers each with a redirect before it decides which
  app the address belongs to (after its three older redirects: retired
  locales, `for-organizations`, and the public pages of Phase 4).

  | The MVP's address                                                                    | Goes to                             |
  | ------------------------------------------------------------------------------------ | ----------------------------------- |
  | `/appointments`, `/booking`, `/setup`, `/events`, `/settings`, and everything under  | `/dashboard`                        |
  | `/profile`, `/appointment`, `/receipt`, `/receipts`, `/payment`, `/meet`, and under  | `/dashboard`                        |
  | `/unauthorized`, `/sign-in`                                                          | `/dashboard`                        |
  | `/sign-out`, `/sign-up`                                                              | `/logout`, `/signup`                |
  | `/register`                                                                          | `/signup`                           |
  | `/register?expert=true` (its "become an expert" button)                              | `/account/workspaces/create/expert` |
  | `/unsubscribe`                                                                       | `/account/notifications`            |
  | any page under `/dashboard` (`/dashboard/subscription`)                              | `/dashboard`                        |
  | `/account/identity`, `/account/verification`                                         | `/dashboard`                        |
  | `/account/schedule`, `/account/earnings`, `/account/payments`, `/account/connect`    | `/dashboard`                        |
  | any page under `/account/security` (`password`, `sessions`, `two-factor`, `devices`) | `/account/security`                 |
  | `/account/billing/receipts`, `retry`, `multibanco`, `refunds`                        | `/account/billing`                  |
  | `/account/profile`                                                                   | `/account/settings`                 |

- **Why `/dashboard` and not the page itself.** In v3 each practice has its
  own address (`/expert/{slug}`), which only the session knows.
  `/dashboard` sends a signed-in person to their own practice or Space, and
  anyone else to sign in. An old link to one person's record goes there
  too: v3 has no page at that old address. `/unauthorized` and `/sign-in`
  go there and not straight to the sign-in page, so a person who is signed
  in is not shown a sign-in form. `/sign-out` goes to v3's own page, which
  asks before signing anyone out.
- **Addresses that were never pages of the MVP.** Its pages were
  `/appointments`, `/booking`, `/setup`, `/register`, `/unauthorized`,
  `/dashboard/subscription`, `/dashboard/widgets-kitchen-sink` and
  `/account/identity`. Every other row was
  written by its code without a page behind it: `/sign-in` (where its
  sign-out sent a person), `/events` (its notice of a coming payout), `/settings`
  (its calendar connection), `/profile`, `/appointment`, `/receipt`,
  `/receipts`, `/payment` and `/meet` (what its emails linked to when the
  sender gave no address), `/unsubscribe` (the foot of its emails), and
  the `/account/...` addresses other than `identity` (its notices and its
  payment webhooks). Two more are words it set aside and its settings
  named, with nothing of its own writing them: `/sign-up` goes to
  `/signup` and `/sign-out` to `/logout`. Which of those emails and notices were in fact sent
  was not checked; each now lands on the page in v3 that covers the same
  thing.
- **The list is what a read of the code found, and a test repeats the
  read.** Every address that begins a quoted text in the MVP's code (505 files),
  alone or after the site's own address, is read by the test. Each must be moved, answered by v3, or named in the test as
  something that is not a signed-in address, with what it is: its API
  routes, its email template files, two folders its robots file names,
  the route its error reports went through, a permission entry with no
  page (`/partner`), sample data in an email preview (`/providers`), the
  ends of addresses written after another address, and
  two public addresses that Phase 4's map does not have (`/services/...`
  from its footer, `/become-partner`).
- **Every answer is a 302, none is permanent.** These were pages behind a
  sign-in, so a permanent answer gains nothing in search, and a browser
  that kept one could never be told otherwise if v3 wants the address one
  day (`/unsubscribe` is the likeliest).
- The query is dropped, once the rule has read it. The one thing read is
  `expert=true` on `/register`, which every "Get started" button on the
  MVP's become-an-expert page carried. The plan named beside it
  (`plan=community-paygo`) is lost: in v3 a new expert starts on the basic
  plan and can change it later.
- Every first word in the first seven rows is a reserved username, taken
  from the map itself. Fifteen were not reserved before: `appointments`,
  `booking`, `events`, `register`, `unauthorized`, `sign-in`, `sign-out`,
  `sign-up`, `profile`, `appointment`, `receipt`, `receipts`, `payment`,
  `meet` and `unsubscribe`. The roadmap's rule for the move (14.9, not
  built) is that a reserved name stops the run, so a person in the MVP
  who has one of these as a username will have to be handled there.
- The address where a person starts a work organization is now built in
  one place, `createWorkspacePath()` in `@eleva/config/routing`, used by
  this map, the two public pages that link to it and the picker. The page
  that answers it checks the kind against the same list.
- Left alone, because v3 answers the same address: `/login`, `/onboarding`,
  `/dashboard`, `/account`, `/account/billing`, `/account/notifications`,
  `/account/security`. `/admin/*` goes to the staff console's own host,
  where the MVP's five staff pages (`categories`, `payments`,
  `payments/{id}`, `subscriptions`, `users`) are "page not found": the
  console has clinics and partners today. The MVP's public addresses were
  done in Phase 4 (`public-site-parity`).
- The tests read four things from the repository: the MVP's route list
  (a signed-in page that is neither moved nor named as one v3 answers
  fails); every quoted address in the MVP's code (as above); the account
  app's own folders (a destination that is not a page there fails, and so
  does any page there that the rule would move); and the public site's
  own folders, with the gateway's lists (a moved first word that is live
  fails). The build cache counts all four as inputs of these tests.
- Not checked: whether a person in v3 already has one of the fifteen
  words as a username (the database was not answering; their profile
  would stop opening while their card stayed in the list of experts, so
  this is one read to make before the merge); that each address v3
  "answers at the same path" shows the same thing as the MVP's did
  (`/account/billing` is a different page now); what a visitor sees one
  step after each destination, other than by reading the code; and
  nothing was run in a browser, so there are no rows for these in
  `e2e/legacy-urls.spec.ts`.
- Known limit: the gateway does not look at an address with a dot in it,
  so `/appointments/a.b` is "page not found". No address the MVP wrote
  has one.
- A reserved word is now refused as an organization's address on every
  way of creating one (`orgCreateViolation` in `@eleva/auth`), so a call
  made straight to the auth server cannot take `events` or `dashboard`
  either. The product's own way never proposed one. No seed, fixture or
  test in the repository uses one.
- Left for later: the database's own list of reserved words
  (`reserved_public_handles()`, written once in migration 0027) has none
  of these fifteen, nor the twenty other words reserved since, and the
  list of experts does not leave a reserved name out (a profile under one
  does not open). Each needs its own change. And the two public addresses
  above (`/services/...`, `/become-partner`) belong in Phase 4's map.
- Owner: engineering
- Related: `execution-plan/remaining-roadmap.md` (14.22, 14.9);
  `packages/config/src/public-site-parity.ts`;
  `packages/config/src/reserved-usernames.ts`

### 2026-11-23: Sign-in limits are Eleva's own, and a person is told how long to wait (13.5) (working, numbers for the founder to confirm)

- Before: the limiter on `/auth/*` ran on Better Auth's numbers and on
  those of each plugin, which change with a release. The plan named two
  paths that Better Auth 1.7 does not have (`/magic-link`,
  `/forget-password`). A person held by the limiter read "Too many
  attempts. Wait a minute and try again", whatever the wait was, and on two
  screens read Better Auth's English sentence in every language.
- Change (Phase 13.5): `packages/auth/src/server/rate-limit-rules.ts` is the
  one table of limits, with the reason for each. Each is `max` requests in
  `window` seconds, for one IP on one path, counted in Redis from the first
  request (a fixed window).

  | What                             | Path                                                                   | Now                | Before                  |
  | -------------------------------- | ---------------------------------------------------------------------- | ------------------ | ----------------------- |
  | Password sign-in                 | `/sign-in/email`                                                       | 10 a minute        | 3 in 10 s               |
  | Sign-in link, send               | `/sign-in/magic-link`                                                  | 5 a minute         | same                    |
  | Google or Microsoft, start       | `/sign-in/social`                                                      | 20 a minute        | 3 in 10 s               |
  | Sign-up                          | `/sign-up/email`                                                       | 5 a minute         | 3 in 10 s               |
  | Links opened from an email       | `/magic-link/verify`, `/verify-email`                                  | 30 a minute        | 5 a minute; 100 in 10 s |
  | Emails on request                | `/request-password-reset`, `/send-verification-email`, `/change-email` | 3 a minute         | 3 a minute; 3 in 10 s   |
  | A password set or asked again    | `/reset-password`, `/verify-password`, `/change-password`              | 5 a minute         | 100 in 10 s; 3 in 10 s  |
  | Second step, code by email       | `/two-factor/send-otp`                                                 | 3 a minute         | 3 in 10 s               |
  | Second step, the rest            | `/two-factor/*`                                                        | 10 a minute a path | 3 in 10 s               |
  | Passkey                          | `/passkey/verify-authentication`                                       | 20 a minute        | 100 in 10 s             |
  | An invitation to an organization | `/organization/invite-member`                                          | 20 a minute        | 100 in 10 s             |
  | Everything else                  | (default)                                                              | 100 in 10 s        | same                    |

- **What shaped the numbers.** A clinic is one office address, and a mobile
  network puts many members behind one: a limit has to slow a script, not
  stop ten colleagues signing in with their passwords at nine. What sends
  an email is tighter, so a full office asking for sign-in links at once
  can be asked to wait a minute. Each path has its own count, so someone
  held on one can still use another: a sign-in link, Google, a passkey. Nobody
  waits more than a minute for what they do themselves. A link opened from
  an email gets room, because refused there a person lands on a bare page
  of the API. The numbers are a judgement, not a measurement: **for the
  founder to confirm (F-08)**, the password and sign-in-link ones first.
- **Tighter over time, looser in a burst.** Over a minute nothing got
  looser where something is guessed: password tries go from at most 18 a
  minute to 10, second-step emails from 18 to 3, and a new password and a
  password re-check, which had no real limit, to 5. In a burst it is
  looser: ten password tries can arrive at once, and twenty across the end
  of one minute and the start of the next, where three and six could
  before. The second step keeps the plugin's own guard: five tries for one
  code, and a 15-minute lock after ten wrong ones.
- **What a refused caller is told.** The answer (HTTP 429) now has the code
  `RATE_LIMITED`, the seconds in its body (`retryAfter`) and in a standard
  `Retry-After` header that a browser on another origin may read. The
  sign-in screens say the number: "To keep accounts safe, we pause this
  step after several tries in a short time. You can try again in 1
  minute." On the sign-in screen it adds "Meanwhile, you can sign in
  another way." It names a rule, not a fault: from an office, the tries may be a
  colleague's. It is one fixed sentence, so a screen reader says it once.
  The second step's own lock (ten wrong codes) is said as 15 minutes.
  Sign-in, sign-up, the sign-in link and its "send again", the password
  reset, both second-step screens and the password change all use it, in
  three languages. In Security it is a toast that stays as long as the
  wait, up to a minute.
- Two faults found on the way and fixed: the Google button spun for ever
  when it was refused, with nothing said; and "send again" restarted its
  own 30 seconds when it had been told to wait longer.
- The wait said is the whole window, so it is never too short, and can be
  longer than what is really left.
- Tests drive the real limiter on Eleva's own configuration, with the same
  way of counting as production: each rule's number passes, the next is
  refused with the wait, another address is not held up, and the wait
  ends. They fail when a rule names a path the installed Better Auth does
  not serve, and when any of its 92 endpoints has neither a rule nor a
  written reason to be on the default, so a release that adds one asks for
  a decision. Four groups are on the default as a whole (organization,
  staff, API keys, passkeys): a new endpoint inside one of those is not
  asked about.
- **Not built, and it matters.** The limiter knows the address a request
  comes from, not the account it is about. Someone with many addresses can
  keep trying one account's password (Better Auth 1.7 counts failures for
  the second step only), and one address can send about sixteen emails a
  minute to one inbox (sign-in links, password resets, verification and
  sign-up each have their own count). OWASP and NIST both ask for a count on the account.
  A limit for each account and each inbox is its own slice.
- Also not built: a page of our own for a link from an email that is
  refused (today: a bare answer on the API's address); a time left that is
  exact, not the whole window.
- **Not proven:** nothing was run in a browser, and there is no before and
  after capture. The sentence appears in the alert that every auth form
  already has. The limiter is off on a developer's machine, as before.
- Design references: `_context/mobbin/library/05-auth` 14 to 16 (Surfshark
  offers another way in; Vipps says the wait as a number, kindly; Agoda
  keeps the countdown on the button, not in the error), with a ninth
  judging criterion.
- Read before building: the installed Better Auth 1.7.18 source (the
  limiter, its defaults, each plugin's rules, the 429), OWASP's
  Authentication Cheat Sheet and ASVS 5.0 V6, NIST SP 800-63B-4, what Clerk
  and Supabase document, NN/g and GOV.UK on error messages.

### 2026-11-23: Code scanning and a bill of materials in CI (13.13) (active)

- Change (Phase 13.13), two parts.
- **Code scanning.** `.github/workflows/codeql.yml` runs GitHub's CodeQL on
  every pull request, on `main`, and once a week. It scans the product's
  TypeScript and JavaScript, and the workflow files themselves. It leaves
  out the reference snapshots (`_context`) and the playground (`apps/poc`),
  which hold three times as many script files as the product; the same two
  paths are left out of Renovate and gitleaks.
  - **It reports; it does not block.** The scan's own jobs fail when the
    scan cannot run, not when it finds something. What it finds shows in
    the repository's Security tab and as the check
    "Code scanning results / CodeQL" on a pull request. That check stops a
    merge only when a person makes it required, or adds a code scanning
    ruleset. Neither exists today.
  - It uses the `default` query suite (few false alarms). `security-extended`
    is the next step once the first findings are sorted.
  - GitHub's "default setup" for code scanning must stay off: switching it
    on disables this workflow, and it would scan the snapshots too.
- **Bill of materials.** `pnpm sbom:apps` (`scripts/build-sboms.mjs`) writes
  one CycloneDX 1.7 file for each of the nine deployed apps, with a
  manifest that names the commit and gives each file's SHA-256. A workflow
  of its own (`.github/workflows/sbom.yml`) runs it on every pull request
  and on `main`, and keeps the files of `main` as an artifact
  (`sbom-{commit}`) for 90 days. It is not a job of CI, because CI cancels
  a run of `main` that a newer one replaces, and the files of a commit that
  was deployed would be lost.
  - Each file lists what the app depends on in production, its own
    packages and those it gets through the `@eleva/*` packages it uses
    (846 to 1,134 components an app), with name, version, package URL, the
    tarball's SHA-512 and, for about four in five, the licence.
  - The script fails when a file does not list a package the app depends
    on in production. That is the reason it is not one line of pnpm: asked
    for an app alone, pnpm 11.1 leaves out everything the app gets through
    workspace packages (the API's file had 121 components and no Stripe).
  - It uses pnpm's own `sbom` command; no new tool or action was added.
- **What a file is not.** It is what the lockfile resolves, not what Vercel
  traced into a deployment, so it is larger (binaries for every platform,
  some packages that are only peers of others, such as `vitest`). It is
  made in CI from the commit, not by the build that deploys. It does not
  list the Node.js runtime, the build image, hosted services or our own
  `@eleva/*` packages. The root component names the workspace, not the
  app. Supplier is not filled. A component's hash is of its registry
  tarball, under `externalReferences`. The files are checked for the fields
  named above, not against the CycloneDX schema, and packages reached only
  through other packages are trusted to pnpm. It meets the Cyber Resilience
  Act's wording
  ("a commonly used and machine-readable format covering at the very least
  the top-level dependencies"); it is not claimed to meet BSI TR-03183-2,
  which asks for more fields.
- Also: one test now reads every workflow and fails on an action that is
  not pinned to a commit, on `pull_request_target`, on a workflow that does
  not say what its token may do, and on a checkout that keeps the token
  where no later step needs it. The placeholder CodeRabbit workflow had no
  permissions written; it now has none granted.
- **For a person to do (operator).**
  - To make findings block a merge: add "Code scanning results / CodeQL"
    to the required checks, or a code scanning ruleset. Sort the first
    findings before doing so.
  - Leave code scanning's default setup at "not configured".
  - **The dependency graph is off on this repository.** With it off,
    GitHub cannot review the dependencies a pull request adds
    (`dependency-review-action`), and cannot export its own bill of
    materials. That job is not in this change, because it would fail on
    every pull request until the graph is on.
- **First run, on its own pull request.** Both scans passed (the product
  in 2 min 18 s, the workflows in 58 s; 2,018 files read, none from
  `_context` or `apps/poc`). The workflows had no finding. The product had
  one, rated high, in a test written for this slice
  (`replace("@", ...)` changes the first `@` only): fixed here. The bills
  of materials took 52 s.
- Not built: signing or attesting the files (the deployment is built by
  Vercel, so there is nothing made here to bind an attestation to); a bill
  for a deployment as traced by the host; keeping the files longer than 90
  days; leaving peer-only packages out of the files (pnpm 11.9 has
  `--exclude-peers`; the repository is on 11.1).
- Pinned: `github/codeql-action` v4.39.3. v4.39.4 was two days and 23
  hours old, under the three days Renovate waits for.
- Read before building: GitHub's CodeQL workflow options, query suites and
  merge protection; pnpm's `sbom` command; the Cyber Resilience Act's Annex
  I, ENISA's SBOM advisory, BSI TR-03183-2 and the NTIA minimum elements;
  the OpenSSF Scorecard checks for workflows. Not run before this pull
  request: the scan itself.

### 2026-11-23: The boundary lint rules fail the build, and frontends read from a list (13.10) (active)

- Found while building 13.10: **no lint rule in the repository could fail a
  build.** The shared config uses `eslint-plugin-only-warn`, which turns
  every finding into a warning, and nothing runs lint with a limit on
  warnings. A Stripe import in an app, or health data unwrapped in an app,
  was a warning and `pnpm lint` exited 0. The commit hook's comment said
  the boundary rules were "re-escalated"; they were not. The code was
  clean: run alone over 44 workspaces, the boundary rules found nothing in
  our own files.
- Found too: in every `actions.ts` the vendor bans were off. A config for
  those files set `no-restricted-imports` again, and in a flat config a
  later setting replaces the earlier one, it is not added to it.
- Change (Phase 13.10), three parts.
  - **`pnpm check:boundaries`** (`scripts/check-boundaries.mjs`, in CI)
    runs the boundary rules alone over every workspace with a lint config
    and fails on any finding. It does not obey `eslint-disable` comments,
    and a file it cannot parse is a finding. It also makes sure nothing
    switches the rules off by mistake. **An app's lint config must be the
    shared configs, in order, and nothing else**: its file is three lines,
    read as text before it is ever loaded, so a rule set again, a folder
    ignored or any other code fails by name; what an app needs changed
    goes into `@eleva/eslint-config`. Every source file of an app must be
    linted, an app has one lint config (none inside its folders), no link
    to code or to a folder, every file must have the boundary rules as the
    shared configs set them, and in each app a few lines that must be
    refused are linted. An app with no lint config fails.
    `node scripts/check-boundaries.mjs apps/web` checks one workspace.
  - **`@eleva/eslint-config/frontend-db-reads`**, on every app except
    `apps/api`: from `@eleva/db` an app takes the read helpers on one list
    (`FRONTEND_DB_READS`, the 21 that `apps/expert` uses today) and types.
    It does not take a write helper, a database handle (`db`,
    `withOrgContext`, `withPlatformAdminContext`), a read that is not on
    the list, anything from a subpath (`/queries/*`, `/client`, `/rls`,
    `/schema`, `@eleva/db?raw`), `drizzle-orm` or a database driver, or
    any of those named as text where it is loaded (`import("@eleva/db")`,
    a template literal, `require`, `require.resolve`,
    `createRequire(...)("@eleva/db")`, with or without a type cast).
    `vi.mock("@eleva/db")` in a test is not a load and is allowed. Adding a read to the list is a reviewed change: does the
    helper scope what it reads to the caller's organization, and is the
    read one that need not be recorded?
  - **Removed:** `@eleva/eslint-config/api-first-actions` and
    `pnpm check:api-first-actions`. They banned eight write helpers by name
    in `actions.ts` only; the new rule covers every file and every name,
    and the lint config was the one that switched the vendor bans off. The
    docs and phase prompts that named the old command name the new one.
- **Why a list and not a name pattern.** The first version allowed any
  helper named `get…`, `list…` or `count…`. A blind review counted 66 such
  exports, about 25 of which read as the platform by a bare id
  (`getMemberProfile(userId)`, `listMemberPayments`): the raw reads this
  slice is named for. A name does not say how a helper is scoped; a list
  that someone reviews does.
- **No workspace is imported by its place on disk**, in any app: a path
  that climbs out to `packages/` or `apps/`
  (`../../packages/db/src/client`), or one into `node_modules/`. A path
  gets around every rule about what may import what; workspace code is
  imported by its package name. A folder of an app's own named `packages`
  or `apps` is left alone.
- Also tightened: `value["reveal"]()` and `value.reveal.call(value)` are
  refused like `value.reveal()`; vendor SDKs are refused by any path inside
  them (`stripe/lib/...`), and every module the import bans refuse whole is
  refused when loaded with `import()` or `require` too (that list is
  derived from the bans, not written twice); a route folder named
  `coverage` is no longer skipped; what Fumadocs generates (`.source`) is
  no longer linted.
  `packages/auth` had lost the icon ban the same way `actions.ts` had lost
  the vendor bans: the three packages that wrap a vendor (`auth`, `icons`,
  `editor`) no longer copy the bans by hand, they take the shared ones
  without their own (`baseImportBansWithout`, `boundaryImportBansWithout`).
- No app had to change.
- **What this is for.** It stops a boundary from being crossed or switched
  off by mistake, or quietly, in an ordinary change. It does not stand
  against someone who sets out to defeat it: a package's lint config is
  code, the shared configs and the script can be edited, and the CI step
  can be removed. Review stands against that.
- **Limits.**
  - A module name put together at run time (`import("@eleva/" + name)`, a
    name held in a variable), or reached through an alias (`imports` in
    `package.json`, `paths` in `tsconfig.json`, a renamed dependency),
    cannot be seen by lint. No app has such an alias to the database
    today.
  - Two bans are on single names of a module (`Decrypted` from
    `@eleva/observability`, the `decrypt…` helpers from
    `@eleva/encryption`). Loaded with `import()`, those modules are not
    refused, so the names can be reached that way.
  - A relative path that climbs out of an app without naming `packages/`
    or `apps/` (`../../../other-app/src/x`) is not refused.
  - Lint reads script files only: an `import` in an `.mdx` file is not
    read. A folder at the top of an app named `dist`, `coverage` or like
    another generated folder is not linted, whatever is in it.
  - A loader kept in a variable first
    (`const load = createRequire(...); load("stripe")`) is not seen.
  - It refuses more than it should in three cases, each with a way round
    in the lint package's README: a file of an app's own named like a
    banned module (`./better-auth`; this was so before), a folder of an
    app's own named `packages` or `apps` reached by climbing two folders,
    and a type-only import of a vendor SDK.
  - Everything under an app counts as that app, its `e2e/` and `scripts/`
    too. A test in a frontend that loads the database with `import()` is
    refused; one that mocks it (`vi.mock`) is not.
  - The list says which reads a frontend may use; that each of them scopes
    its read to the caller's organization was checked by reading them (20
    take the organization and run in its context, one is a mapper), not by
    a test.
  - **Packages are not covered.** Each has its own lint config, and none
    uses the boundary config, so `packages/ui` could import Stripe or the
    database and a frontend would get it through the package. None does
    today. Giving packages the boundary rules, with an exception for each
    owner, is its own slice.
  - Domain packages that frontends call (`@eleva/auth` and others) may
    write, by design.
  - `only-warn` stays, so the other lint rules (unused variables, React
    hooks) are still warnings that fail nothing. Making all of lint fail a
    build means first clearing every warning in 44 workspaces.
  - The commit hook stops nothing; CI is the gate. Whether the Lint job is
    a required check in branch protection was not looked at.
- Read before building: ESLint's flat-config rule on repeated rule settings,
  its `ruleFilter`, `allowInlineConfig` and `calculateConfigForFile`,
  `no-restricted-imports`
  (`allowImportNames`, `regex`), typescript-eslint's `no-restricted-imports`
  (`allowTypeImports`), each checked against the installed version by
  running it.

### 2026-11-23: Every email is checked in three languages (13.34) (active)

- Change (Phase 13.34): one test, `packages/email/src/three-languages.test.ts`,
  renders every email Eleva sends in English, Portuguese and Spanish: the
  five sign-in emails, booking confirmed (to the member, to the expert, in
  person, by phone, as a request), rescheduled, cancelled (by the member, by
  the expert), both reminders, the invoice notices with their reasons, the
  partner and clinic decisions, and the payment and payout notices. 47 forms
  in all.
- For each form it checks that the email says its language (`<html lang>`),
  that no value is missing from the text (`undefined`, `{name}`), that the
  names, dates and amounts the English email shows are in the other two
  (and that each shared sentence given a name, a date or a number says it),
  that **English left in the Portuguese or the Spanish is found** (the
  three ways below; what it can miss is in the last point), and that
  Portuguese and Spanish are not one pasted over the other.
- English is found three ways: a sentence the same as the English email's
  (down to a one-word label, sentence by sentence inside a paragraph,
  whatever its capitals or full stop); a common English word (the, your,
  with) anywhere in Portuguese or Spanish, which catches English that was
  reworded; and the shared words (`i18n.ts`) compared entry by entry, each
  function called and compared by what it says, so a sentence in a branch
  no form reaches is still read. Text that is rightly the same as English
  is a short named list (today: "Email").
- The list keeps itself whole: the test reads the package and fails when a
  renderer, or a form an email comes in (its kinds, statuses, reminder
  windows, session modes), has no entry in it. That search is by text: it
  says a form is listed, not under which email. It reads the named types
  only, so a choice written inside a props type
  (`audience?: "member" | "expert"`) can gain a value without the list
  noticing.
- It found nothing to fix: every sentence was already translated. The check
  was proven able to fail eighteen ways, each tried and then undone. Among
  them: an English sentence, a short title, reworded English, and a
  function's sentence put into the Portuguese words; English written in
  three templates; a sign-in subject reworded in English; a sign-in
  paragraph half in English; a greeting that dropped the name; a subject
  that dropped the date; a `{placeholder}` left in; a new kind; a new
  reminder window.
- Four blind reviews scored it 6, 6, 7 and then 8 out of 10, each naming
  gaps that the next commit closed. The last commit (two words taken off
  the English list, comments made exact) was not scored again.
- Not covered: whether a translation reads well to a native speaker (a
  person's review); a short English label with no common English word in it
  that differs from the English email's ("On hold"); words a template writes itself in a branch that no form
  renders (a new branch with its own words needs a form); which heading the
  sender picks for which booking event, and the policy, language and
  country names it writes (`packages/notifications`); SMS and in-app text.

### 2026-11-23: The migration tool has one door to a database, and a command that only checks the target (14.2) (active)

- Change (Phase 14.2): the migration package had a guard and nothing that
  called it. It now has (a) one command, `guard`, that runs the guard with
  the flags a real run takes, says what was approved and stops, and (b)
  the one module that will open connections, `src/connect.ts`. Nothing in
  the package has ever connected to a database, and this slice does not
  change that: every test uses fakes, and no driver is installed.
- **An approval is a thing the guard gives, not a shape.** The guard keeps
  each target it approved in a private set and freezes it. The connection
  module asks the guard whether the object it was handed is one of those:
  a copy, or an object built by hand from the environment, is refused
  before anything is opened, and an approved one cannot have its
  connection strings changed afterwards. Before this, any code could
  build an "approved target" that type-checked.
- **Sessions are read-only unless the run writes.** The MVP side always,
  the v3 side in a dry run: the driver is told to open the connection
  read-only, the setting is made for the session and read back from the
  server, and a session that does not answer "on" is closed. This guards
  against a mapper with a bug; it does not stop code that sets out to
  write. On the MVP side the real boundary is the read-only database role
  the operator creates (N1). On the v3 side in a dry run there is no such
  role: there this setting is the safeguard there is. The driver has to
  give one dedicated connection per session, never a pool, and the
  contract says so.
- **Pooled hosts are refused by the guard**, on both sides
  (`TARGET_HOST_POOLED`, `SOURCE_HOST_POOLED`). The first version let the
  guard approve one and refused it only when connecting: the check a
  rehearsal passed was not the check the real run passes (both reviewers
  caught it). 14.1 had treated a pooled host as fine; it is not, for a
  migration.
- **Exit statuses:** 0 approved, 2 refused (a usage error or a guard
  refusal, nothing connected to), 1 anything unexpected (never read as
  approval), and 3 for "approved, a connection was tried, and the database
  did not answer or would not be read-only". No command connects yet; the
  command line already reports such a failure with its side and status,
  so the table does not change when one does. An unapproved target handed
  to the connection module is a bug in the caller: 1, not 3. A missing
  `NEON_API_KEY` is its own refusal (`NEON_API_KEY_MISSING`), decided
  before any network call, and so is one with a space or a line break in
  it (`NEON_API_KEY_INVALID`).
- **Nothing printed carries a secret, as far as the tests can tell.** The
  summary names the hosts, the project and the branch, never a URL, a
  user or a password. A refusal prints the guard's own message. An error
  the code did not word itself is shown by its class only, and only when
  the class looks like one; a failed connection adds the driver's code
  when it has the shape of a code. The first version repeated the message
  of any error from the question to Neon: a key pasted with a line break
  makes the runtime throw an error that quotes the whole header, key
  included, and that reached the terminal (the security review reproduced
  it). Messages about arguments no longer repeat what was typed unless it
  is a plain short word: a connection string pasted where a flag belongs
  carried its password into the message. Tests look for two passwords and
  an API key in what every outcome prints, those two cases included.
- Rule 13 of the execution plan holds: the command loads no `.env` file,
  reads the process's environment and arguments in `main.ts` only (a test
  keeps it so), defaults to a dry run against a branch, refuses on missing
  identity, and production needs today's date, a terminal and the typed
  project id.
- Decided here: **no driver yet.** The catalog has the Neon driver, whose
  session form only reaches Neon, and nobody has confirmed what the MVP's
  production database runs on (F-02). The driver is an argument, and 14.3
  adds the real one in `connect.ts` once that is known. Pooled or direct:
  direct, enforced.
- Proof: 164 tests in the package (75 before), all with fakes: each exit
  status, each family of refusal, production with fakes only, usage errors
  that never reach Neon, a forged approval (a copy, a prototype, a proxy),
  the environment changed after approval, both sides' read-only state and
  every shape of a wrong answer to it, a database that does not answer, a
  failed second connection, `close()` twice, the terminal's question
  answered, ended and already closed, and four runs of the real process
  (`node --import tsx/esm src/main.ts`) with an empty environment: status
  2, `TARGET_URL_MISSING`, no network, and a `.env` file left beside the
  package not read. Three scans keep the shape: what any file but
  `connect.ts` may import is a short allow-list, in every folder; only
  `main.ts` reads the process's environment and arguments; the guard is
  called from one place and the real question to Neon built in one place.
- Judges, first commit: security 7.3, engineering 7.6. What they found is
  what the second commit answers: the key in an error message, the guard
  approving a pooled host, a read-only claim larger than what one `SET`
  gives, scans that looked at one folder and a list of driver names, a
  question on a closed terminal that left the process to end with a
  status of its own (13), a status 3 that also meant "a bug" and "refused",
  and arguments echoed into messages. Second pair: security 7.7,
  engineering 8.3. The third commit answers what they reproduced: the
  command took its exit status from the error it was handed, so an error
  dressed up with a status of 0 ended as "approved" (it now reads a
  closed table by the error's code, and the entry point passes on only a
  status the table knows); a key set where the project id belongs was
  repeated in the question to Neon and so in the refusal (the id's shape
  is checked first and never repeated); a URL with no user, password or
  database was approved, leaving a driver to fill the gaps from its own
  environment; a branch name from Neon with a line break could print a
  second "approved:" line; the deadline covered the connection and not
  the read-only check; a driver that threw at once escaped unwrapped; a
  short token typed as an argument was echoed; the test that proves no
  `.env` file is read could overwrite a real one; and the scans looked
  only at `src`, let a relative path leave the package, and matched a
  call's spelling where they now match the name. The pooled-host check
  kept in the connection module could no longer be reached and is gone.
  Third security review: 7.8, with no path found to "approved" without
  the guard and no realistic leak of a credential. The fourth commit
  answers it: the port is written into the rebuilt URL, and a run with a
  `PG*` variable set is refused, since a driver reads those beside any
  connection string; a URL has exactly one "@", so a piece of a password
  cannot be shown as a host; nothing Neon says is put into a message
  except a branch's name, quoted; the table of statuses is frozen and an
  error is asked for its code once; the scans read the text as written
  (taking comments out first was a way to hide code from them), know
  every kind of code file, refuse an import that is worked out, and say
  that only one file reaches the network. Fourth security review, on a
  stated threat model (an operator's honest mistake, a wrong answer from
  Neon, a driver that misbehaves, a later engineer who did not read the
  rules): 8.2. From it, in the fifth commit: an approval logged or
  written as JSON no longer shows its two connection strings; the command
  is handed its own variables and no others; `NODE_TLS_REJECT_UNAUTHORIZED=0`
  is refused; an answer from Neon about another branch than the
  endpoint's is refused; the way to open a session is named in one file
  only. Not scored again. Engineering stays at 8.3 from the second round.
- Known and left: the scans read text, so they stop a mistake and not
  someone set on getting around them, and they do not look inside test
  files; the guard accepts only port 5432 for the MVP too, which F-02 may
  change; an approval can be used more than once.
- Decided for 14.3, so it does not have to be found out there: the
  inventory reads only the MVP, and today's guard and connection module
  need a v3 target as well. 14.3 adds an approval for the source alone
  and a way to open only it, beside these, and extends the scan that
  says who may ask the guard. An approval today can be used more than
  once and does not expire; the commands that connect make one, use it
  and end.
- Not proven, and not meant to be yet: a connection to any real database;
  the read-only setting against a real server; the command against the
  real Neon API (an operator runs it against a rehearsal branch from the
  runbook; the agent never points it at the real project).
- Owner: engineering; founder (F-02, what the MVP runs on); operator (N1,
  the read-only role)
- Related: `infra/migration/README.md`; `execution-plan/phases/14-mvp-migration.md`;
  ADR-019; execution-plan README, rule 13

### 2026-11-23: Signing in again on a staff decision costs nothing typed (12.7) (active)

- Change (Phase 12.7): a staff decision needs a sign-in from the last 12
  hours. A reviewer on an older one found out only after ticking, writing
  and pressing a button, from a red message that told them to sign out,
  sign in, find the filing again, and copy their reason first because the
  page would not keep it. Now:
  - **Before anything is written**, a calm banner under the page header
    says a newer sign-in is needed, why ("so a console left open can't be
    used to decide in your name") and has one button. It also appears by
    itself when the 12 hours pass on an open page: by a timer, and again
    whenever the page is shown or comes to the front, because a timer does
    not count the hours a laptop slept.
  - **After a decision pressed on an old sign-in**, the message sits beside
    the button that was pressed, on both forms, and its first words are
    "That decision wasn't saved."
  - **One press** ends the old session and opens the sign-in page in the
    same tab with the email filled in and the way back to this review.
  - **Back on the review**, the ticks and the reason are on the form again,
    a sentence says so and takes the keyboard's place, and the decision
    still waits for the reviewer's own press.
- One shared piece for both forms (clinic verification, licence review):
  `apps/admin/src/components/decision-sign-in.tsx` over
  `@eleva/dashboard/sign-in-again` (the notices) and
  `sign-in-again-model` (the draft's rules), with one set of messages
  (`signInAgain`). The two old `errors.step-up` strings are gone in three
  languages. The number of hours is never written by hand: it comes from
  `STAFF_DECISION_SIGN_IN_MAX_AGE_MS`. Slice 12.9 replaces the rule with a
  second factor checked in the last 10 minutes; the notices and the kept
  draft carry over with other sentences.
- **What is kept, and for whom.** The ticks, the reason, the reviewer's id
  and the filing's `submittedAt`, in this tab's `sessionStorage` under the
  review's id, written when "Sign in again" is pressed. It is taken out
  once when the form opens, and removed after a decision. Never
  `localStorage`, never the server. Someone else who signs in gets nothing
  back. Ticks say "I checked these details", so they come back only on the
  filing they were made on: if the clinic or the expert sent new details
  meanwhile, the reason comes back, the checks are unticked and a sentence
  says why. Where the browser will not keep a draft, the message says to
  copy the reason first: the page promises only what it can do, and a
  write that fails at the press keeps the reviewer on the page with that
  sentence under the button. A draft is given back for an hour
  (`DRAFT_MAX_AGE_MS`): after that the reviewer is told "Too much time
  passed, so what you had entered is no longer here", and drafts
  nobody came back for, or anyone else's, are removed from the tab the
  next time a review opens in it. A tab left on the sign-in page keeps
  its draft until then or until it closes: storage cannot be cleaned
  from a page that is not open. It is
  removed when signing out fails (the
  form still has everything, and it must not come back later under
  "you're signed in again") and when the review can no longer be decided.
  It holds the reviewer's id, the filing's date, the names of the ticks
  and the reason they wrote, in that tab only; the reviewer's email is in
  the sign-in address, as it is for anyone the sign-in page fills it in
  for.
- **The way back.** The console has its own address, and the sign-in page
  returns only to paths on the gateway, so a console page could not be a
  `returnTo` (it was dropped, or on a local machine read as a gateway
  path). A console page is now named by its path alone,
  `/dashboard?console=<path>`: the gateway's `/dashboard` checks that it is
  a plain path and joins it to the console's address from the server's own
  configuration, so nothing a link carries can change where it lands, and
  the console checks who arrives as it does on every request. No absolute
  address was added to any allow-list. The console's own proxy uses the
  same form, so a person with no sign-in cookie who opens a console
  address comes back to it after signing in (the 12.6 entry listed that
  as lost). A cookie that is there but no longer good passes the proxy,
  and the console's layout still sends its holder to sign in with no way
  back: left as it was.
- **The page is told how long is left, not at what moment it ends.** The
  server counts the time left on its own clock (the one the API uses) and
  the page counts down from there. The first version compared a moment
  with the browser's clock: a clock twelve hours ahead would have made
  every new sign-in look old, with no way out, since the page answered
  the press itself (the first panel caught it). A page that believes its
  sign-in is too old asks the session, when it comes to the front,
  whether the browser now carries a newer sign-in of the same person in
  the same staff workspace (`readBrowserSession` in `@eleva/auth/client`,
  at most every five seconds). If so the banner and the old answer go by
  themselves, a sentence says "You're signed in again. Nothing was
  decided", and a press reaches the API. A press on a page that believes
  it is old asks the session once more before it is answered there. The
  time already spent on the page keeps counting after a newer sign-in is
  learned of. Only the session is read: the
  second version redrew the whole page instead, and each redraw read the
  filing again (a recorded read, so one reading became several) and could
  take the form away with what was on it (the second panel caught it).
- **An email link opens another tab.** The sign-in page offers Google, a
  password, a passkey or an email link. The link opens wherever the mail
  app opens it, and the draft is in the tab that asked for it. The
  sign-in page's "check your inbox" step now goes on by itself once the
  link has been used and the person comes back to that tab
  (`apps/account` `login-form.tsx`): that tab has the draft. It goes on
  only for a sign-in of the person the link was sent to that was not
  there when the link was sent, and the step now says "Open the link in
  this browser. If you were in the middle of something here, come back
  to this tab: it carries on by itself." Opened on another device, the
  link signs that device in and this tab stays where it is.
  The tab the link opened shows the review with an empty form, so the
  banner says "stay in this tab", not "on this page".
- **Signing out first.** The sign-in page lets a signed-in person sign in
  again, which would leave the old session alive beside the new one. The
  button ends the old session, then leaves. If that fails, the reviewer
  stays on the review with everything on it and is told "We couldn't open
  the sign-in page."
- **A new session starts in the person's own workspace**, so the console
  shows its "enter the staff console" step first. That step used to send
  everyone to the console's front page; it now reloads the address they
  asked for. Entering stays a deliberate press, so the way back is two
  presses (sign in, enter), not one.
- A press the page already knows is on an old sign-in is answered on the
  page, without asking the API for a refusal it is sure to give: the API
  logs an old session that tries to decide, and that line is worth more
  when it is not expected. The API stays the authority: a page that
  cannot read when the sign-in started shows no banner, and the refusal
  from the API shows the same message.
- The review page reads when the reviewer signed in from the session
  itself (`getSessionStartedAt` in `@eleva/auth/server`; `createdAt` added
  to the session schema in `@eleva/api-client`).
- Design: three Mobbin references saved first (`13-admin/20` to `22`: one
  sentence of why and the next step as a button over a page that stays as
  it was; the email already filled in; a box above the form that says what
  is needed before submitting). Every example there asks for a password in
  a dialog; Eleva needs a new session, so it sends the reviewer to sign in
  and brings them back. No reference showed typed text coming back: that
  part is Eleva's own. Calm notice style, not the red one: nothing is
  wrong with what the reviewer did.
- Accessibility (WCAG 2.2), as built; **no screen reader was run**, so
  what is heard is a claim from the markup, not a finding: nothing
  entered is asked twice (3.3.7); the work continues after signing in
  again without loss (2.2.5, taken as the bar); a banner present when the
  page opens is ordinary content (a note); when it appears later, its
  title is put into a status region that was on the page, empty, since it
  opened; the answer to a press is an alert made of the words only, with
  the button outside it, and is said again on a second press (4.1.3; the
  kit's `Alert` no longer sets a politeness beside an alert role, which
  some screen readers read twice); focus stays on the pressed button with
  "Sign in again" next to it, lands on the notice after the return, or on
  the "Your decision" heading when nothing had been entered, both with a
  ring that can be seen (2.4.3, 2.4.7); nothing leaves the page without a
  press (3.2.2). Reject on a sign-in the page knows is too old asks for
  no confirmation first. The refusal's first sentence is its title, in
  the page's own text colour, and the message comes after the buttons,
  so the one that was pressed does not move. The brief asked for a
  status role on the notice after the return; it is a note that takes
  focus, because a status that arrives with its words is often not said.
- Both forms use one hook for a press on an old sign-in and its answer
  (`useDecisionSignIn`), where the first version had two copies, which
  is how they had drifted before. Each form still has a few lines of its
  own around its buttons.
- Proof: unit tests for the draft's rules (kept, given back once, someone
  else, new details, nothing entered, a browser that refuses storage), the
  console path (what is refused, and that it can only resolve on the
  console's address), the notices in three languages, and that the old
  message is gone. **In the real console** (`e2e/admin-clinics.spec.ts`,
  opt-in; local API, console, account app and gateway on dev servers; the
  session's start moved back 13 hours where Better Auth reads it): the
  banner above the filing with the rule's number; ticks and a reason; a
  decision pressed, refused beside the button, nothing saved, focus still
  on the button; the API refusing the same decision sent to it directly;
  a sign-out that fails, told, with nothing lost; then the sign-in page
  with the way back and the email filled in; the old session ended; an
  email link asked for in that tab and used elsewhere, and the tab going
  on by itself to the review; the ticks and the reason there, the notice
  focused, the banner gone, nothing decided; the reviewer's own press
  deciding, and no draft left. A second trip: a sign-in one minute short
  of too old, the banner appearing by itself when the minute passes; the
  clinic sending new details meanwhile; the reason back, the tick not,
  and the sentence that says why. A signed-out request for
  `/clinics?page=2` is sent to sign in with the way back to it. A
  browser whose clock is 13 hours ahead shows no banner on a fresh
  sign-in. Portuguese on a phone in the dark theme. Captures:
  `design-audit/captures/2026-11-23-sign-in-again-before/` and `-after/`.
- Not proven: any screen-reader run (NVDA, VoiceOver: the late banner,
  the refusal on both forms, the failed sign-out, the notice after the
  return); the return after a password, Google, a passkey or a second
  factor (the same address and the same tab, not walked: the email link
  is the one walked, with the suite's helper standing in for the click in
  the mail); a laptop woken from sleep and a second open tab (handled by
  the same listener, not walked); the licence form in a browser (its own
  file, on the same hook and notices as the clinic form); the copy for a browser that refuses
  storage, in a browser; 320 px; staging and production, where the
  console, the gateway and the API are three hosts. There the account
  project needs `ADMIN_URL`, or a staging sign-in returns to the
  production console. Slice 12.11 (the console's own cookie) changes the
  premise that a gateway sign-in gives a console session, and this
  return path has to be walked again with it.
- Judges, blind, against the design brief, first commit: engineering and
  security 7.3, UI 8.3, UX and writing 8.0, trust and accessibility 7.6.
  No open redirect was found through `?console=`. What they found is
  what the second commit answers: the browser's clock, the email link,
  the timer and a sleeping laptop, a draft with no end of life, a
  sentence that could show when it was not true ("you're signed in
  again" after a failed sign-out; "your reason is still here" following
  the field), announcements claimed from roles, a focus ring that could
  not be seen, a banner with no edge in the light theme, and a phone
  button out of line. Second panel: 7.6, 8.4, 8.2, 8.0. Its findings are
  the third commit: the redraw on focus described above, a page that
  became old while open never learning of a newer sign-in, the sign-in
  page going on for any session, a draft that lapsed without a word, a
  refusal that looked like help text, a row that would squeeze beside the
  sidebar, and "left open" where the rule is about a night.
  Third panel: 8.0, 8.5, 8.3, 8.3. The fourth commit answers it: the
  countdown that started over after a newer sign-in, a question to the
  session that could be skipped while another was on its way, a press
  answered without one more look, the sentence on the sign-in page that
  was only true in the same browser, "overnight" for a rule of twelve
  hours (the banner now says "left open longer than that"), a notice
  whose words were not its name, a tick on news that is not good, and a
  refusal that could appear below the screen. Not scored again.
- Fourth panel, on the fifth commit: engineering 7.6, UI 8.4, UX and
  writing 8.2, trust and accessibility 8.4. Two judges found the same
  hole, made by the commit before: Reject skipped its confirmation
  whenever the page believed the sign-in was old, and the press then
  looked at the session once more; when that look found a newer sign-in
  (another tab had just signed in), the rejection was sent with no
  confirmation. A rejection is now never sent from the button: the press
  is either answered on the page, or it opens the confirmation. The same
  commit: a newer sign-in counts only while it is itself still good after
  the time spent on the page (worked out in two functions with their own
  tests, since the first version got it wrong); the time spent is kept
  when the browser's Back brings the page back; a question to the session
  gives up after five seconds, and tells "signed out" from "could not
  tell"; a press being answered shows the button as working, and the
  pressed button is no longer disabled while it works, so the keyboard's
  place is not lost when the API refuses; a page brought back from the
  browser's cache after the reviewer signed out is loaded again, so the
  filing does not stay on screen; the sign-in page never goes on by
  itself when it could not tell who was signed in when the link was sent.
  A last look at that commit alone gave the code 8.2 and found the hole
  closed and the arithmetic right. Four small things from it are in the
  commit after: the check on a page brought back from the browser's
  cache runs on every review (the decided ones too), also when someone
  else is signed in by then, and keeps what was typed before it loads
  the page again; a refusal made at the end of a press is tied to what
  the page knows then, not to what it knew when the press began; the
  confirmation's own buttons take no press while one is being answered.
  Not scored again, and not walked in the real console.
- Still true and not fixed: "You're signed in again. Nothing was decided"
  can show for a moment while the press that learned of the newer
  sign-in is itself being sent; the two forms share the hook and the
  notices, and each still has a few lines of its own for the press.
- **How the notices look now is proven; the journey with them is not.**
  A playground page (`apps/poc` `fixtures/sign-in-again`) shows every
  state of the notices with the console's own words, read from its
  message files, and `pnpm e2e:sign-in-again` (opt-in, no database) checks
  them in a browser: the banner's words and its one button; the answer to
  a press after the buttons, with its title, and only its words as the
  alert; the button keeping its width while the tab leaves; the notice
  after the return named by its words and focused; good news on its own
  ground and the other three notices not; the button under the words
  beside a sidebar (800 px), on a phone (390 px) and at 320 px with
  nothing running off the side; Portuguese, Spanish and the dark theme.
  29 captures of the current design are in
  `design-audit/captures/2026-11-23-sign-in-again-after/states/`. The
  captures in `13-admin/` beside them are the real console, one design
  older.
- **The third and later commits were not walked in the real console.** The dev database
  stopped answering at 02:46 UTC on 2026-11-23 ("exceeded the quota",
  Neon, HTTP 402): the local stack cannot sign anyone in, and the pull
  request's database job fails for the same reason. The second commit's
  journey passed in full before that (the list above), and the captures
  are of that commit: the refusal has since gained a title and moved
  after the buttons, and several sentences changed. What the later
  commits add to the browser test is written and has never run: the two
  tabs (the banner going from the session alone, with no new reading of
  the filing on record), the refusal after the buttons, the sentence on
  the "check your inbox" step, and the changed wording. Their unit tests,
  types and lint pass. They need one run of `e2e/admin-clinics.spec.ts`
  once the database answers, with the captures retaken, and are not to
  be read as proven until then. Also with no test behind it: the API's
  refusal reaching the page as the same message (every walked press was
  one the page already knew about); the tab order by keyboard alone; the
  page's own timing (its timer, its listeners, the question it asks
  before a press is answered): the rules it uses are tested, the page
  that uses them is not, because the console's tests draw markup and do
  not run a browser. The step added to the browser test for Reject after
  a newer sign-in is written and has not run.
- Review round of 2026-11-23 (CodeRabbit), three rules moved into
  `packages/auth/src/browser-session.ts` with a test each: an answer about
  the session that cannot be read is "could not tell", and only an answer
  with no data at all is "signed out" (before, a half-read answer could
  reload a reviewer's page as if they had signed out); a page the browser
  brings back stays only for the same reviewer in the same staff
  workspace (before, the same person in another workspace kept the
  filing on screen); and when the sign-in from before the link could not
  be read, the "check your inbox" step goes on only for a sign-in of that
  person that began after the link was sent (before, it never went on by
  itself). The page's question about a newer sign-in is reused only for
  the drawing it was asked for. Not done: a browser case where the page
  still shows the old sign-in at the Reject press; it is written down
  for the same run of `e2e/admin-clinics.spec.ts` as above.
- Left for later: the sign-in page still greets a reviewer in the middle
  of a decision with "Welcome back" and "Create an account" (12.8 builds
  the staff's own way in); "Sign in again" ends the session in every
  Eleva tab of that browser, and the words do not say so; a console
  address with two parameters comes back with the first only.
- Left for a person: a native reader for the Portuguese and Spanish
  sentences before release.
- Owner: engineering
- Related: `execution-plan/remaining-roadmap.md` section 7 (12.7, 12.9);
  `_context/mobbin/library/13-admin/` (20 to 22);
  `packages/auth/src/return-to.ts`

### 2026-12-06: The hourly jobs, after review (13.35 follow-up) (active)

- Owner: founder (engineering)
- Six findings from the review of #474, after it merged to stop the
  per-minute job spending the month's database allowance:
- The tick's database ping gives up after 10 seconds, so a ping that
  hangs cannot stop that hour's jobs (`packages/db/src/ping.ts`).
- The video job goes on at once after a full batch of room sizes that
  got somewhere, as it already did for removals.
- A pass of the event publisher asked for while one was ending is now
  part of the promise `after()` waits for, so the server is not stopped
  in the middle of it.
- A delivery that failed gets its own retry even when the job also goes
  on at once (in the request and in the route; the tick's own run still
  leaves failures to the next tick).
- Daily's failed answers keep their status when the body cannot be
  read, so a 5xx cut short is still "away" and retried soon.
- The entry of 2026-11-23 (13.35) now names its exception to ADR-007.
- Related: #474, ADR-007, `apps/api/src/lib/run-job-at.ts`

### 2026-11-23: Nothing runs on a schedule more often than once an hour, so the database can sleep (13.35) (active)

- Problem: the database is paid for by the time it is awake, and it goes
  to sleep when nothing has asked it anything for about five minutes.
  Since 2026-11-07 a tick ran every minute and another every ten, and
  every one of their eight jobs asked the database something on every
  run, work or no work (six transactions a minute with nothing to do).
  Production's database was awake around the clock: 370 hours in sixteen
  days, six compute-hours a day, about 180 a month, on a plan that allows
  far less. On 2026-11-23 the allowance ran out and every branch of the
  project, production's too, stopped answering. Eleva is a low-traffic
  product: nothing in it needs a clock that ticks every minute.
- Decision (founder, 2026-11-23): "I do not need cron jobs every few
  minutes ... do not overuse the platform with no reason."
- Change (Phase 13.35): **one tick, hourly, on the hour.** The per-minute
  and ten-minute ticks are gone from `apps/api/vercel.json` and from
  `@eleva/config/background-jobs`; their eight jobs run in the hourly
  tick with the four that were there. A test in the list refuses any
  schedule shorter than an hour, and says why.
- **A job on a schedule is now the net under the work, not the way the
  work gets done.** Where a person would notice an hour, the work is
  started when it is created or falls due:

  | What                                      | Was                     | Now                                                                                    |
  | ----------------------------------------- | ----------------------- | -------------------------------------------------------------------------------------- |
  | Emails, calendar entries, call rooms      | Published every minute  | Published by the request that wrote the event, once it has answered                    |
  | A delivery that failed (email not sent)   | Tried again each minute | One run 90 seconds later, then 5 and 15 minutes, then the hourly tick                  |
  | A hold on a slot that lapses              | Swept every minute      | One delayed run at the moment it lapses, asked for when the hold is made               |
  | A hold that was extended                  | Swept every minute      | The job asks to be run again when the next hold lapses                                 |
  | Someone removed from a call, still in it  | Tried again each minute | A minute later, then never more than ten minutes apart, for as long as it takes        |
  | A request to book past its deadline       | Every minute            | Hourly: the deadline is 24 hours, and the expert is refused after it either way        |
  | Stuck Stripe events (an alert, no repair) | Every 10 minutes        | Hourly                                                                                 |
  | A call room that was not made, old rooms  | Every 10 minutes        | Hourly: it looks two hours ahead, and a failed delivery is tried again as above        |
  | Attendance after a session                | Every 10 minutes        | Hourly                                                                                 |
  | Clinic seats counted after a plan change  | Every 10 minutes        | At once when a route changes them; hourly when Stripe's webhook does (before: ~12 min) |

- **How an event is published without a clock.** Whatever writes an
  event to the outbox says so (`domainEventWritten()` in `@eleva/db`,
  nine places). The API listens (`instrumentation.ts`) and publishes once
  the request has answered, with Next's `after()`, so the visitor does
  not wait for it and the transaction has ended. This also covers what
  waited for the tick before: a payment confirmed by Stripe's webhook
  when the browser never came back, an expert's accept or decline, a
  cancellation, a staff decision. A repository test fails when a write to
  the outbox does not say so. No frontend app writes events; all of it
  goes through the API.
- **How a job is run at a moment.** `runJobAt(job, when)` sends one
  delayed message through QStash to the job's own route, the way booking
  reminders already work. The job is the same one the tick runs: it looks
  for what is due, so a message that is early, late or doubled does no
  harm, and one that never arrives is caught within the hour. Items due
  within the same 30 seconds share one message; the message's id carries
  the API's address, so staging and production do not swallow each
  other's. A route is told which run
  it is (`again`) and whether the tick sent it (`tick`), read with one
  Zod schema (`JobRunSchema`).
- **An exception to ADR-007, named.** ADR-007 keeps QStash for periodic
  schedules, and booking reminders were the one exception (delayed
  messages). This adds a second: a delayed QStash message may start a
  job that the hourly tick also runs (`runJobAt`, `runJobAgain`), to do
  work that is due now or to try again after a failure. The job must be
  safe to run early, late or twice, and the tick stays the net under
  it. Durable multi-step work stays where ADR-007 puts it.
- **Trying again after a failure, and where it stops.** A run that left
  work undone asks for the next: 90 seconds, 5 minutes, 15 minutes, then
  nothing, and the hourly tick is the next try. A run the tick started
  does not begin these steps again, or one hold that can never be dealt
  with would cost four runs an hour for ever. The rule is per run: a run
  asked for by a newer hold counts as a first run, so a hold that never
  works is tried a few times more whenever another hold lapses. A backlog is not a failure:
  a run that took a full batch and got somewhere goes on at once (the
  publisher makes up to twenty passes, 500 deliveries, before it asks).
  A full batch in which every item failed does not: it would be the same
  batch again every half minute.
- **Removing a person from a call is the exception, on purpose.** A
  person removed from a health session must not stay in it. The steps
  are a minute, a minute, two, two, five, five, then ten minutes four
  times, and the tick starts them again, so the tries go on for as long
  as someone is still to be put out. One thing changed in the removal itself: a call to
  the video service that times out, is told "not now", or never gets
  through now counts as "still to do" and is tried again (before, the
  route answered with an error and the per-minute job happened to pick
  it up). The route asks for a run on any failure it cannot name, because
  the removal may already be written. A failure is one of three kinds. The service
  could not answer (5xx, "not now", a timeout, no network): tried on the
  dense steps for as long as it takes. The service says we may not (401,
  403: a changed key, a closed account): reported to Sentry for a person
  to look at and tried by the hourly run, since asking more often would
  not change the answer. Anything else: reported, tried on the three
  ordinary steps, then hourly. While the service is away this costs
  about eleven runs an hour and keeps the database awake about forty
  minutes of each hour, on purpose.
- The tick moved from five past the hour to the hour, where the two-hourly
  and daily QStash jobs already run, so that they share one waking.
- **What this should cost, as an estimate and not a measurement:** about
  24 wakings a day of five to six minutes each, a little over two hours
  awake, about half a compute-hour a day and 17 a month. On top of that,
  and not counted: real visits; one more waking for each hold (its run
  five minutes later); two reminder messages for each booking; Stripe's,
  Daily's and Resend's webhooks; the daily probe. To be read from Neon
  after the first week on production.
- **What a visitor may notice:** the first request after a quiet spell
  waits for the database to wake, which it did not while it never slept.
- **Not proven, because nothing here could be run against a database or
  the queue** (the database is not answering until 2026-12-01): that
  `after()` is reached from inside a transaction on the real driver; the
  query that finds the next hold to lapse; that a delayed message reaches
  a job route and is accepted; that twelve jobs starting together wake
  the database in time (five connections, ten seconds to connect). Each
  has unit tests around it and none has run for real. The first booking on staging after the merge is the
  check: the confirmation email with no tick in between, and the hold of
  an abandoned checkout released about five minutes later.
- Known limits. A hold abandoned at the pay step is released when it
  lapses only if the queue delivers; if it does not, within the hour
  (before: within a minute). A hold usually costs one to three queue
  messages; more when the visitor extends it several times, and one
  every ten minutes while a payment is still settling at the bank, for
  two hours after the hold was made and hourly after that. They
  count against QStash's daily allowance, which per-minute schedules used
  up on 2026-11-07; at this traffic that is far below it. Where no queue
  is set up, every one of these is lost and the work is hourly: the API
  says so once in its log. Work with a long
  deadline (a request to book, an account deletion) is now late by up to
  an hour and no more.
- Slower than before when something is down, and by how much. Stripe
  away for more than about twenty minutes after a hold lapsed: a checkout
  abandoned at the pay step keeps its slot (its unpaid booking holds it,
  the lapsed hold does not) until the next hourly run after Stripe is
  back (before: a minute). A delivery that keeps failing
  reaches its tenth and last try after about six hours (before: about an
  hour). The video service away for more than a quarter of an hour: a
  removed person can stay up to ten and a half minutes after it is back
  (before: a minute); a removal the service refuses, or one made while
  the queue itself is down, waits for the hourly run. The queue is now
  the only fast path: before, nothing fast depended on it.
- The hourly tick asks the database one thing before it starts the
  twelve jobs, so that they do not all start against a database that is
  still waking.
- Operator: after the deployment, the Cron Jobs page of `elevacare-api`
  lists three jobs, not five. `BETTERSTACK_HEARTBEAT_URLS`, when it is
  set up (O-3), has no `tick-minutely` or `tick-10min`: 20 jobs are
  listed and 19 run. Nothing to run for QStash.
- **Merge this first when the database answers again** (after #467, which
  it is built on). Until it is deployed, production's per-minute tick
  starts spending December's allowance from the first minute of the
  month, at six compute-hours a day.
- Owner: engineering
- Related: `packages/config/src/background-jobs.ts`;
  `apps/api/src/lib/run-job-at.ts`, `publish-domain-events.ts`;
  `packages/db/src/domain-event-signal.ts`;
  `execution-plan/remaining-roadmap.md` (O-2); the entry of 2026-11-07
  that moved the ticks to Vercel Cron

### 2026-11-23: Every background job reports that it ran (13.18) (active)

- Problem: 7 of 23 job routes sent a heartbeat, in three different ways,
  and to an address that Better Stack does not have. The helper built
  `one base address + /job-name`; Better Stack gives each heartbeat its own
  secret address, so no job could ever have reported. The setting was never
  configured, so nothing was lost.
- Change (Phase 13.18): one list, `@eleva/config/background-jobs`, names
  every job: 22 on a schedule (with how often each is expected and how late
  it may be; 21 run today, `retention-sweep` waits for the DPO) and 3 that
  run on demand (with the reason no monitor can watch
  them). One wrapper, `reportedJob` in `apps/api`, is on every job route. One
  reporter, `reportJobRun` in `@eleva/observability`, sends the report. The
  old helper and its seven calls are gone.
- **What is reported.** A run that answers 2xx is reported as done, also
  when it had nothing to do. A run that answers 5xx or throws is reported as
  failed (Better Stack's `/fail`), with the status and nothing else: no
  error text, because it can name a person. A caller who is refused (401,
  422, 429) reports nothing, so a stranger cannot make a job look alive or
  broken. One exception: when the server itself is set up wrong (its secret
  for these routes missing, or its environment invalid), a call fails
  before the caller is checked; the job cannot run at all then, and it is
  reported as failed. A tick reports as `tick-{cadence}` that the schedule
  fired and every job was called; a job that failed inside it has already
  said so. A tick that breaks before it has called every job reports
  failed.
- **Each failed attempt is reported, also one QStash will retry.** The alert
  comes early and the retry that succeeds clears it. Chosen over waiting
  for the last attempt, which is 33 minutes later for a payout job.
- **Reporting cannot hurt a job.** Two tries of four seconds, then it gives
  up and logs why without the address, which is a secret. It is awaited
  before the job answers, so the platform cannot cut it off; the cost is at
  most eight seconds on a run where the monitor is down, and sixteen for a
  tick, which reports for itself after its jobs have.
- **Setting.** `BETTERSTACK_HEARTBEAT_URLS` replaces
  `BETTERSTACK_HEARTBEAT_URL`: a JSON object of job name to that job's
  heartbeat address. Unset, or with no address for a job, that job reports
  nothing. A wrong value (not JSON, not https, an address with a `?` or `#`
  part or already ending in `/fail`, one address given to two jobs, an
  unknown job) is logged once and never stops a job. A name that is not a
  job is counted, not printed: it may be an address put on the wrong side.
- **How late is late.** Vercel Cron may skip a run and never retries, so
  jobs it starts wait for two missed runs (every minute, every ten minutes)
  or one (hourly, daily). QStash does not skip; it retries for about 33
  minutes, so its jobs wait one hour, which is less than one missed run on
  purpose. `retention-sweep` is marked as not registered yet (it waits for
  the DPO), so 13.19 must not create its monitor.
- **On-demand jobs** have no monitor. Two of them (`dsar-export`,
  `booking-reminder`) answered 500 on a failure without telling anyone;
  their routes now send the failure to Sentry.
- Tests fail when a job route does not report under its own name, when a
  route file sits anywhere the scan does not know, when a job is in the
  list with no route, when a period does not follow its schedule, and when
  a schedule changes in `vercel.json` or `infra/qstash` and not in the
  list. The tick table does not compile when its jobs differ from the
  list's.
- **Two jobs said "done" when the whole run had failed; they no longer
  do.** `slot-reservation-expiry` swallowed a failure to read the list of
  holds (the database down) and answered 200; `invoicing-retry` did the
  same when the whole platform-fee backfill threw, and only wrote it to the
  console. Both now send it to Sentry and throw, so the route answers 500
  and the run is reported as failed. What stays as it was: one hold or one
  invoice that fails inside a run is counted and sent to Sentry, and the
  run is still done. (For a platform-fee invoice that was true of the
  count only: its failure was written to the console. It now goes to
  Sentry the same way an expert invoice's does.) In `invoicing-retry` the expert-invoice part runs
  first and stands when the backfill fails.
- **Known limit: "done" means the run ended, not that every item worked.**
  Jobs that work through a list count each item that fails and still
  answer 200. If every item fails (Stripe down for a whole run of
  `slot-reservation-expiry`, `process-expert-transfers` or
  `seat-sync-sweep`), the run is reported as done and only Sentry shows it.
  `booking-request-expiry` and `crm-follow-up-due` write item failures to
  the console only. Making "every item failed" a failed run changes what
  five jobs answer, payments among them, so it is a slice of its own.
  A manual run of `stripe-toconline-reconciliation` for another month also
  reports done, which restarts the monthly monitor's clock.
- **Not built, and not claimed:** no heartbeat exists in Better Stack and
  the setting is empty everywhere, so today no job reports anything. The
  operator account is O-3 and the script that creates the heartbeats from
  the list is slice 13.19. Better Stack's free plan covers 10 monitors and
  heartbeats; 22 jobs need a paid plan or a choice of which to watch.
  Nothing was run against Better Stack: the address shape, `/fail` and the
  404 for an unknown token are from its documentation and a probe with a
  made-up token.
- Read before building: Better Stack's heartbeat guide and API
  (betterstack.com/docs/uptime/cron-and-heartbeat-monitor), Sentry's Cron
  Monitors for Next.js, Vercel's cron delivery rules ("best effort", may
  skip, may deliver twice, no retry), QStash's retry rules, and
  Healthchecks.io and the SRE book on monitoring scheduled jobs. Sentry
  Cron Monitors were the alternative: more per job, but one more paid item and the same
  vendor that reports errors. The reporter has one seam, so a second place
  to report can be added without touching a job.

### 2026-11-23: Staff queues have pages, and reading one is on record (12.6) (active)

- Change (Phase 12.6): the two staff queues (clinic verifications, licence
  reviews) asked the API for the whole queue and showed every row; the
  licence one stopped silently at 200. Each now shows 25 rows a page, says
  where the reader is ("Showing 26 to 50 of 112") and links to the pages on
  either side. The API returns one page with `total`, `page` and `pages`,
  so a staff member is sent no more names than the page they asked for.
- **Each read of a queue page is recorded** (`clinic_verification.listed`,
  `partner_application.listed`): who read, which page, how many rows, and
  how the read was authenticated (`via`: a browser session, a token or a
  key), in
  the same transaction as the read, so nothing is shown when the record
  cannot be written. Never the names. A page spans many clinics or
  practices, so the record sits under the staff workspace of the reader. A
  key walking every page and a person paging must not look the same
  afterwards (the second panel's finding). `via` tells a key from a
  session; it cannot tell a person from a script that holds their session
  cookie: that takes a look at how many pages one reader took and how
  fast, which the breach runbook now names.
- **A record means "served", and care was taken that it means no more.**
  Nothing fetches a queue ahead of the reader: the pager's links and the
  "back to the queue" links on a review are never prefetched, and the tab
  title is built from the address, not from a read (the first version read
  the queue for the title, and Next can ask for a page's title before a
  visit: the review caught it). The guarantee is `prefetch={false}` on
  those links, which Next documents as never fetching ahead, and the
  title's unit test: the browser test below ran on the dev server, where
  Next fetches nothing ahead anyway, so its "resting on a link" steps
  cannot fail for that reason. Two mismatches remain. Recorded twice: an
  address with a page past the end is read, then the reader is sent to
  the last page and that is read too. Shown again without a record: Back
  shows the rows the browser kept, with no new read. The brief asked for
  "Page 2 of 5" in the tab title; it says "Page 2", because knowing the
  5 would take a second, recorded read.
- The page is in the address (`/clinics?page=2`), so Back, a reload and a
  shared link show the same rows. Page 1 has no parameter. A value that is
  not a page goes to page 1, and a page past the end (the queue shrank
  after decisions) goes to the last page: never an empty table with a
  pager. A number too large to be a page (`?page=123456`) is past the end
  like any other. The clinic queue keeps its order (to check first, oldest
  first). The licence queue was oldest first across every state, so listed
  experts with no licence on file sat on top and a licence to check could
  be on any page: it now puts the licences that wait on staff first too.
  Both use the row's id to settle ties,
  so in a queue that does not change a row is never on two pages or on
  none. When a filing is decided while someone pages, the rows after it
  move up by one and the next page starts one row later: the reviewer can
  miss a row until they come back to the top. The rows and the count come
  from one statement (`count(*) over ()`), so they describe the same
  moment: the first version counted, then read, and a filing decided in
  between could come back as an empty last page with no way back (the
  review caught it). A page with no row at its place is looked for again
  from the top of the queue, `readPage` in `@eleva/config/pagination`.
- Design: three Mobbin references saved first (`13-admin/17` to `19`: range
  and total beside Previous and Next in words; a count on the queue itself;
  the count of the filtered list). Previous and Next, not "Load more": a
  reviewer opens a filing, decides and comes back, and the place in the
  list must survive that (with the browser's Back: the link on a review
  goes to the top of the queue, where the next filing to check is). On the
  last page the footer says so in words. A list that fits on one page shows
  the range and no controls. The title of the tab names the page ("Clinic
  verifications · Page 2"), and focus moves to the heading after a page
  change, which then reads the range.
- Shared, because the clinic's list of sessions (11.13) needs the same:
  `pageWindow` and `parsePageParam` in `@eleva/config/pagination`, `Pager`
  and `FocusHeadingOnChange` in `@eleva/ui`, a table-shaped loading state
  in `@eleva/dashboard`.
- Proof: unit tests for the paging maths (an empty queue, a page past the
  end, a queue one row shorter than when the address was made, a queue that
  keeps shrinking), the pager and both routes. The console has its first
  unit tests (`apps/admin` had no test runner): what each address does, the
  footer's words in each case, and that asking either queue for its tab
  title reaches no API. On Postgres (the dev branch here, the pull
  request's branch in CI), both queues return one page, pull a page past
  the end back to the last, and leave a record of each read with no name
  in it; 26 clinic filings sent at the same moment come back 25 and then 1
  in id order; 26 listed profiles made at the same moment are each on
  exactly one page, with every licence to check before them.
- **In the real console** (`e2e/admin-clinics.spec.ts`, opt-in, local API
  and console on the dev server, signed in as staff, 51 filings seeded): 25
  rows and "Showing 1 to 25 of N"; Next is a link to `?page=2`, a page in
  the middle with both ways on; the tab reads "Clinic verifications · Page
  2"; the keyboard's place is the heading, described by the range, as the
  table is; **two pages served leave exactly two records, both
  `via: cookie`**; a reload keeps the page; a filing opened from page 2
  and the browser's Back show page 2 again with no new record;
  `?page=999` and `?page=123456` end on the last page with
  the end sentence; `abc`, `0` and `1` end on the clean address; opening a
  filing and resting on its link back reads nothing, pressing it reads
  once; the first and second page's sentence in Portuguese and Spanish; a
  phone in the dark theme with nothing running off the side; a control
  reached with Tab, for the focus outline. Captures in
  `design-audit/captures/2026-11-23-staff-queue-pager-after/13-admin/`
  (the queue before this slice is `2026-11-21-admin-clinics-after/13-admin/01`).
  `pnpm e2e:pager` (6 cases) still covers each state of the footer on a
  playground page, at 320 and 375 px.
- Not proven: the loading skeleton against the real page (no capture), the
  licence queue in a browser (same components, clinic queue proven), and
  anything on staging.
- **The sentence staff read is interim.** The entry screen said that what
  staff change is recorded; it now says "What you open and what you change
  is recorded in the audit log", because leaving the old one would have
  claimed less than what happens. Only people who arrive from another
  workspace see that screen. The brief held this wording for P-03, and
  nobody has approved it: the formal notice to staff, in words the DPO
  chooses and shown to every staff member, has to exist before the console
  is used in production. Also for the DPO (P-02, P-03, P-07), named in the
  retention matrix: how long `.listed` and `.opened` records are kept; who
  may read colleagues' access records, who must review them and how
  often; whether a token or an API key should read these queues at all
  (the code allows it and labels it; a key cannot decide); whether logging employees' reads
  needs a review under employment law; whether a record per page (which
  cannot say whose rows were on it) is enough; the record of processing
  that names staff as data subjects of the access log.
- The API takes `?page=` by the rule the console's addresses follow
  (digits, from 1) and refuses anything else, a repeated `page` and an
  unknown parameter included. The OpenAPI parameter says the default, the
  limit and what a page past the end returns.
- Judges, blind, against the design brief. First commit: engineering 7.0,
  UI 7.2, UX and writing 8.1, trust and accessibility 7.8 (the title's
  read, no test with a second page, captures taken before the controls got
  their border). Second panel, after those fixes and the reviewers'
  (Greptile: an empty last page when the queue shrank between the count
  and the read; CodeRabbit: a heading that kept a description): 8.0, 7.8,
  8.2, 8.1. Its findings are what the third commit answers: the licence
  queue's order, `via`, the console's tests and the real-console proof,
  the licence queue's second page on Postgres, the skeleton in columns,
  the end sentence that wraps whole, wider controls on a phone, the
  Spanish and Portuguese of the staff sentence, and this entry's plain
  statement that the sentence is interim. Third panel: engineering 8.6, UI
  8.4, UX and writing 8.6, trust and accessibility 8.5. From it, in the
  fourth commit: columns of a fixed width, so a page with longer names
  does not move them; a footer as tall with controls as without, and under
  the loading state; a focus outline on the controls that can be seen in
  the light theme; taller controls on a phone; the licence queue's order
  in the API description and the breach runbook's list of audited reads,
  both of which still said the old thing; a page pattern in the API
  description that refuses what the API refuses; a reason on the 422 for a
  repeated `page`; a heading that no longer takes focus on a later return
  to a queue; and a browser test with a real middle page, the browser's
  Back, and the main sentence in all three languages. Not scored again.
- Left for later, each from a judge: DM Sans as shipped has no tabular
  figures, so the range's width moves with its digits (the class was
  removed; a font build with them is a kit change, 13.32); the pager's
  visible border should become the kit's outline, not a one-off (13.32);
  numbers and dates use `pt` and `en`, not `pt-PT` and `en-IE` (one line in
  `@eleva/dashboard` that changes every dashboard, so its own slice); the
  total is only in the footer; paging by "after this row" would stop a
  colleague's decision from moving rows between pages; the console's
  proxy sends a signed-out person to sign in with an address the sign-in
  page cannot return to, so a deep link is lost (12.7 touches this).
- Owner: engineering (the queues, the record, the proof); DPO (the notice
  to staff, how long the records are kept and who reads them: P-02, P-03,
  P-07); founder (whether a key may read a staff queue)
- Related: `docs/eleva-v3/data-retention-export-matrix.md` (staff access
  records under "Expert licences" and "Clinics");
  `docs/eleva-v3/legal/breach-response.md` (what a walk through a queue
  looks like in the audit stream); `execution-plan/remaining-roadmap.md`
  section 7; the design brief's references in
  `_context/mobbin/library/13-admin/` (17 to 19)
- Next review: before the console is used in production (the notice to
  staff)

### 2026-11-22: Every clinic subscription has a seat item (11.7) (active)

- Change (Phase 11.7): a clinic's subscription got a seat item only when it
  was created with a seat count, and nothing ever sent one. A new clinic has
  no seats, so it had no seat item, and the seat sync answered "nothing to
  do" for ever: the seat limit worked (it is checked in our database) but
  Stripe never billed a seat. Now:
  - a clinic subscription is created with its seat item, at the number of
    seats the clinic has, zero included;
  - the seat sync creates the item when the clinic's current subscription
    has none, and sets its quantity to the count;
  - the subscription webhook asks for a sync when a clinic plan becomes
    current (paid in Checkout) and whenever a current clinic plan has no
    seat item, so a clinic from before this slice is repaired at its next
    Stripe event or seat change. The first version repaired on a timer
    instead; the review showed it would have asked Stripe every ten
    minutes, for ever, about any subscription it could never fix.
- **Seats are counted by Eleva, never by the request.** `quantity` is gone
  from `POST /billing/checkout` and `POST /billing/subscribe`: the number is
  the members with a published service. A plan change sends the seat
  quantity outright (Stripe resets a moved item to 1 otherwise, which would
  have billed one seat whatever the clinic had).
- On the same path, found by the research and fixed here because the slice
  could not be right without them:
  - the sync picked one of the clinic's subscription rows at random, and a
    clinic usually has an unpaid one from provisioning beside the paid one.
    It now uses the current one (active, trialing, past due), by the same
    list as the seat limit;
  - Stripe was called inside the audit transaction. It is called first, and
    the transaction opens only to record the answer;
  - a canceled subscription was retried every ten minutes without end. No
    current subscription now means nothing to do;
  - every subscription webhook erased the "sync pending" mark. The mirror
    keeps it;
  - Checkout sent the same idempotency key for a person and a plan all day,
    which hands back a finished session and errors when anything differs.
    The key now follows the request and the attempt: the same request
    within ten minutes is the same session, a later one is a new one.
  - a plan change counted and wrote the seats outside the clinic's seat
    lock, so a seat change at the same moment could be overwritten by the
    older count (Greptile). It now runs under the same lock as the sync.
- Checkout saves what the buyer types (`customer_update`): the customer
  already exists, made by provisioning without an address, and without this
  the company name, the address and with them the VAT number were not saved
  on it.
- Stripe, asked in test mode on 2026-11-22 (API `2026-04-22.dahlia`): a
  subscription accepts a seat item at quantity 0; adding one to an active
  subscription at 0 works and repeats safely with the same key; Checkout
  refuses a line at 0 ("must be greater than or equal to 1"), so at zero
  seats the line is left out and the sync adds the item once the
  subscription is active; Stripe itself refuses a second item with a price
  the subscription already has; going from 0 to 2 seats adds prorated lines
  to the next invoice.
- **Not proven, and it blocks the next slice: Checkout itself.** In the test
  account every Checkout with automatic tax is refused: "You must have a
  valid head office address to enable automatic tax calculation in test
  mode." So `customer_update` and the whole "clinic pays, becomes active,
  gets its seat item" journey were not run. Operator: set the head office
  address in the Stripe test account's tax settings (and check the live
  one) before 11.8.
- For the accountant (A-03): proration is unchanged, and is now one named
  constant. A clinic that already has seats will see prorated seat charges
  on its next invoice the first time the sweep gives it a seat item. No
  such clinic is known today.
- Also corrected: the API text said `ui_mode=embedded` (the code sends
  `embedded_page`); `.env.example` pinned Stripe API `2023-08-16`, which
  predates `embedded_page` (what is deployed is still the operator's check,
  O-5); the unused "metered seat" branch and its comments are gone.
- A sync that sends nothing now says why (not a clinic, no current
  subscription, nothing to bill in Stripe, gone in Stripe), in its result
  and in its audit record.
- Proof: `@eleva/billing` unit tests (seat sync: 14 cases with a recording
  gateway; the Stripe side of the seat item and the order of Stripe and
  database work: 10; subscription items, Checkout parameters and plan
  change: 10; the rule for when the webhook asks for a sync: 4). On
  Postgres (`seat-sync.integration.test.ts`, the dev branch here and the
  pull request's branch in CI): the webhook's mirror for unpaid, paid, late
  and repeated events; the mark set once and kept while Stripe's metadata
  replaces the rest; seats billed on the paid subscription and never the
  unpaid one beside it; the new item stored on that row only; nothing sent
  once the plan has ended.
- Judges, first commit: payments 7.6, engineering 7.3 (the timer above; new
  queries that had only run against mocks; a comment that claimed a boot
  check that does not exist). The second commit answers those and was not
  scored again.
- Left open on this path: nothing stops a clinic that already pays from
  opening Checkout again (11.8).
- An old subscription with a metered seat item (the earlier design, which
  no price uses now and no subscription is known to carry) is left as it
  is: the sync never adds a licensed item beside it, which would bill the
  same seats twice, and never asks about it on every event (CodeRabbit).
- Declined for now, from CodeRabbit: refusing at boot a `STRIPE_API_VERSION`
  older than `2026-03-25`. Nobody has confirmed what is deployed (O-5); if
  it is the old value, that check would stop billing at the next deploy.
  It belongs with the operator's answer.
- Not in this slice: the Billing page and a guard against a second Checkout
  for a clinic that already pays (11.8); whether provisioning should keep
  creating an unpaid clinic subscription that expires in 23 hours;
  `POST /billing/subscribe` reads a field of the invoice that the installed
  SDK no longer has.
- Owner: engineering; accountant (A-03); operator (the test account's
  address, O-5)

### 2026-11-23: The route guard has its own tests, and a list of what counts as validation (13.4) (active)

- Change (Phase 13.4): `pnpm check:route-guards` holds every API route to
  its declared policy, and had no test of its own: all its logic ran at the
  top of the file and ended in `process.exit`. It now exports its logic and
  has 12 tests (`scripts/check-route-guards.test.mjs`, run by
  `pnpm test:scripts` in CI): each auth mode, the policy shapes it refuses,
  rate limit, BotID, and the rule below.
- **"Validates the request" was a list of what does not count.** A mutating
  route passed when any `.parse(` appeared whose receiver was not one of
  eight names, or an audit wrapper, or two helper names that do not exist,
  anywhere within two imports. So another library's `parse`, an output
  schema, or a shared module that happened to parse something, each let a
  route through. It is now a list of what counts (`REQUEST_VALIDATION`): a
  Zod parse on a schema (a name ending in `Schema`, or an inline `z.…`
  chain) that is not inside the building of a response, or
  `rejectUnexpectedBody()`, in the route file or a handler beside it.
- The new rule found two routes that validated nothing, and both are fixed
  here: deleting a schedule override and disconnecting a calendar took the
  path id as sent. Each now refuses an id that is not well formed (422).
  The first also answered a failure with the caught error's own message;
  it now logs it and answers with the code. No route was given an
  exemption: the only one is still Better Auth's own handler.
- An audit wrapper no longer counts as validation: recording a write says
  nothing about what was written.
- What the rule still cannot see, each pinned by a test: it reads the
  file, not each handler, so one method's parse covers another method of
  the same route; it does not know that the value parsed came from the
  request (only that it is not `process.env`), that every path id is
  parsed, or that the result is used; and for rate limit, BotID and auth a
  call written inside a string still counts.
- So "two routes that validated nothing" is true by file, not by handler.
  The review found four `DELETE` handlers that pass on another method's
  parse and still use their path id as sent: `expert/locations/[id]`,
  `expert/schedules/[id]`, `expert/event-types/[id]` (which also answers a
  failure with the caught error's message) and
  `expert/event-types/[id]/modes/[modeId]`; and `expert/schedule/overrides`
  (the list route) answers a failure with the error's message too. They are
  the next slice on this track (parse every path id, never answer with an
  error's own words), with a rule per handler to go with it.
- The guard also follows `export { POST } from "./handler"` now, as it
  followed imports. And a shared module under `apps/api/src/lib` counts for
  neither auth nor validation however its import is written: `../../lib/x`
  used to slip past a rule that looked at the spelling (Greptile).
- The script also fails when it finds no route at all (a wrong path used
  to pass with "0 routes").
- Proof: `pnpm test:scripts` (27 tests, 13 new); the guard passes on the 166
  routes; route tests for the two fixed routes.
- Judge: 8.0 at the first commit (a parse of the environment still counted;
  the per-file limit was not said). The second commit answers both and was
  not scored again.

### 2026-11-23: Preview database branches expire by themselves (13.28) (active)

- Change (Phase 13.28): a pull request's Neon branch (`pr-N`) was deleted
  only when the pull request closed, or by the nightly sweep if that delete
  failed. A pull request left open kept its branch for as long as it stayed
  open, and on 2026-11-21 six open ones used every branch the project has,
  so the database job failed. Now the job gives the branch an expiry each
  time it runs: Neon deletes it by itself seven days after the last run
  (`NEON_PR_BRANCH_TTL_DAYS`), and a later push makes it again.
- Seven days: the branch is used by this job only (Vercel previews use the
  `preview` branch), so losing it costs one re-run; it is far inside Neon's
  30-day maximum; and work in review does not lose its branch over a
  weekend.
- The expiry is written with one call to Neon's API, to a branch whose name
  is `pr-<this pull request>` and which is neither the default branch nor
  protected; anything else stops the job. Neon itself refuses an expiry on
  a default or protected branch, and on a branch with children (`preview`
  while any `pr-N` exists).
- Neon accepts it: this pull request's own run printed the branch before
  (`"expires_at":null`) and after (`"expires_at":"2026-11-30T00:10:53Z"`,
  `"ttl_interval_seconds":604800`). Its API reference marks the field early
  access, so if Neon ever refuses, or cannot be reached, the job warns and
  goes on: the delete on close and the nightly sweep still apply. Only a
  branch that fails the check above stops the job.
- The expiry is set by that call and not by the action that creates the
  branch, which also takes one: a refusal there would fail the create, and
  with it the database job of every pull request. The cost is that a job
  which dies between the create and this step leaves a branch with no
  expiry until its next run.
- The job that deletes the branch on close now looks for it first, and is
  green when the branch is already gone (expired, or swept).
- Not changed: the nightly sweep; the limit of three open pull requests
  (an expiry frees a forgotten branch, it does not raise the limit).
  Operator: which Neon plan the project is on (O-2), and whether the
  production branch is marked protected in Neon.
- Owner: engineering

### 2026-11-22: An API key identifies its owner again, and no session can make one (12.5) (active)

- Change (Phase 12.5): signing in to the API with a key read `key.userId`,
  a field the installed key plugin (Better Auth 1.7.18) no longer returns,
  and took `referenceId`, which is now the owner's own id, for the
  organization. No key could authenticate as anyone: a valid one ended in 403. It failed closed, but "every endpoint works for agents" did not hold
  for keys. TypeScript could not see it because the plugin's answer was
  typed by hand; the key record is now typed from the plugin.
- What a key is now: it stands for **the person who owns it**, with what
  that person may do at the time of the request. The plugin checks the key
  and nothing about its owner, so the owner is read on every request: a
  person who is banned, deleted or never verified their address is refused,
  and so is a key that names anything but a person (an old row, or a key of
  another configuration). The key names no workspace. The request does
  (`x-eleva-org`, checked against the owner's memberships), or the owner's
  default one is used, as for a session. This replaces the Phase 2 plan of
  keys "scoped to an org", which the plugin no longer supports in that
  form.
- **Fixing keys would have opened a door, so the door is shut: read this.**
  A key does not expire, and it outlives a sign-out and a password reset.
  Until this slice that did not matter, because no key worked. With keys
  working, anyone holding a session for a few minutes (a stolen cookie)
  could have made a key through `POST /auth/api-key/create` and kept the
  account for good, with no screen where its owner could see or revoke it.
  So that endpoint is now off (404). A key exists only when it is issued on
  the server (`auth.api.createApiKey`), which no code does yet. In effect
  keys are correct and proven, and switched off at the source, until there
  are rules for them (below) and a screen.
- Keys made before 2026-11-24 are refused (`API_KEYS_ISSUED_FROM`). The
  endpoint was open to any signed-in person until this slice, and nobody
  has looked at whether `auth.apikey` holds rows in staging or production:
  without that line, whatever was made while the door was open would have
  come alive on deploy. Operator: those rows can be deleted.
- A key is also refused where a signed-in person is the point: a staff
  decision (403 `STEP_UP_REQUIRED`, "An API key cannot decide"), and staff
  approving, holding or releasing a payout or refunding as staff. The
  review routes had accepted a key "issued on purpose" (12.4), on a path no
  key could reach; that line is reversed here and is the founder's to
  confirm or undo. Reading the review queue or a filing still takes a key.
  Onboarding, switching workspace and closing a practice already refused
  one. The OpenAPI spec no longer lists the key scheme on those operations.
- The staff guard on new credentials is tighter in two ways. It read the
  session from the 5-minute cookie cache, and Better Auth keeps the first
  answer for the rest of the request, so a session revoked a minute earlier
  (signed out elsewhere, banned, password reset) could still act; both reads
  now go to the session store. And a cookie or bearer token that the store
  no longer knows is refused by the guard itself (401), because the
  endpoint behind it may still read the browser's cached copy.
- The plugin's own limit, 10 verifications a day for each key, is off: the
  API already limits each caller, and ten calls a day stops an agent before
  lunch.
- For agents: the OpenAPI spec names `x-api-key` as a scheme, says keys are
  issued by Eleva for now, and no longer says a key is a Bearer token with
  an `elk_` prefix.
- Proof: `auth-keys.memory.test.ts` runs Eleva's own auth configuration
  (the same plugins and request hook as production, through a seam that
  swaps the database and refuses to run in a deployed app) on Better Auth's
  in-memory adapter, with the Postgres lookups served from the same
  in-memory tables. 18 cases: no session can make a key; changing a key
  with a cookie, a bearer token and both, for sessions from today and older
  ones; whose session the endpoint acts for when two arrive together, which
  proves the guard runs before the plugin hooks; a revoked session holding a
  cached copy; and signing in with a key that is unknown, deleted, disabled
  or expired, whose owner is banned, deleted, unverified or out of the
  workspace, past ten requests, with a cookie or bearer beside it. Undoing
  the fixes made four of them fail. The unit tests no longer mock the shape
  the plugin dropped.
- Not proven: against Postgres or the deployed auth server (the in-memory
  run leaves out `databaseHooks`, which provision and audit there); a staff
  decision or payout made with a real key end to end (the routes are tested
  with a key's identity, not a key).
- Staff routes that would still take a key, to settle before key creation
  comes back or invoicing opens: replaying a platform-fee invoice
  (`invoicing/platform-fee`, two routes, which write rows and events and
  move no money), and reading platform-fee invoices, the accounting
  reconciliation and the payouts list.
- **What opening keys will mean, for the founder to decide (with F-03).** A
  key reaches everything its owner can do: session records, the data
  export, account deletion, Stripe account sessions, payouts and refunds of
  their own practice. Before `POST /auth/api-key/create` comes back: should
  keys expire by default; should a password reset or "sign out everywhere"
  revoke them; should a key carry a narrower scope than its owner or be tied
  to one workspace (today a leaked key would reach every workspace of its
  owner); may a key ever make a staff decision or move money as staff. A
  screen to list and revoke keys comes with it.
- Left for later: `auth.apikey.user_id` is no longer written by the plugin,
  so deleting a person no longer deletes their keys through the foreign key
  (a key is refused at once, and the account purge deletes by either
  column, but an erased account leaves the key's name and metadata behind);
  `auth.apikey.key` has no index; the typed client has no option for a key;
  `x-eleva-org` is not a documented parameter of the spec.
- Owner: engineering (the fix); founder (the questions)

### 2026-11-22: A slow rate-limit store no longer lets public requests through (13.3) (active)

- Change (Phase 13.3): the limiter treated only a thrown error as "the
  store is down". The library answers "allowed" when its store is slower
  than its timeout (five seconds by default), and the Redis client retries
  a dead connection for about four seconds before it throws, so in most
  real outages public and webhook requests waited five seconds and then
  went through. Now every limiter is built with a one-second timeout
  (`RATE_LIMIT_STORE_TIMEOUT_MS`), and a timed-out answer is read before
  "allowed" and takes the same path as a thrown error.
- What each class does when the store is silent (not configured, threw, or
  timed out) is unchanged in policy: `public`, `publicSsr` and `webhook`
  answer 503 `rate_limit_unavailable` with `Retry-After: 30` on Vercel
  production and preview; every other class lets the request through, and
  now after one second, not five. Local development and CI stay permissive.
- No limit changed: `public` is still 10 a minute (a test pins it). The
  numbers and whether signed-in classes should refuse are the founder's
  call (F-08).
- Who is refused while the store is silent, on production and preview:
  everyone on a public route, which includes confirming a booking after
  payment, a guest joining a session, and the profile pages `apps/web`
  renders; and the Daily and Resend webhooks. That was already the rule for
  a store that failed fast; it now also holds for one that is slow.
- **Webhooks are the cost of this rule, and an operator must act on it.**
  Both routes are signed, so the limiter is not their only guard. Daily's
  default retry type, `circuit-breaker`, stops delivering after three
  failed deliveries and the webhook stays `FAILED` until it is re-activated
  (Daily's docs, read 2026-11-22; not tested here). The production webhook
  was created on 2026-10-30 with that default. A slow spell of the store
  during live sessions could therefore switch off `meeting.*` and
  `participant.*` events. `operator-tasks/daily-setup.md` now creates the
  webhook with `retryType: "exponential"` (Daily then never switches off
  and retries each event for about 13 minutes) and has the one command
  that moves the existing webhook to it: **operator, run it before real
  sessions depend on these events.** Still to decide under F-08: whether
  `webhook` stays among the classes that refuse. After any burst of the
  log line below with `class: "webhook"`, check the webhook is `ACTIVE`.
- For agents: `rate_limit_unavailable` is now in the OpenAPI spec, on every
  operation of those three classes and on no other. A test walks the route
  files and fails in either direction.
- One log line from Eleva each time the store is silent: the cause, the
  class, whether the request was refused. Never the caller's address or id,
  never an error message. It is one line per request, with no sampling and
  no alert yet (13.19). The library's own analytics write can still warn
  with the caller's key when that write fails; that is older than this
  change and is left to 13.17.
- A check that timed out is not cancelled: the store may still count it, so
  a caller who retries at once can meet a 429 after the store recovers.
- Proof: `apps/api` unit tests: the three causes give the same 503, with
  the route's headers and no limit headers; a limiter that cannot be built
  gets the same answer; a caller already over the limit still gets 429; and
  one test drives the real library against a store that never answers, with
  a fake clock: nothing at 999 ms, at 1 000 ms the public request is refused
  and the signed-in one goes through.
- Not proven: against Upstash itself. The store is recorded in
  `eu-central-1`, the API's own region (`legal/fact-sheet.md`), but nobody
  has measured its latency from there. If it is often slower than a second,
  public visitors are refused during those spells; the log line gives the
  rate after deploy.

### 2026-11-22: "Try again" works on every error page (13.2) (active)

- Change (Phase 13.2): the error page of the six dashboards (`RouteError` in
  `@eleva/dashboard`) and the full-page fallback of all eight apps
  (`GlobalError` in `@eleva/ui`) read a prop named `unstable_retry`. Next
  16.4.5 passes `retry`, so "Try again" had no handler on 14 pages. Both now
  take Next's own type (`ErrorInfo` from `next/error`): a renamed prop fails
  typecheck from here on. The roadmap named one file; the fallback had the
  same fault.
- What a reader sees: a calm card in place of the red one. "We couldn't
  load this page", "Try again" (it says "Trying again…" while the page
  loads, and "Still not loading. It may need a minute." when it fails
  again), "Go to dashboard", and a line to write to support with a
  reference that can be copied. Offline, the page says so and the button
  waits for the connection. "Your data is safe" is gone: the page cannot
  check it. Nothing the error itself says is ever shown.
- Design: three Mobbin references saved first (`09-trust/15` to `17`: the
  error inside the app, a reference that can be copied, two actions in a
  clear order). Captures before and after are in
  `design-audit/captures/2026-11-22-route-error-{before,after}/`.
- Proof: unit tests in `@eleva/dashboard` and `@eleva/ui` (the button calls
  `retry` and never only `reset`; a thrown value that is not an error; the
  two pages say the same in three languages). In a browser,
  `pnpm e2e:route-error` (opt-in, 11 cases) against playground pages that
  fail on purpose, one with a loading skeleton as every dashboard has and
  one without: a retry that fails once and then loads, focus back on the
  button after a failed retry and on the page once it loads, the reference
  copied, keyboard order, offline, 320 px in pt and es.
- A retry is remembered for a minute, for the page it happened on: a
  dashboard shows its skeleton while it loads again, so the error page that
  comes back is a new one and has to be told. The page is what is matched,
  not the reference: that is a hash of the error's message and stack, and
  in the browser run the same fault did not always get the same one. So a
  second error on the same page within that minute reads "Still not
  loading" even if the page loaded in between.
- Not proven: the page inside a real dashboard shell (the playground has no
  sidebar); the full-page fallback replacing a failed root layout (its
  content was rendered on a playground page, the real fallback was not
  triggered); a screen reader.
- Left open: the kit's filled button drops to 3.8:1 on hover in the light
  theme (`hover:bg-primary/80`), on every page, not only here. That is a
  change to the kit and belongs to 13.32. Offline, "Try again" is a
  disabled button, so it leaves the tab order until the connection is back;
  the sentence above it says why. The "Try again" button here keeps its
  label at 4.6:1 on hover; the kit's other filled buttons do not yet.
  Neither page reports the error to Sentry yet (13.16).
- Review: CodeRabbit approved; Greptile found that the fallback read the
  first language cookie where the app reads the last (fixed, with a test).
  Judges, three rounds: UX and writing 8.6; engineering 8.3, then 6.8 (a
  red typecheck and a retry memory that a loading skeleton erased, both
  fixed and now proven with a skeleton), then 8.2; UI 8.0, 8.0, 8.3; trust
  and accessibility 8.0, 8.3, 8.2. The last batch after the third round (a
  spinner, the fallback's dark theme, a refusal to copy that stays on
  screen, the hover fill) was not scored again.
- Owner: engineering

### 2026-11-21: The rest of the roadmap, reviewed and re-planned (proposed)

- What: a review of phases 11 to 15 against the code on `main` at `58816804`, and a plan for
  what is left, in
  [`execution-plan/remaining-roadmap.md`](./execution-plan/remaining-roadmap.md). The plan's
  README section 3 and the five phase files carry a dated status and a list of where each file
  no longer matches the code.
- Status is `proposed`: the order of slices and waves is a proposal. The questions in its
  section 4 (founder, DPO, counsel, accountant, operator) are open, and nothing in it decides
  them.
- How: four reviewer agents read phases 11 to 14 item by item against the code; current SDK
  docs came from Context7 through its command-line tool (its MCP server was not connected in the
  session); twenty-nine Mobbin references were saved for the screens still to build (pull request
  #454). Six findings were checked again by hand before being written down. Nothing was run
  against a database, a browser or a vendor account.
- Found, and now slices: API-key sign-in reads a field the installed Better Auth plugin no
  longer returns (12.5); a new clinic's subscription has no seat item, so Stripe never receives
  the seat count (11.7); "Try again" on the shared error page has no handler under Next 16.4.5
  (13.2); a slow rate-limit store lets public requests through (13.3).
- Found, and now questions: the Phase 12 file requires impersonation, which the code refuses on
  purpose (F-04); phases 14 and 15 never schedule a full load of the MVP's data into production
  (F-10); nobody has confirmed whether the production MVP runs Clerk or WorkOS (F-02); Phase 15
  expects a platform-fee invoice at launch while issuing is closed (F-01); the plan says a
  human approves every pull request and those of 2026-11-21 merged without one (F-13).
- Rules taken from the night of 2026-11-21: one concern per pull request; three open at most
  (the Neon branch limit); no branch stacked more than one deep (this log conflicts on every
  merge otherwise); run the tests of every package a change touches before opening the pull
  request; a migration is not shipped until it runs on production.
- Counts: 12 slices left in Phase 11, 21 in Phase 12, 33 in Phase 13, 24 in Phase 14, 8 in
  Phase 15, and 21 of the design plan's 39.
- Not in this change: any of the slices; any change to the phase files' scope beyond the dated
  status blocks; a decision on any open question.
- Owner: engineering (the plan); founder (its order and every F question)

### 2026-11-21: A licence decision needs a session from today (12.4) (active)

- Change (Phase 12.4): approving, sending back or rejecting an expert's
  licence from the console needs a session that started in the last 12
  hours (403 `STEP_UP_REQUIRED`, "Sign in again to decide"), the rule
  clinic decisions have had since 12.1. Both decisions now go through one
  door (`requireStaffReviewer`): a revocable credential, the staff rate
  limit, and that check. An API key has no sign-in moment and is still
  accepted.
- Why: an approved licence lists a person as a verified professional. A
  console left open for days, or a cookie taken from it, could do that.
- What a reviewer sees: someone who signed in more than 12 hours ago gets
  the message when they press a decision, and what they typed is lost when
  they sign in again. Checking the session's age when the page opens is
  not built.
- As for clinics, this is a limit on the age of a session. It stands in
  for, and is weaker than, the phase file's second factor.
- Proof: the route test (a 13-hour-old session and a session with no
  readable start refused; a 3-hour-old one and an API key accepted). The
  licence page was not opened in a browser after this change.
- The message in the console says what to do: "You signed in more than 12
  hours ago. Sign out and sign in again, then decide. Copy your reason
  first if you wrote one: this page will not keep it." The same line
  replaces the clinic one. There is no link to sign in again, and a
  refused decision is logged with the staff member's id.
- Judges: security 8.3, engineering 8.4; UX and writing 7.3 at first (the
  message did not say what to do), 8.2 after the copy was rewritten. The
  last wording, which also fits an approval, came from that second round.
  Also guarded for staff since: updating an API key and setting a
  password for an account.
- Owner: engineering

### 2026-11-21: Staff opening a licence review is on record (12.3) (active)

- Change (Phase 12.3): `GET /admin/partners/{expertProfileId}` records
  `partner_application.opened` each time a staff member opens an expert's
  licence review: who opened it, whose review, and the state it was in.
  The page shows a person's email, licence number and regulator number;
  until now that left no trace (recorded as a gap in 12.2). The record
  never holds the numbers or the email.
- How: `openLicenceReview` in `@eleva/auth/partner-review` reads inside
  `withPlatformAudit`, as 12.2 does for clinics, so nothing is shown when
  the record cannot be written. The plain query is no longer exported
  from `@eleva/db`: the only read of a licence review is the audited one.
- A profile that never filed has no application to name: the record's
  entity id is empty and the profile id is in the payload.
- Proof: `partner-review.integration.test.ts` on the dev Neon branch (3
  cases, in CI's Neon job from this PR on): the row has the reader, the
  expert's organization and the state, an application is named once there
  is one, the numbers and the email are never in it, and an unknown
  profile records nothing. Unit tests cover a profile gone between the two
  reads and a record that cannot be written; the route test, that the
  signed-in staff member is the reader. The staff console's licence page
  was not opened in a browser after this change.
- Stated limits, the same as 12.2: every load counts, a reload included,
  and the page reloads after a decision; an unknown profile leaves no
  trace; the staff rate limit is 60 a minute and lets requests through
  when its store is down; the read accepts a credential that cannot be
  revoked before it expires. The plain read is kept out of apps by
  convention (the `_` prefix), not by a lint rule.
- For the DPO: how long these access rows are kept (nothing deletes them
  today); whether an expert may learn who at Eleva opened their review
  (the audit stream lets an organization read its own rows, and no screen
  shows them yet); the access log is not yet named in the record of
  processing (`legal/ropa.md`, activity C2, "Evidence kept"). The
  retention matrix now has a section for licence applications.
- Judges: first round GDPR 7.7, compliance 7.9, security 8.3,
  engineering 8.0. After the must-fix items (the retention section, this
  hand-off, tests that assert who is on the record), second round GDPR
  8.1 and compliance 8.3.
- Not in this slice: the two staff queues, which list people and clinics
  by name; the sign-in check from 12.1 for licence decisions (built in 12.4).
- Owner: engineering

### 2026-11-21: Judges panel on the night's slices (11.3 to 11.6, 12.1 to 12.4, 13.1, 14.1) (active)

- What ran: reviewer agents holding the seats of the panel (UI, UX and
  writing, GDPR, legal, compliance and accessibility, security by design,
  engineering). They read code, records and screenshots; they are not the
  founder, a DPO or counsel, and a score is not a sign-off.
- The bar used that night was 8.0 per seat (the founder's instruction for
  the session). The standing bar in `AGENTS.md` is 8.5. Most seats are
  between 8.0 and 8.6: these slices do not meet 8.5 across the board.
- Last score each seat gave, by slice (a dash where a seat does not
  apply):

  | Slice                       | UI  | UX, writing | GDPR | Legal | Compliance, a11y | Security | Engineering |
  | --------------------------- | --- | ----------- | ---- | ----- | ---------------- | -------- | ----------- |
  | 11.2/11.3 people, seats     | 8.3 | 8.1         | 8.3  | 8.1   | 8.4              | 8.5      | 8.5         |
  | 11.4 Verification page      | 8.3 | 8.2         | 8.3  | 8.6   | 8.1              | 8.5      | 8.6         |
  | 11.5 decision notice        | 8.1 | 8.4         | 8.4  | 8.2   | 8.3              | 8.5      | 8.4         |
  | 11.6 Overview card          | 8.3 | 8.1         | -    | -     | 8.1              | -        | -           |
  | 12.1 staff verification     | 8.3 | 8.3         | 8.0  | 8.0   | 8.1              | 8.6      | 8.6         |
  | 12.2 read audit             | -   | -           | 8.2  | -     | 8.3              | 8.4      | 8.2         |
  | 12.3 licence read audit     | -   | -           | 8.1  | -     | 8.3              | 8.3      | 8.0         |
  | 12.4 licence decision check | -   | 8.2         | -    | -     | -                | 8.3      | 8.4         |
  | 13.1 CI guards              | -   | -           | 8.3  | -     | 8.3              | 8.2      | 8.4         |
  | 14.1 migration guard        | -   | 8.1         | 8.3  | -     | 8.3              | 8.6      | 8.5         |

- How to read it: first-round scores were between 6.6 and 8.6. Seats
  under 8.0 were fixed and scored again, up to five rounds for one seat.
  A seat already at 8.0 or above was not always scored again after later
  changes to the same slice, so some numbers describe the code a few
  commits before the merge. 11.6 had no legal, GDPR, security or
  engineering seat.
- What the reviewers could not check, and said so: real emails arriving,
  the pages in Portuguese and Spanish on screen, screen-reader output,
  the auth guard against the running auth server, the Neon API live, and
  several states with no screenshot.
- Owner: engineering

### 2026-11-21: The clinic's Overview says when verification needs it (11.6) (active)

- Change (Phase 11.6): the clinic's Overview shows one card when
  verification waits on the clinic: details not sent yet, a change asked,
  details refused, and the same two for newer details of a verified
  clinic. The card says what stands in one sentence and has one button to
  Verification. While Eleva is checking, or once the clinic is verified,
  the Overview shows nothing about it.
- Only people who can act on it see it (`clinic:manage`). The standing is
  the one the Verification page words (`clinicStanding`), and the status
  uses that page's words. A verified clinic is told it stays verified.
- Pattern: Square's "Complete approval to take payments" card on the
  dashboard home (Mobbin `11-team` reference 13): small, one action, there
  only while the step is open.
- Proof: `e2e/team-verification.spec.ts` (opt-in, loopback, run
  2026-11-21): the card shows for not sent, is gone while checking, and
  shows again when a change is asked; its button opens Verification.
  Captures `19-overview-verification-*` (desktop, and 360px wide) in
  `design-audit/captures/2026-11-21-team-verification-after/11-team/`.
- While the card shows, its button is the page's main action and "Go to
  Team" steps back to an outline; the page subtitle no longer says to
  start with the people. One tone per standing, shared with the
  Verification page (`CLINIC_STANDING_TONES`). If the standing cannot be
  read, the Overview opens without the card.
- Stated limits: the Overview reads the clinic's whole filing to work out
  the standing (legal name and number included, never sent to the page),
  where a narrower read would do; and, as on the Verification page,
  opening it can create a missing clinic profile row (audited).
- Judges, first round: UI 7.3, UX and writing 7.1, compliance and
  accessibility 8.1. The must-fix items were applied (button weight, the
  phone layout, the subtitle and the change-needed wording); not scored
  again.
- Not in this slice: captures of the three other standings and of pt and
  es; a count on the navigation item; a notice for clinicians.
- Owner: engineering

### 2026-11-21: Staff opening a clinic's filing is on record (12.2) (active)

- Change (Phase 12.2): `GET /admin/clinics/{verificationId}` records
  `clinic_verification.opened` each time a staff member opens a filing,
  with who opened it, which filing, and the state it was in. The audit row
  is written in the same transaction as the read (`withPlatformAudit`), so
  a filing is never shown without its record. The payload holds the state
  only, never the legal name, the number or the address.
- Why: the page shows a clinic's legal details, its billing address and
  its owner's name to any member of the staff workspace. 12.1 audited
  decisions only and recorded the reads as to build before the first real
  clinic files.
- Every load counts, a reload included, and the page reloads after a
  decision: the trail shows more openings than a person would count. The
  queue (`GET /admin/clinics`) lists clinics by name and legal name and is
  not audited per row.
- Proof: the integration test asserts the row (reader, filing, state) and
  that an unknown filing records nothing; the route test asserts the
  reader is passed; `e2e/admin-clinics.spec.ts` (opt-in) asserts the rows
  exist for one reader.
- The audit row is atomic with the read by construction
  (`withPlatformAudit`); the integration test asserts the row, not the
  atomicity.
- Stated limits: the staff rate limit is 60 a minute and lets requests
  through when its store is down, so one staff credential can write many
  of these rows; reads accept a credential that cannot be revoked before
  it expires (decisions do not).
- Built since (12.3): the licence review has the same record. When this
  entry was written, the licence review showed a person's email, licence
  number and regulator number to staff with no trace.
- For the DPO: how long these access rows are kept, in the outbox and in
  the audit stream (nothing deletes them today); how staff are told that
  opening a filing is recorded; whether a clinic's owner can learn who at
  Eleva opened their filing, and whether the trail is part of an access
  request's answer; and the entry for clinic verification and its staff
  access log in the record of processing and the impact assessment
  (`legal/ropa.md`, `legal/dpia.md` have none yet). The breach-response
  plan said staff reads were "100% audited"; it now lists which are.
- Not in this slice: auditing the queue, which lists clinics by name and
  legal name; a view of this trail in the console.
- Owner: engineering

### 2026-11-21: A clinic is told when staff decide its verification (11.5) (active)

- Change (Phase 11.5): when staff approve, ask for a change or refuse a
  clinic's legal details, Eleva tells the clinic's owner and admins, each
  with an email and an inbox notice in their own language. The email names
  the clinic, shows what staff found (the reason) and links to
  `/team/{slug}/verification`. The inbox notice and the subject line never
  carry the reason.
- A clinic that is already verified is told it stays verified when newer
  details are sent back or refused; it is never told "we could not verify
  your clinic".
- How: `decideClinicVerification` writes a `clinic.verified`,
  `clinic.needs_changes` or `clinic.rejected` domain event and its
  `send-notification` delivery in the decision's own transaction, so a
  decision is never recorded without its notice queued. The minutely
  publisher sends it; `sendClinicDecisionNotification` sends one notice per
  person with an idempotency key per event and person, so a retry never
  sends twice. Kinds are org-scoped, category `system`, channels email and
  in-app.
- Who is told: members whose role is owner or admin at the time the notice
  is sent, not at the time of the decision. Clinicians are not told.
- Staff and clinic copy now say so: the staff reason help and the notes
  under a decided filing, and the clinic's "being checked" standings.
- Migration `0079_clinic_decision_kinds.sql` adds the three kinds to the
  `notifications_kind` and `notification_deliveries_kind` checks. CI
  applies it to preview branches only. **Operator step:** apply it to the
  production Neon primary (unpooled URL) before this code is deployed
  there. Without it the decision itself still succeeds, and the notice
  fails on insert before any email leaves: it is retried ten times over
  about 45 minutes and then marked `dead`. Nothing requeues a dead
  delivery today; setting its row in `domain_event_deliveries` back to
  `pending` with `attempts = 0` sends it.
- One person's failed notice never keeps it from the others: each is sent
  on its own and the event is retried for those who failed; people already
  told are skipped by their idempotency key; the failure message names
  how many failed and why. The inbox notice names the clinic. Both it and
  the email link with the full address, because a notice is read from any
  workspace and a link into another one must leave the page. The
  button reads "Correct your details" or "See your clinic's verification"
  by outcome, and the reason has the email's full width with its line
  breaks.
- Known, shared with every notice sender: a delivery the provider leaves
  `held` counts as sent for the event, and no sweep picks up a delivery
  stuck in `queued`.
- Proof: unit tests for the sender (recipients, languages, reason kept off
  subject and inbox, the stays-verified wording), the email (reason shown
  as text, three languages), the kind and SQL check lockstep, and the
  integration test on the PR's Neon branch, which asserts the queued event
  and delivery for each decision. Not proven: a real email arriving in an
  inbox (no end-to-end send was run), and the notice on staging.
- For the DPO: the reason is also held in the `domain_events_outbox`
  payload, which nothing deletes today (the same as a licence decision).
  Recorded in the retention matrix.
- Not in this slice: a notice to the reviewer; telling clinicians; a
  notice when a clinic sends details (staff find them in the queue); SMS;
  keeping the clinic's name as it was at the decision (the name is read
  when the notice is sent, shown as one plain line of at most 80
  characters, never a link); removing the reason from the event payload
  once the notice is delivered.
- Owner: engineering

### 2026-11-21: A clinic sends its legal details and follows the check (11.4) (active)

- Change (Phase 11.4): `/team/{slug}/verification` in the clinic's
  dashboard. A clinic admin (`clinic:manage`) sends the legal name and the
  NIF or VAT number, sees where the check stands in one sentence, reads
  what staff found when a change is asked or the details are refused, and
  sends corrected details from the same page. It uses the API from 11.1b
  (`GET /teams/{teamId}`, `POST /teams/{teamId}/verification`); no new
  endpoint.
- The page words eight standings: not sent, being checked, needs a change,
  verified, verified with new details being checked, verified with new
  details needing a change, verified with new details refused, and not
  verified. A verified clinic is always told it stays verified.
- A malformed number is refused next to the field with what a valid one
  looks like; spaces, dots and dashes are accepted and dropped.
- While staff are checking, the same details cannot be sent again. The
  button waits for a change, and the API answers 409
  `VERIFICATION_UNCHANGED` without writing, so a filing keeps its place in
  the staff queue (oldest first) and a decision in progress is not made
  stale. Once staff asked for a change or refused, the same details can be
  sent again: what they asked for may be outside the two fields (the
  billing address, a register updated since), and sending again is the
  clinic's only way to answer a refusal today. Stated limit: the comparison
  is exact, so changing a comma moves a filing to the back of the queue;
  there is no minimum time between two sends. The button reads "Send for checking",
  "Send the correction" or "Send new details" by standing, and is the main
  action only when sending is the next step.
- Under a "Verified" pill the details are captioned: "The details we
  checked", or "The new details you sent" when newer ones are open or were
  refused. After sending, focus moves to the new standing. The example
  number is a made-up one (it was Eleva's own).
- One rule for the number and one for the standing, in
  `@eleva/config/clinic-verification`, read by the form, the page and the
  domain, with unit tests for all eight standings.
- The staff reason is shown to the clinic as "What we found", so the staff
  form now asks reviewers to write it for the clinic. This slice sent no
  email about a decision; 11.5 (above) sends one.
- The page promises no waiting time.
- Proof: `e2e/team-verification.spec.ts` (opt-in, loopback, run
  2026-11-21): send, a refused number, the disabled resend, a change asked
  with its reason, corrected and sent again, verified, then new details
  sent and refused with the clinic still verified. The integration test
  covers the unchanged refile. Captures:
  `design-audit/captures/2026-11-21-team-verification-after/11-team/`.
  Mobbin `11-team` references 10 to 12.
- Not in this slice: an email or inbox notice when staff decide (built in
  11.5); a hint on
  the clinic's Overview (built in 11.6) when verification needs the clinic; showing the
  verified legal name when newer details are being checked.
- Owner: engineering

### 2026-11-21: The migration tools start with the guard (14.1) (active)

- Change (Phase 14, task 1, the part with no data in it): the temporary
  package `infra/migration` (`@eleva/infra-migration`) exists with the
  argument parser (`--dry-run` by default, `--apply`, `--target
branch|production`, `--since`, `--report`) and the target guard
  (`assertMigrationTarget`), both covered by tests (74 cases). There is no
  command to run yet: nothing calls the two, no mapper exists, no database
  is opened and nothing is written.
- The guard decides before any connection is opened. A rehearsal
  (`--target branch`, the default) needs a read-write endpoint of the v3
  production Neon project on a branch that is not the default one, listed
  in `MIGRATION_ALLOWED_TARGET_HOSTS`. The cutover (`--target production`)
  needs the default branch, `MIGRATION_CONFIRM_PRODUCTION` equal to today's
  date in UTC, and a person at the terminal typing the Neon project id.
  Source and target must be different databases, and the source is never a
  database of the v3 project. A host of another project, a read replica or
  an unclear answer from the Neon API is refused. A pooled host and its
  direct host are matched as one endpoint, so a pooled v3 host given as
  the source is refused even when Neon lists only the direct host.
- A connection URL may carry `sslmode` (`require` or `verify-full`) and
  `channel_binding` (`require` or `prefer`) only, each once: a value that
  turns encryption off is refused, a URL that says nothing about TLS gets
  `sslmode=require`, and a password that starts with `endpoint=` or
  `project=`, which Neon reads as the endpoint to connect to, is refused.
  A
  driver also follows `host`, `hostaddr`, `port` and `options` given as
  parameters, which would send it to a different database than the one
  that was checked, so every other parameter is refused. The guard returns
  the two connection strings rebuilt from what it checked, and a run
  connects with those and nothing else.
- Each refusal says what to do next, and none prints a URL parameter or a
  host it could not validate (an unencoded character in a password would
  put part of it there). The README lists every refusal code.
- For the first tool that connects: one `connect(approved)` that alone
  imports the driver, a lint rule against reading `*DATABASE_URL` from the
  environment anywhere else in the package, the Neon project id pinned in
  code, and who may run a rehearsal and when its branch and dump are
  deleted (a rehearsal branch is a full copy of production personal data;
  for the DPO).
- Stricter than the phase file in one place: a dry run against production
  asks for the same confirmation as a write, because it reads production
  data.
- Carried here from the 13.1 review: `check:route-guards` now reads a
  route's exports and policy from the file as written (it read them from
  text with comments cut out by a pattern, so a `"image/*"` string could
  hide a method), names the real internal checks instead of accepting any
  function with "workflow" or "secret" in its name, and wants the auth
  call in the route file or a sibling handler, not anywhere in a shared
  helper it imports. Probed with four throwaway routes. It still has no
  test file of its own, and what counts as request validation is still a
  list of exclusions.
- `pnpm check:no-migration-imports` (CI, lint job) fails when a file or a
  `package.json` under `apps/**` or `packages/**` depends on the package,
  so removing it after cutover cannot break the product.
- The Neon response fields the reader uses (`endpoints[].host`, `hosts.*`,
  `project_id`, `branch_id`, `type`; `branch.default`, `branch.primary`)
  were checked against Neon's API reference on 2026-11-21, not against a
  live call: the first rehearsal is the live check.
- Not in this slice (the rest of Phase 14): the `migration` schema tables,
  the mappers and the consent mapping, checksums, verify and report, the
  welcome campaign, the redirect map, reverse export and the three
  rehearsals. The identity export and the vault read need the previous
  provider to be live; the rehearsals need a dump of the MVP production
  database; the consent mapping needs the DPO and the grandfathering table
  needs finance.
- Owner: engineering

### 2026-11-21: Two CI guards from Phase 13: BotID coverage and real copy (13.1) (active)

- Change (Phase 13, tasks 2 and 6, the parts that need no staging run):
  - `pnpm check:botid-coverage` (CI, lint job): every route in `apps/api`
    that is `auth: "public"` and exports POST, PUT, PATCH or DELETE must
    declare `botId: true`, or be listed in the script with the reason it
    cannot. Today: 8 public mutations, 6 behind BotID, 2 exempt (Better
    Auth's catch-all, which owns its own throttling, and the E2E-only
    verify-email route, which is not mounted in production). The list is
    checked both ways, so a stale exemption fails too. `check:route-guards`
    already holds `botId: true` to a reachable `checkBot(` call. Both
    guards read the policy and the exported methods with one TypeScript
    parser (`scripts/lib/route-policy.mjs`), and both fail closed: a policy
    or an export they cannot read is a failure, not a skip
    (`pnpm test:scripts`, 10 cases).
  - `check:route-guards` is held to the same reading. It used a regular
    expression that saw only `export async function` and `export const`, so
    routes written `export function POST` were never checked for request
    validation; it now sees every way of exporting a method. It also
    refuses a route handler named anything but `route.ts` (a `route.tsx` or
    `route.js` is served by Next.js and was invisible to both guards), no
    longer counts `Date.parse(` or `url.parse(` as request validation, and
    holds the declared `auth` to a call that enforces it. Stated limit: for
    a webhook that hands the request to its domain handler
    (`handle…Webhook`), the guard sees the hand-over, not the signature
    check inside the package; and a call counts when it is reachable within
    two imports, not when it is proven to run before the write.
  - `pnpm check:i18n-parity` now also fails on a value that is empty or a
    note in place of copy (`TODO`, `TBD`, `FIXME`, `XXX`, lorem ipsum, also
    inside lists). The rules are narrow so that the Portuguese and Spanish
    word "todo" passes ("Todo o dia", "TODO O DIA"); the one accepted miss
    is "todo:" inside a real sentence. The check also names the retired
    `pt-BR` locale when a file for it appears (D-01), covers message files
    in shared packages (`packages/*/messages`), which were not checked
    before, and holds every locale an app ships to the same rules as a
    required one (the admin console requires pt and en and also ships es).
- Not in this slice (still Phase 13): CSP nonces and report-only mode, the
  rate-limit classes, analytics and its consent kind, Sentry release tags,
  Lighthouse budgets, the remaining e2e suites, runbooks and the security
  traceability check. The DPIA, the pen test and the PITR drill are owner
  tasks.
- Owner: engineering

### 2026-11-21: Staff verify a clinic's legal identity (12.1) (active)

- Change (Phase 12, first slice beyond licence review): staff decide the
  filings clinics send with `POST /teams/{teamId}/verification` (Phase
  11.1). API: `GET /admin/clinics` (queue), `GET /admin/clinics/{verificationId}`
  (one filing with the clinic's profile, billing address, owner and earlier
  filings) and `POST /admin/clinics/{verificationId}/decision`. All need
  `applications:review`; the decision needs a revocable credential. Admin
  console: Clinic verifications (queue and filing page), in EN, PT and ES.
- Decisions: `approve` needs both checks (legal name found in the public
  register with the company active; the NIF belongs to that company) and is
  the clinic's verification record, with who checked and when.
  `needs_changes` and `reject` need a reason. Only a `pending` filing is
  decided; after `needs_changes` the clinic files again. Staff decide what
  they saw (`submittedAt`; a refile answers 409 `VERIFICATION_CHANGED`) and
  never decide for a clinic they belong to (403 `SELF_REVIEW`).
- A clinic already verified under an earlier filing stays verified whatever
  is decided on a later one (decision log 2026-11-14: verified while an
  approved filing exists).
- Audited through `withPlatformAudit` as `clinic_verification.approved`,
  `.changes_requested` and `.rejected`, in the clinic's org.
- The queue follows the licence review screens on purpose, so staff learn
  one pattern. Mobbin `13-admin` references 01 to 03.
- Proof: `clinic-review.integration.test.ts` on the PR's Neon branch
  (5 cases), `admin/clinics/route.test.ts` (11 cases), and
  `e2e/admin-clinics.spec.ts` (opt-in, loopback: a staff workspace opens
  the queue, approves one filing and sends another back). Captures:
  `design-audit/captures/2026-11-21-admin-clinics-after/13-admin/`.
- Refiling a filing that was sent back clears the staff stamp (reviewer,
  date, checks), so it is undecided again and passes the tenant row-level
  rule; `rls-clinic-verifications.test.ts` holds that rule.
- The reason is kept with the filing and in the audit log, which is never
  edited. It is about the company: the form says so and an email address
  in it is refused.
- Follow-up (judges, 2026-11-21):
  - A decision from the console needs a session that started in the last
    12 hours (403 `STEP_UP_REQUIRED`, "Sign in again to decide"), so a
    console left open for days, or a cookie taken from it, cannot verify a
    clinic. Reading the queue has no such limit. An API key has no sign-in
    moment and is still accepted: it is issued on purpose and revocable.
    So that an old staff session cannot make itself a new way in, staff
    need a session from today to link a sign-in account, create an API key,
    add a passkey or invite someone into a workspace
    (`staff-fresh-session.ts`, in the auth server's request hook); nobody
    else is asked. A request can carry two sessions, one in a cookie and
    one as a bearer token, and the endpoint may act for either: the hook
    asks about both, so an old staff token cannot ride behind a fresh
    cookie from another account. Proven by unit tests of the two
    functions; the hook itself has not been driven against a running auth
    server, and whether an API key can reach `applications:review` at all
    is unproven (the key plugin's field names may not match what
    `api-auth.ts` reads; if so keys are refused, which is the safe side). This is a limit on the age of a
    session. It stands in for, and is weaker than, the phase file's
    enrolled second factor re-verified within 10 minutes, which is not
    built. Licence decisions got the same check in 12.4.
  - Rejecting is confirmed in a dialog that shows the reason as the clinic
    will read it.
  - Staff see the owner by name only. The email was shown as "the person
    staff write to"; since 11.5 Eleva writes to the clinic itself, so the
    address is no longer returned by `GET /admin/clinics/{id}` or shown.
  - The billing country is shown by name, the owner is labelled, and the
    reason help says when to ask for a change and when to reject.
- Stated limits of this slice:
  - Built since: the clinic is told about a decision (11.5) and has a
    page to send and follow its verification (11.4).
  - Any member of a staff workspace holds `applications:review`, as for
    licence reviews. Which staff roles may verify a clinic is the
    founder's call; dual control and the host-only admin cookie from the
    phase file are not built. Staff routes still accept the shared product
    cookie.
  - The queue has no page size and keeps every filing that was sent back
    and never sent again.
  - Approving asks for the two checks, not for a written reason (the phase
    file wants a reason on every staff action).
  - To build before the first real clinic files: taking back an approval,
    and the founder's decision on which staff roles may verify. Until then
    one staff member decides alone and an approval stands.
  - A decision cannot be withdrawn: only a pending filing is decided.
    There is no supported way yet to take back an approval made by
    mistake (rejecting a later filing does not undo it); it needs a
    "withdraw verification" action.
  - Built since (12.2): staff opening a filing is audited.
  - Self-review is refused by current membership. A filing does not record
    who sent it, so a staff member who filed and then left the clinic is
    not caught; recording the filer needs a column.
- For the DPO and counsel (prepared, not decided here):
  - a line in the privacy notice for clinics: Eleva checks a clinic's
    legal name, tax number and billing address, and the name and email of
    the person who manages it, to verify the clinic's legal identity
    before its page is listed (proposed text in
    `data-retention-export-matrix.md`);
  - how long rejected and superseded filings and their reasons are kept;
  - what "Verified" may claim for a clinic. Proposed for the terms: "For
    clinics, Eleva checks the legal name and tax number against the public
    register. It is not an assessment of licensing or quality of care."
    That second sentence says what the check is not; the founder's rule is
    to describe what Eleva does. Founder and counsel to settle the wording;
  - whether a clinic may be shown as verified without its own registration
    with the health regulator (ERS), which the trust page says
    establishments need;
  - whether refusing a clinic needs a way to contest the decision under
    the EU platform-to-business rules, beyond sending details again;
  - a sole trader's legal name, tax number and billing address are
    personal data; the retention matrix now says so;
  - the reason is free text in an audit log that is never edited: how a
    request to correct or erase it is answered;
  - the reviewer's user id is kept on every decided filing, and blocks
    deleting that staff account while an approved filing exists;
  - for the accountant: whether a VAT-exempt clinic shows as valid in
    VIES, which the second check relies on.
- Not in this slice: the other Phase 12 admin areas.
- Owner: engineering

### 2026-11-21: A clinic's plan limits how many experts publish (11.3) (active)

- Change (Phase 11.3): in a clinic, a member's first published service
  takes a seat. The plan decides how many there are: Starter 5, Growth 20
  (`CLINIC_SEAT_CAPS` in `@eleva/billing`). Publishing answers
  409 `SEAT_LIMIT_REACHED` with `cap` and `plan` when none is left.
- Publishes for one clinic are taken one at a time (advisory lock inside
  the publish transaction, then the count), so two members cannot both take
  the last seat. The phase file names a row lock on `billing_subscriptions`;
  the advisory lock does the same job and also works for a clinic whose
  subscription row is missing.
- A member who already holds a seat can always publish another service,
  also in a clinic that is over its limit after a plan change. Invitations
  are never capped by the plan. The plan is the clinic's current
  subscription (active, trialing or past due); an ended one never counts,
  and a clinic without a current clinic subscription is held to Starter. Practices that are not clinics are never limited.
- Deleting a service now marks and syncs the clinic's seat count, like
  unpublishing.
- The Team page says how many seats are in use; when a clinic has more
  seated experts than its plan includes (after a plan change) it says they
  keep their seats and that a seat given up cannot be taken again until
  the clinic is under its limit. The service editor tells an expert to ask
  a clinic admin to free a seat; it does not offer a plan change, which
  has no page yet. The page still shows no prices: choosing and paying for
  a plan is the billing slice, and the plan limits belong in the published
  terms with it.
- Proof: `seat-cap.integration.test.ts` on the PR's Neon branch (6 cases,
  including two members racing for the last seat and an ended plan) and
  `publish/route.test.ts` (the check runs in the publish transaction
  before the write; the 409 body).
- Not in this slice: the billing page (plan, checkout, portal), an
  Enterprise plan, and `hasFeature`.
- Follow-up (judges, 2026-11-21): the seat line now says how a seat
  becomes free and shows an "All seats in use" status when the clinic is
  at or over its limit; the expert who cannot publish is told what a seat
  is and whom to ask. Every email footer now names the company that
  operates Eleva (name, NIPC, registered office, support address) from one
  source, `@eleva/config/legal-entity`, which the public footer uses too;
  it used to say "Lisbon, Portugal". The invitation, which can reach
  someone with no account, also points to the privacy notice. For counsel:
  whether the company particulars on emails are complete (share capital
  and the registry office are in the terms, not in the email line).
- Second follow-up (judges, round 2, 2026-11-21): an invited person can
  make the invitations stop. After a decline, the same clinic cannot invite
  that address for at least 30 days (409 `INVITATION_DECLINED`; counted
  from when the invitation would have expired, because the moment of a
  decline is not stored, so up to 37 days), and a clinic invites at most
  50 different addresses in 24 hours, withdrawn ones included (429
  `INVITATION_DAILY_LIMIT`). One address gets at most one email in eight
  hours from a clinic (three a day; it was one a minute), and the
  invitation says how to stop them: decline it, or write to support.
  Stated limits: declining needs an account with a verified email, so a
  person with no account can only ignore the email or write to support,
  and support has no tool yet to stop one clinic's invitations to an
  address; an address written another way (plus-addressing, dots) and a
  second clinic run by the same people are each a new address or a new
  clinic to these rules. Better Auth's own invite endpoint, which had
  none of these limits and sends the same email, now refuses every kind
  of organization (403 `TEAM_MEMBERS_API_REQUIRED`): nothing in the
  product called it, and the email's promise that declining stops a
  clinic's invitations would not have held there. When a practice or an
  academy invites people, it gets an endpoint with the same rules. A
  decline lapses after 30 to 37 days, and only while the declined
  invitation's row exists: its retention must stay above 37 days (the
  proposal is 90). For the DPO: whether an objection may lapse at all, and
  who answers a request to stop sent to support, and by when. For the DPO: whether someone
  with no account needs a way to object without signing up.
  The expert's "no seat left" message is an alert under the service, the
  over-limit line says what frees a seat, and the public footer named in
  the first follow-up is the checkout footer (`checkout-site-footer.tsx`);
  the main site footer shows the copyright line only. Not built: a real
  link (with the locale) to the privacy notice in the invitation, which
  today is the address as text; the privacy notice itself does not yet
  mention invited people (for the DPO, text proposed in the retention
  matrix).
- Owner: engineering

### 2026-11-20: The clinic's Team page: invite, send again, withdraw, remove (11.2) (active)

- Change (Phase 11.2): clinic admins manage their people at
  `/team/{slug}/members` and through the API: `GET /teams/{teamId}/members`,
  `POST /teams/{teamId}/invitations`,
  `DELETE /teams/{teamId}/invitations/{invitationId}` and
  `DELETE /teams/{teamId}/members/{memberId}`. All four need
  `members:manage` in the active team org; the three writes need a
  revocable credential.
- Invitations and removals are written by `@eleva/auth` (`team-members.ts`)
  in one transaction with their audit row, not through Better Auth's
  session-only organization endpoints. Reason: a session cookie, a
  session bearer token and an API key can all manage the team (a bearer
  JWT can read the roster but not write: the writes need a credential that
  can be revoked), and sending an invitation is now audited
  (`invitation.invited`), which the 11.1c entry left open. Each write
  re-reads the caller's role inside its own transaction
  (403 `MANAGER_REQUIRED` when they no longer manage the clinic).
  Accepting and declining stay with Better Auth.
- Better Auth's own invite, cancel-invitation, remove-member and
  update-member-role endpoints answer 403 `TEAM_MEMBERS_API_REQUIRED` for a
  team org, so the rules below cannot be walked around.
  Renewing through Better Auth (`invite-member` with `resend: true`) runs
  before any organization hook, so it is refused for every org type
  (400, same code). `/auth/organization/leave` is disabled for every org
  type: it has no hook to guard it and nothing in the product calls it. A
  clinician who wants to leave asks an admin (a "leave this clinic" action
  is a follow-up).
- An invitation is valid for 7 days, on both paths (`invitationExpiresIn`
  is now 7 days for Better Auth's own invitations too). Inviting an address
  that already has a pending invitation renews it and emails the same link
  again; there is never a second pending invitation for one address and
  the 200-person limit holds across addresses (one invitation write per
  clinic at a time, advisory lock). A clinic emails one address at most
  once a minute, also after a withdrawal (429 `INVITATION_RECENTLY_SENT`);
  a failed send starts that minute too. Renewing a lapsed invitation is
  checked against the limit. Withdrawing sets it to
  `canceled` (`invitation.revoked`). The link is only ever emailed to the
  invited address; the page offers no "copy link".
- The invitation email names the clinic and the person who invites, says
  it is valid for 7 days and says why the person received it ("{clinic}
  gave us your email address to send you this invitation…"). Names are
  shown as one line of plain text, without links, at most 80 characters.
  Someone with no Eleva account gets it in the inviter's language. Each
  send has its own delivery key, so "Send again" really sends; `emailSent`
  is false when no email left (suppressed address or provider failure).
- Working decision, for the founder to confirm: only the owner invites an
  admin, withdraws an admin's invitation or removes an admin
  (403 `OWNER_REQUIRED`). Admins manage experts. Ownership is never
  invited.
- Removal rules: the owner is never removed, nobody removes their own
  account, and a member with sessions booked or running in the clinic (up
  to 30 minutes past the booked end, as long as the call can go on), or a
  slot being paid for, is refused with `MEMBER_HAS_UPCOMING_SESSIONS` and the count,
  so no member is left with a session nobody can run: the same blockers as
  closing a practice (ADR-026). The refusal says which it is: sessions
  booked (`upcomingSessions`) or a slot someone is paying for right now
  (`pendingBookings`, which clears in minutes; a hold past its time counts
  until the hold sweep releases it, as it does for closing a practice). The removal locks the person's clinic
  profile rows, which a reservation holds shared, so a booking and a
  removal never interleave; afterwards `lockOpenExpertProfile` refuses new
  reservations for someone who is no longer a member of the team org. The
  person's services in the clinic are unpublished in the same transaction
  (`membership.removed`), the seat count is marked for sync in that
  transaction and Stripe is synced after it. A sync that did not reach
  Stripe is finished by `/workflows/seat-sync-sweep` (every ten minutes),
  which also covers publish, unpublish and a deleted service.
- The Team page shows who has a published service but no prices or plan:
  billing has its own slice.
- `@eleva/dashboard/workspace-api` now owns the server-side API client for
  dashboards under a workspace address; `apps/expert` uses it too.
- Proof: `team-members.integration.test.ts` on the PR's Neon branch
  (14 cases, with `practice-closure` re-run for the changed lock);
  `team-people.route.test.ts` (19 cases: who may call, refusal mapping);
  `auth-invitation.test.ts` (the email in three languages, hostile names);
  `e2e/team-members.spec.ts` (opt-in, loopback) drives the page in a
  browser, checks that each Better Auth endpoint (invite, renew, cancel,
  remove, role, leave) is refused on real rows and checks the audit rows. Captures:
  `design-audit/captures/2026-11-20-team-members-after/11-team/`. Mobbin
  `11-team` references 05 to 09.
- Before the next production deploy (operator, read-only): count
  `expert_profiles` in team orgs whose user has no `auth.member` row in
  that org. `lockOpenExpertProfile` now refuses reservations for those; the
  count must be 0, or those profiles need a membership first. Solo
  practices are never affected.
- For the DPO and counsel (prepared, not decided here):
  - a line in the privacy notice for people invited by a clinic (their
    email address comes from the clinic; it is kept until the invitation is
    answered or expires, plus the period below). Proposed text is in
    `data-retention-export-matrix.md`; publishing it changes the notice and
    is the DPO's call;
  - how long answered, withdrawn and expired invitations are kept (proposed
    90 days, then deleted by the Phase 13 sweep);
  - what the expert agreement says a professional keeps when a clinic
    removes them, and whether they are told (no notice is sent today).
- Not in this slice (follow-ups, Phase 11 unless noted): changing a
  member's role; "leave this clinic"; a clinic admin cancelling or
  reassigning a clinician's upcoming sessions (today the clinician does
  it); an email to the person who was removed; clearing the removed
  person's active workspace on their open sessions and revoking their API
  keys for the clinic (their requests are already refused as
  `not-a-member`); a unique index on pending `(organization, email)`; the
  notification kinds `team.invitation` and `team.member_joined`
  (invitations still go out as `auth.org_invitation`); the Better Auth
  accept and decline endpoints in `/openapi.json`; the retention sweep for
  old invitations (Phase 13); captures of the page as an admin who is not the owner
  and in dark mode; a hard lock on the member row for a clinician who has
  no profile yet (theoretical: nothing can be booked without a profile).
- Withdrawing an invitation has no confirmation step on purpose: nothing
  is lost, the same address can be invited again a minute later.
- Owner: engineering

### 2026-11-16: Free services publish without Payments setup (active)

- Founder decision (2026-11-16): a service that moves no money can go live
  before the expert finishes Payments (Stripe Connect) onboarding. Paid
  services keep the rule.
- "Takes payment" (`offerTakesPayment` in `@eleva/billing/server`): the
  service price is above zero, or any **active** delivery mode has its own
  price above zero. Inactive modes do not count.
- `POST /expert/event-types/{id}/publish` checks Connect readiness
  (`assertConnectReadyForPayments`, same rule as before: details submitted,
  payouts enabled, transfers active, Identity verified when the flag is on)
  only for paid services.
- A published free service cannot turn paid behind the gate: raising its
  price (`PATCH /expert/event-types/{id}`), adding an active paid mode
  (`POST …/modes`) or making a mode paid or active again
  (`PATCH …/modes/{modeId}`) answers the same 409 `CONNECT_INCOMPLETE` until
  Payments is ready (`apps/api/src/lib/paid-offer-guard.ts`).
- Why: free first sessions and demos should not wait on bank details; found
  while preparing the Google OAuth verification demo.
- Out of scope: the expert services page does not yet say up front that a
  free service can publish without Payments.

### 2026-11-16: Session reminder and clearer connected calendars (design slice D5.7) (active)

- Change: on `/expert/{slug}/calendars`, "Where new sessions go" now has a
  second field, **Reminder in your calendar** (cal.com "Default reminder"
  pattern). The default is the calendar's usual reminder: Eleva sends no
  reminder settings. Other choices: when it starts, 5, 10, 15 or 30 minutes,
  or 1 hour before (`@eleva/config/calendar-reminder`). The help line says
  members get their own reminders from Eleva; this only changes the expert's
  own event.
- Storage and API: `calendar_destinations.reminder_minutes` (migration
  `0078`, nullable, 0–1440 check). It lives with the expert's default
  destination. Until one is chosen, `GET /expert/calendar/reminder` answers
  200 with `reminderMinutes: null` and `hasDestination: false`, and `PUT`
  answers 409 `destination_required` (the picker is disabled until then). Changing the destination keeps it: `replaceDestinationCalendar` is
  now an upsert. The reminder also applies when a service or mode overrides
  the destination. Writes are audited (`expert_profile.updated`,
  `field: calendar_reminder_minutes`) and the endpoint is in OpenAPI and
  `@eleva/api-client`.
- Calendar writes: Google gets `reminders: { useDefault: false, overrides:
[{ method: "popup", minutes }] }`; Outlook gets `isReminderOn` and
  `reminderMinutesBeforeStart`. Only new sessions get it; sessions already
  in the calendar keep the reminder they had.
- Page hierarchy (founder feedback against cal.com): the account card title
  is the provider ("Google Calendar") with the email once under it; the main
  calendar reads "Main calendar" everywhere instead of the account email (or
  Outlook's "Calendar"); every calendar is listed (only lists over 20 fold);
  the calendar sessions go to shows a switched-on, read-only switch instead
  of a greyed one, and the "always checked" line moved to the section help
  and the screen-reader description; a subscribed feed shows its host
  ("airbnb.pt · imported calendar"), never the feed URL with its private
  token. On phones the email and the checking count sit on two lines.
- Proof:
  - unit suites: calendar adapters (Google/Outlook reminder bodies), the
    reminder route (validation, 409, audit, auth), calendar names, config,
    db journal; api 207, expert 41, db 105, calendar 29, workflows 160,
    config 202 pass; typecheck, lint, route guards, PHI-log, i18n parity and
    API-first checks pass.
  - migration `0078` applied to the dev Neon branch (`dev-local-v3-redesign`).
  - Before and after captures with the same fictional accounts (a local,
    uncommitted fixture, no database writes) are in
    `design-audit/captures/2026-11-16-calendars-reminder-{before,after}/`.
    Mobbin references `07-expert-dashboard` 29–31, criteria 17–18.
- Judges panel: round 1 UI 8.5, UX 8.0, trust 8.0; round 2 UI 9.0, UX 9.0,
  trust 9.0. Round 1 asked for: off-switch contrast (WCAG 1.4.11; the shared
  `Switch` off track now has a `border-input-border` outline, app-wide), a
  section title that covers both settings ("Sessions in your calendar",
  "Add sessions to"), one word for reminder in ES, calendar names in toasts,
  translated provider names, "What Eleva can see and do", gender-neutral ES
  and PT busy lines, and a mobile card where the email shows in full
  (Disconnect moves to the card foot; the destination badge is icon-only
  with screen-reader text).
- Not yet:
  - Production Neon migration of `0078` must run before (or with) the
    deploy, or production reads of `calendar_destinations` fail with 42703.
  - Not proven against a live Google or Outlook account: a booked session
    showing the chosen reminder in the expert's calendar.
  - The reminder is not offered per service or per mode.
  - Judges' follow-ups, not built: tapping a calendar's name toggles it (only
    the switch does today); a quieter style or "Other calendars" group for
    subscribed, holiday and birthday calendars; a "last checked" time on the
    account line.
  - The connect toast, pre-connect sheet, reconnect and empty states were
    judged from code; their captures are still the D5.6 ones.
- Owner: engineering
- Reference: `apps/expert/src/app/expert/[orgSlug]/calendars/`,
  `apps/api/src/app/expert/calendar/reminder/route.ts`,
  `packages/calendar/src/adapters/`, `design-audit/plan.json` (D5.7)

### 2026-11-20: Practice finance: only what works today, in plain words (design slice D7.5) (active)

- Part of phase 7, "Calm, end to end". Mobbin `07-expert-dashboard` 33–37
  (PayPal and Melio invoice rows; Navan "link created"; Acctual linked
  account; Revolut Business lists only providers that can be connected);
  findings XDASH-32 to XDASH-36.
- Invoicing settings, the setup step and Integrations offer only the ways
  of invoicing an expert can use: Moloni is not shown, and TOConline is
  shown only while its flags are on. With one option there is no "choose"
  line and no "Change method". Lines about what is not active are gone;
  the screens say what the expert does: she issues each invoice in her own
  invoicing software. The legal sentence and its checkbox are unchanged.
- Member invoices is offered only while `ff.expert_invoicing_apps_enabled`
  is on (invoice rows exist only then; it is off in production): the link
  on Finance is hidden and the page returns not found otherwise. Invoicing
  settings mentions marking invoices there only while the page exists.
- Invoice rows are named after their session (the member's first name and
  the date): `GET /invoicing/expert` returns `session` (`startsAt`,
  `memberName`) on each invoice, read inside the practice's own context
  for the invoices the list already returned. One status in plain words
  ("To issue", "Being prepared", "Issued", "Issued by you", "Didn't go
  through") and one action: "Mark as issued", whose dialog names the
  invoice. "Try again" shows only for an invoice that failed on its way,
  not for one the expert issues herself. The "Method" column is removed.
- System words removed: private links ("token", "hash", "404"), payouts
  ("Reversal pending" is "Refund in progress", "Reversed" is "Refunded",
  "not configured on this environment" is a line with the support
  address), the calendar feed ("A feed token is active") and the monthly
  export ("SAF-T skeleton", "truncated"). Portuguese in these screens is
  in "você" throughout.
- The invoicing help article (`@eleva/content`, three languages) uses the
  new labels and no longer sends an expert to a page that is not offered.
- Judges round 1: UI 8.1, UX + writing 8.1, trust/legal/a11y 8.1 (Member
  invoices was always empty in production and no longer said who issues;
  Portuguese mixed "tu" and "você"; the one method card read as fine
  print). Round 2, after fixes: UI 8.7, UX + writing 8.8, trust/legal/a11y
  8.8. Not proven on screen: the invoice table with rows, the "Mark as
  issued" dialog, the confirmed and the linked-account cards and the
  TOConline card were judged from code. Locally the invoicing flag is off
  and no Stripe webhook creates rows; capture Member invoices on staging,
  desktop and 390 px, before the flag goes on in production.
- Out of scope, for later: with the flag off a self-issuing expert has
  nowhere in Eleva to see which paid sessions still need an invoice
  (creating "To issue" rows regardless of the flag is a founder decision);
  the invoice table needs a stacked layout on phones; an `expertProfileId`
  filter and a scope test on `listBookingSessionSummaries`; exact wording
  for the two refund payout states; the Finance earnings table still
  names rows by an ID fragment; the monthly export includes the member's
  tax number and a placeholder when it is missing (data-protection and
  accountant review); vendor words in the linked-account dialog and
  toasts.
- Owner: engineering
- Reference: `apps/expert/src/app/expert/[orgSlug]/finance/`,
  `apps/expert/src/app/expert/[orgSlug]/_components/invoicing-provider-picker.tsx`,
  `apps/expert/src/app/expert/[orgSlug]/integrations/`,
  `packages/db/src/queries/expert-bookings.ts`, `design-audit/plan.json`
  (D7.5)

### 2026-11-19: Calmer member Space (design slice D7.4) (active)

- Part of phase 7, "Calm, end to end". Mobbin `10-member-space` 13–17
  (Calendly: Join only on the meeting that can be joined; GetYourGuide
  booking cards; Meetup and fal payment rows; Dribbble pre-call screen);
  findings MEM-11 to MEM-16.
- Fixed: "Join session" showed greyed out, with a video join line, on
  in-person and phone sessions (home, Sessions and the session page), and
  cancelled sessions kept the join line and "Add to calendar". Join now
  shows only for a video session that can still be joined
  (`@eleva/video/join-cta`); a session that is over or cancelled offers
  "Book again".
- Session cards: one status, then expert, time and how you meet on one
  line; no label above the title, no price, no second pill. The card opens
  the session (the title is the link, stretched over the card) and carries
  one action of its own: Join while joining is open, or Book again. A
  session that has just started sits in the past list and shows Join there.
- When joining opens is said once, beside the waiting Join button, with
  the time ("You can join from 10:45 AM, 15 minutes before the start."),
  and goes once joining has opened. Page subtitles on home, Sessions and
  Payments are removed.
- Payments lists only money that moved: `GET /me/payments?charged=true`
  (amount above zero; paid, refund on its way or refunded). Free sessions
  no longer show as "€0.00 Paid". Each row is named after its session
  (the response gained `session`: `startsAt`, `timezone`, `expertName`,
  `title`), with one plain status and the receipt. The data copy (DSAR)
  still exports every payment row.
- Session page: "Lisbon time" instead of `Europe/Lisbon`, "How you'll meet:
  Video call", "Free" instead of €0.00, the expert named once. Manage
  booking shows one sentence that applies now and only the buttons that
  work; a paid session's sentence carries the refund ("You can reschedule,
  or cancel for a full refund, until {date}."). A finished session shows
  "Need help with this session?" with the support address instead.
- The cancellation quote now carries `rescheduleUntil`: the last moment
  the session can be moved, from the full-refund window and the service's
  own reschedule window, or null. The Space takes the Reschedule button
  and its sentence from it, and a reschedule request is decided by the
  same rule (`@eleva/scheduling` `member-booking.ts`). Before, the button
  followed the refund alone and could offer a move the server refused.
- Waiting room: start time, when joining opens, one instruction and "Your
  call is private and is not recorded." The transcript sentence left the
  waiting room; a member who allowed AI processing now sees the transcript
  notice on the camera check, before joining, and again in the call.
- Judges round 1: UI 8.3, UX + writing 8.3, trust/legal/a11y 8.7 (a
  payment row said "Paid" twice; a dot could start a wrapped line on a
  phone; phone cards gave no sign they open). Round 2, after fixes: UI 8.8,
  UX + writing 8.9, trust/legal/a11y 9.2. The refunded payment row, the
  line after the reschedule deadline, Join on a just-started session and
  the transcript notice on the camera check were judged from code: the
  captures do not reach those states, and the `charged` filter has no
  query test yet.
- Out of scope, for later slices: an in-person session shows no address
  and a phone session does not say who calls; a session in progress still
  sits under "Past" (it now offers Join there); the waiting room shows
  device-local 24-hour times while the Space shows the booking's zone;
  status words "No show" and "Pending payment", and an unpaid session has
  no way to finish paying; a cancelled session page has no help line or
  refund status; home still shows an empty "Past sessions" box (MEM-01).
- Owner: engineering
- Reference: `apps/app/src/app/space/`, `packages/video/src/join-cta.tsx`,
  `packages/video/src/client/waiting-room.tsx`,
  `packages/db/src/queries/member.ts`, `design-audit/plan.json` (D7.4)

### 2026-11-17: Calm checkout and thank-you (design slice D7.3) (active)

- Part of phase 7, "Calm, end to end". Mobbin `04-booking-checkout` 20–22
  (Time2book calm confirmation, Calendly one-line confirmation, Maze
  one-line "need changes"); findings BOOK-19 to BOOK-21.
- Consents follow the layered notice (EDPB), as on Privacy (D5.9): the
  first layer shows what the health information is for, who gets it (the
  expert), that it is never used for advertising, and the right to
  withdraw (GDPR Art. 7(3)). "Details" opens a titled dialog with how to
  withdraw (Privacy settings or privacy@eleva.care) and the health data
  notice. The optional AI consent has the same shape: one visible line
  ("{name} checks every report. You can turn this off any time.") and
  Details with the email route and the AI processing notice. Details are
  in a dialog, never only in a popover.
- Removed repeated hints: the country hint, the promo-code hint (the promo
  line now shows only an error; it stays in the accessibility tree as
  `sr-only` with `aria-live`, so the error is announced).
- Thank-you: the calendar note ("what Google or Microsoft receive") moved
  into an (i) beside "Add to calendar"; the pill stays centred. The access
  line on the summary card shows only for phone, in-person and request
  bookings (video join is in "What happens next"). The Space invite is one
  heading, one line and one button. The join step says the link is in the
  confirmation email and no account is needed.
- Judges round 2: UI 8.8, UX + writing 8.7, trust/legal/a11y 8.6. Out of
  scope: showing the calendar note as a caption
  inside the calendar menu (judge nice-to-have); consent copy still needs
  legal review before launch (D1.3).

### 2026-11-17: Calmer public profile (design slice D7.2) (active)

- Part of phase 7, "Calm, end to end". Mobbin `03-profile` 22–24
  (Skillshare session cards, Preply verified line, Upwork booking card);
  findings PROF-11 to PROF-14.
- Service cards lead with the title and a quiet line under it ("60 min ·
  Video call"; several ways to meet read "20 min · Video or phone"); the
  uppercase eyebrow and the repeated city list are gone (places stay listed
  on the card). "See times" on a card is an outline button, so the booking
  card is the one solid action.
- "How booking works" (added in D2.2) is removed: the booking card and the
  FAQ said the same. Its one unique fact became the FAQ item "How do I
  join?" (everything is in the confirmation email; the video link works
  from 15 minutes before).
- "What we check" moved from an inline disclosure into an (i) popover
  beside "Registration checked by Eleva" (outside the heading, 44 px tap
  area on phones). It describes Eleva's own check, not a cost or legal
  duty, so it may sit in a popover; the licence, professional body and ERS
  numbers stay visible.
- The booking card footer keeps "No account needed" and the cancellation
  line; it no longer repeats the duration and price (in the service
  choice) or "Registration checked" (in the hero).
- Still visible (ERS Regulation 1058/2016 and booking rules): professional
  body, licence and ERS numbers, where care is given, price, the
  cancellation line before picking a time.

### 2026-11-16: No labels above headlines in the dashboards (design slice D7.1) (active)

- Founder direction (2026-11-16): make the product calm, uncluttered and
  joyful end to end. A read-only audit found about 40 clutter points; they
  are planned as phase 7, "Calm, end to end" (D7.1–D7.8) in
  `design-audit/plan.json`.
- Change: the small uppercase eyebrow above the headline is gone from 19
  pages in the member Space, the expert practice, clinic, academy and admin
  apps. `PageHeader` in `@eleva/ui` no longer accepts an `eyebrow`, so it
  cannot come back; unused `eyebrow` keys were deleted in en/pt/es. On the
  expert session report the date moved from the eyebrow into the page line.
  Marketing sections (`Section`/`Eyebrow` blocks on public pages) are not
  page headlines and keep their labels; the public profile's service-card
  label is D7.2.
- Judges round 1 asked to keep what the eyebrows said: the Space report
  headline is now "Report from {name}"; the session report line is one
  translated message with `{date}`; detail pages open with a "← Members" /
  "← Sessions" link (a shared `BackLink` in `@eleva/dashboard/back-link`,
  replacing seven copies). The expert home header no longer touches the
  stat cards. Also: the shared `Dialog` caps its height at the screen and
  scrolls (Greptile on #430).
- Proof: typecheck for app, expert, team, academy, admin, docs and ui; lint
  (warnings unchanged from main); i18n parity; before/after captures in
  `design-audit/captures/2026-11-16-eyebrows-{before,after}/`, including
  member and session detail and the setup wizard; Mobbin
  `07-expert-dashboard/32` (Calm), finding XDASH-31, criterion added.
  Judges round 1: UI 8.0, UX 7.5, trust 8.0; round 2: UI 9.0, UX 8.5,
  trust 8.5.
- Not captured: the Space report detail and the expert session report (the
  seed has no published report); both changes there are copy only.

### 2026-11-16: Calm consent: one line and Details on Privacy (design slice D5.9) (active)

- Founder feedback: the inline consent text on `/account/privacy` was
  cluttered and stressful; the earlier popover version felt calmer.
- Change: a layered notice (EDPB transparency guidance). Each consent row
  shows its title and one visible line with the purpose, what it covers and
  what turning it on means. Health data names "your health information",
  who uses it (the experts you book with) and that it is needed to book and
  while a session is booked. Health data and AI open a **Details** dialog
  with the bullets and a link to the full notice; news needs no Details.
  The consent text is never only in a popover
  (`docs/eleva-v3/brand-book/messaging-framework.md`).
- AI copy now matches `legal/*/ai-processing.mdx`: the title is "Session
  transcripts and AI help" (what the switch does today), drafting is
  described as later, "runs in the EU and is never trained on your data",
  and withdrawal keeps transcripts already saved.
- Proof: account typecheck and lint, en/pt/es key parity, captures in
  `design-audit/captures/2026-11-16-consent-{before,after}/`; Mobbin
  `12-account-settings` 11–12 (Claude, Airbnb), finding ACC-07, criterion
  added. Judges round 1: UI 8.0, UX 7.5, trust 7.5; round 2: UI 9.0,
  UX 8.7, trust 8.6.
- Follow-ups (not done): DPO to confirm the notice version alone is enough
  evidence of the wording a member saw (no separate text revision is
  recorded); legal view on locking health-data withdrawal while a session is
  booked (Art. 7(3)); legal review of the rewritten copy (D5.3).

### 2026-11-16: One account home: settings and privacy live only in /account (design slice D5.8) (active)

- Decision (founder, 2026-11-16: "I do not want to have double routes for
  the same"): everything about the person lives in `/account`, in short
  pages: Profile (photo, name, sign-in email, language, time zone,
  appearance), Notifications, Security, Privacy, Workspaces, and Billing only
  for people with an expert practice or a clinic. `/space/settings` and
  `/space/privacy` are permanent redirects to the gateway's `/account/…`; the
  Space sidebar keeps Settings and Privacy under an "Account" group that
  opens `/account`. `/expert/{slug}` practice settings stay separate (they
  are practice settings, not personal ones).
- Why: both pages already wrote the same user row (`updateMemberProfile`,
  `/users/locale`, `/users/avatar`); consents, notification preferences, data
  copies and deletion are keyed by user. The `/me` and `/privacy` routes act
  for the person's own Space, so the account app now names the Space in its
  API calls (`apps/account/src/lib/personal-api.ts`); no API change.
- Notifications show only real choices (backend: `channelEnabled`,
  `quietHoursSilence` in `@eleva/notifications`): payment and account
  messages are always sent, so they show as switches that are on and
  locked, with "Always on"; session and reminder messages (email and
  in-app) are switches that save at once. Session emails stay a real
  switch because the backend deliberately honours that preference (only an
  expert cancel, decline or expiry bypasses it); making them always on is a
  product call for later. The unused "Marketing" notification row is gone:
  news emails follow the marketing consent on Privacy. Text messages and
  quiet hours are not offered: they need a verified phone number that no
  page collects yet.
- Privacy splits "What you agreed to" (Terms, Privacy notice: agreed date
  or the current version's date, a Read link, and an Agree button only when
  there is no record or it is for an older version) from "Your choices"
  (health data processing, news, AI help: switches). Every consent's full
  statement is on the page, never only in a popover; the AI and health-data
  texts keep their approved meaning and link to their notices. Deletion is
  rewritten to match `account-deletion.ts`: sessions are cancelled on
  confirm and are not restored by keeping the account, paid ones are marked
  for a refund, payment records and expert notes are kept with the name
  replaced by a code, and what the member wrote is erased; the confirm is a
  non-dismissable alert dialog. The data-copy card shows the latest request
  on arrival (`getLatestDsarRequestForUser`). The rewritten copy has
  **not** had legal review (D5.3 stays `legalReview`).
- Security: password only for people who have one (changing it signs out
  other devices); two-step verification as a dialog (password, QR code and
  setup key, backup codes she confirms she saved, code) and only when a
  password exists; passkey removal asks first; passkeys list; Google; "Where
  you're signed in" with device names (`@eleva/auth/user-agent`), "This
  device", last active, sign out one or all others.
- Hierarchy rule, now in `docs/eleva-v3/brand-book/messaging-framework.md`:
  headline and one line per page (no eyebrow), title and one line per card,
  a hint only when it prevents a mistake or says who sees a value,
  background in an (i) popover (`@eleva/ui` `InfoPopover`), and what a
  member must know before an irreversible step in the dialog she confirms.
- Research: Mobbin library `_context/mobbin/library/12-account-settings/`
  (Linear, Render, StackAI, Plain, Kiwi.com, Pipedrive, Square, QuickBooks);
  captures `docs/eleva-v3/design-audit/captures/2026-11-16-account-before/`
  and `…-account-after/` (`12-account-settings`).
- Out of scope, follow-ups: sign-up does not record Terms and Privacy
  acceptance (ACC-03, D5.3, needs legal review); a mobile number with
  verification, then text messages and quiet hours (D5.5); billing plan
  copy and translations, and moving plans into practice settings (D5.5);
  setting a password for people who sign in with Google or an email link;
  regenerating backup codes; first name and surname as separate fields
  from sign-up to Profile (founder asked, next slice); a mobile number with
  verification on Profile (the API `/me/phone/verify-*` and Twilio sending
  exist; only the page is missing), which brings back the text-message
  column and quiet hours (next slice, with the name split). DPO review:
  "You need this on to book" makes health-data consent a condition of
  booking (GDPR Art. 7(4)); defensible because care needs the data, but it
  needs the DPO's sign-off alongside ACC-03.
- Owner: engineering + founder
- Status: `active`

### 2026-11-16: Calendar data in the privacy notice; disconnect withdraws access (Google verification prep) (active)

- Decision (founder, 2026-11-16): Google's OAuth verification reviews
  `dev.eleva.care` and `dev.eleva.care/legal/privacy` (the apex still serves
  the old app). At the eleva.care cutover the consent screen links move to
  the apex, which needs a short brand re-check.
- Privacy notice (EN/PT/ES, `lastUpdated` and `CONSENT_DOCUMENT_VERSION`
  2026-11-16): a "Connected calendars (experts)" data item, a purpose row,
  Google and Microsoft named as independent controllers for calendar
  connections, a retention row, and Google's Limited Use statement ("Data
  from Google"). The text matches the code: busy times are cached for up to
  5 minutes (start and end only), events carry the service name and time
  only, and Eleva changes only the events it added.
- Disconnect now withdraws the access instead of only hiding it:
  - Google: the grant is revoked at Google (best effort).
  - Both providers: the stored tokens are deleted, and the account's calendar
    permissions are removed.
  - Signing in with the same account still works.
  - Fixes a bug where the calendars page relinked a disconnected account on
    the next visit.
- Not yet: consent screen scopes and justifications, demo video and
  submission (Google); Partner Center and publisher verification
  (Microsoft); "Sign in with Microsoft" with full sign-up (founder chose full
  sign-up, built in its own slice).
- Owner: founder (legal text) + engineering
- Reference: `packages/content/content/legal/*/privacy.mdx`,
  `packages/auth/src/calendar-accounts.ts` (`releaseCalendarAccount`),
  `packages/auth/src/provider-token.ts` (`revokeProviderGrant`)

### 2026-11-16: A new member's Space shows the workspace switcher; "Create workspace" replaces "Offer sessions" (active)

- Owner: founder (product) + engineering
- Founder review of a brand-new member's `/space`: the sidebar "Back" link
  pointed at the page you were on, and the avatar menu's "Offer sessions on
  Eleva" only led to an expert practice although a clinic or academy can
  also be created.
- Mobbin check (Jitter, hilos): the person's own workspace sits at the top
  of the sidebar with a dropdown even when it is the only one, and that
  dropdown is where a new workspace is created.
- Decision: `/space` always shows the sidebar workspace switcher (the Space,
  plus "Create workspace" at the bottom), even when the Space is the only
  workspace. This supersedes the 2026-11-09 rule "the switcher shows a menu
  only with two or more workspaces" for the Space. The avatar menu row
  becomes "Create workspace – A practice, clinic or academy" (same copy as
  the switcher). In the apps it opens the same picker pop-up as the
  sidebar, not the expert form; on the public website, where the pop-up is
  not mounted, it links to the picker page `/account/workspaces/new`. It
  still shows only until the person has a work workspace. `/account` and
  the staff console keep their "Back" link.

### 2026-11-16: Change setup answers after setup (active)

- Change (references `_context/mobbin/library/07-expert-dashboard` 25–28):
  Perfil público gains "Where you practise" (practice country, countries
  served, languages, worldwide remote) and "How you meet members" (online,
  in person, phone); Finance › Invoicing gains "Tax number for your
  invoices". They reuse the setup fields (`_components/practice-fields`,
  `session-modes-field`, `practice-value`), so setup and settings save the
  same thing. Licence fields stay on the licence page.
- Rules (API): `PATCH /expert/practice` refuses a new practice country
  once the licence is filed or listed (`PRACTICE_COUNTRY_LOCKED`; the
  country follows the licence, changes go through support).
  `PATCH /expert/profile` refuses dropping a way of meeting that a
  published service offers (`SESSION_MODE_IN_USE`) and checks the NIF per
  practice country (`INVALID_TAX_ID`; PT NIF/NIPC, ES DNI/NIE/CIF, BR
  CPF/CNPJ via `@eleva/config/tax-id`), storing it normalised. Refusals
  name the services in the reader's language (the published-modes query
  now returns localised titles).
- Captures: `docs/eleva-v3/design-audit/captures/2026-11-16-before-practice-settings/`
  and `2026-11-16-after-practice-settings/` (seeded demo expert, Spanish).
- Judges panel: round 1 UI 7.5, UX 7.0, trust 6.5; round 2 UI 8.5, UX
  8.5, trust 8.5.
- Follow-ups (not shipped): a note before saving that lists what published
  services use; keep the refusal visible until that conflict is resolved
  rather than on any edit; support address as a link in the locked-country
  note; the legacy `languages` / `practiceCountries` / `worldwideMode`
  fields on `PATCH /expert/profile` still skip the published-service
  checks and should be removed or routed through `/expert/practice`.

### 2026-11-16: Connected calendars redesign, narrower Google access, Outlook linking (design slice D5.6) (active)

- Change: `/expert/{slug}/calendars` now has two sections, in the
  cal.com / Calendly pattern. **Where new sessions go** is one picker grouped
  by account, offering only calendars the expert can write to; each option
  shows the provider logo, the calendar name and the account email.
  **Check for conflicts** is one card per account, with a switch per
  calendar. Right after a connection, the main calendar is checked and, if no
  destination exists yet, set as the destination; a toast says so. The
  destination calendar is always checked and shown locked.
- Before leaving for Google or Microsoft, a permissions step lists what Eleva
  can do, what stays the expert's ("What stays yours"), and that Eleva sees
  the name and email. The same list sits under each account card.
  Disconnecting stops Eleva using the connection. The dialog links to the
  provider's app-access page, where the expert can remove the grant itself.
  The Better Auth `account` row stays, because the same Google account may be
  the expert's sign-in.
- Official Google Calendar and Outlook (2025) icons live in `@eleva/ui`
  (`provider-logo`). The Google "G" moved there from the sign-in button.
  `@eleva/ui` gains `Switch` (aria-luma), and `@eleva/icons` gains
  `LockSimpleIcon`.
- Google access is narrower: `calendar.calendarlist.readonly` and
  `calendar.events.freebusy` (non-sensitive), plus `calendar.events.owned`
  (sensitive) instead of full `calendar`. Calendars report `writable` (Google
  `accessRole === "owner"`, Microsoft `canEdit`). `PUT …/destination` refuses
  a read-only calendar with 422 `calendar_read_only`, and
  `assertExternalCalendar` treats it as forbidden.
- Outlook linking works: `accountLinking.trustedProviders` adds `microsoft`,
  and `allowDifferentEmails: true` lets a signed-in expert link a Microsoft
  account whose email differs from their Eleva one. `guardAccountLink` still
  refuses any link without a signed-in owner. The account label is the email
  from the provider's ID token, not Microsoft's internal `outlook_…` alias or
  a GUID.
- Failed sign-ins and links land on a friendly `/callback` page in
  `apps/account` (`onAPIError.errorURL`): expired or doubled steps, "you chose
  not to give access", and a generic case, each with a way back. Cancelling
  at Google or Microsoft from the calendar page shows a neutral toast, not an
  error.
- Proof:
  - unit suites (auth incl. `emailFromIdToken`, calendar, api, expert, ui),
    typecheck, lint and i18n parity;
  - local run against the dev database with a real Outlook account: link,
    calendar list, check a calendar, choose the destination, lock and badge,
    loading skeletons, bogus callback → friendly page.
  - Before and after captures are in
    `design-audit/captures/2026-11-16-calendars-{before,after}/`; the
    Mobbin references are `07-expert-dashboard` 13–24.
- Judges panel: round 1 UI 8.0, UX 8.0, trust 7.0; round 2 UI 8.6, UX 8.7,
  trust 8.6. Round 2 asked for: honest access copy that matches the scopes,
  a "what stays yours" list, a way to remove the grant at the provider, a
  calmer locked switch, and the account in the destination picker. The two
  round-2 nits (separate personal and work Microsoft links; one-line rows on
  phones) are fixed too. The empty-state capture (`11-calendars`) predates
  the trimmed `empty.body` copy.
- Not yet:
  - Google OAuth verification. Declare the three scopes in the consent
    screen, add Google's Limited Use statement to the privacy policy
    (founder/legal approval and a `CONSENT_DOCUMENT_VERSION` bump), record
    the demo video and submit. Until then the app shows "unverified" and is
    capped at 100 users.
  - Microsoft publisher verification (Partner Center ID and a DNS-verified
    domain). Until then work or school accounts may not be able to consent.
    The Entra client secret expires 2028-11-15.
  - "Sign in with Microsoft" is not built. New personal Microsoft accounts
    would fail the verified-email rule at sign-up, so it needs a product
    decision first.
  - Production proof on `dev.eleva.care` with a real expert account (Google
    and Outlook) after deploy.
  - Disconnect keeps the refresh token on the Better Auth `account` row,
    because the same account may be the expert's sign-in. For data
    minimisation, drop the calendar grant (or the token) when that account
    is not used for sign-in.
- Owner: engineering
- Reference: `apps/expert/src/app/expert/[orgSlug]/calendars/`,
  `packages/auth/src/server/auth.ts`, `packages/auth/src/calendar-accounts.ts`,
  `design-audit/plan.json` (D5.6)

### 2026-11-16: An expert can close and reopen a practice through the API (ADR-026 slice 6a) (active)

- `expert_profiles.closed_at` (migration `0077`) marks a practice its owner
  closed. Every public read (profile, services, marketplace listings, the
  booking funnel) now uses one rule, `publiclyVisibleExpert`: active, licence
  verified, not deleted, not closed. The public profile of a closed practice
  answers `410 PRACTICE_CLOSED`, but only when it would otherwise be public,
  so drafts and unverified profiles stay unknown.
- `GET /expert/closure/readiness` is the dry run. `POST /expert/closure`
  closes: owner only, a session signed in within the last 15 minutes (API
  keys and JWTs never pass), the practice's username typed to confirm, and
  an optional `Idempotency-Key`. In one audited transaction it sets
  `closed_at`, re-checks the blockers (a booking made a moment earlier rolls
  it back), removes every non-owner member and cancels pending invitations.
  `POST /expert/closure/reopen` (owner only) clears it; the profile shows
  again only if it still passes the public checks. Audit: `expert_profile`
  `closed` / `reactivated`.
- No booking can land after closure: a reservation takes a shared lock on
  the expert profile row and is refused when the practice is closed, and
  closing updates that row, so the two serialize. Live holds (`active`,
  `reserved`) count as future bookings, so a hold being confirmed always
  blocks the closure. Private booking links of a closed practice stop
  working too.
- Nobody joins a closed practice: Better Auth's `beforeCreateInvitation`,
  `beforeAddMember` and `beforeAcceptInvitation` refuse with
  `PRACTICE_CLOSED`, so removed delegates cannot come back. Those hooks
  run before Better Auth writes, so a join racing the closure could land
  just after it: `afterAddMember` and `afterAcceptInvitation` re-check and
  evict, and every closure runs one more audited sweep after it commits.
- Bookings and live holds are counted in one statement (one snapshot), so a
  hold being confirmed into a booking is never counted as neither. Session
  renewal never moves `authenticatedAt` (Better Auth renews only
  `expiresAt`/`updatedAt`).
- Blockers: future bookings and live holds; pending refunds (including transfer
  reversals); open disputes; payouts still owed (`pending`, `scheduled`,
  `approval_required`, `held`, `failed`, `reversal_pending`; `transferred`
  counts as settled because the money is in the expert's own Stripe account,
  which is kept); an unpaid Eleva subscription.
- Closed the paths that could free a username: Better Auth's organization
  delete is disabled (`disableOrganizationDeletion`), and an org's slug can no
  longer change through Better Auth's update. Nothing in Eleva called either.
- API identities now carry `authenticatedAt` (when the session was signed
  in; null for JWTs and API keys) for step-up checks.
- Proof: unit and route tests; a database-backed test (blockers refuse and
  roll back, owner-only, delegates and invitations end, hidden from public
  reads, 410 helper, audit row, reopen) that passes on the local dev branch
  and runs in CI as "Domain integration (app role)".
- Until 6b, the web profile shows a closed practice as not found.
- Follow-ups, not in this slice: the expert settings page, "Close your
  practice" and the "Practice closed" public page (6b); the practice's
  "accepting bookings" switch is saved but never checked when a booking is
  made; clinics (team orgs) have no closure flow yet.
- Owner: engineering
- Status: `active`

### 2026-11-16: Dashboards are hidden from search engines; old inbox links migrated (ADR-026 slice 4) (active)

- Every signed-in app (member, expert, team, academy, account, admin) now
  sends `X-Robots-Tag: noindex, nofollow` on every page, through a `noindex`
  option on the shared `withHeaders`. A unit guard fails if any of those
  apps drops it. robots.txt still allows the paths so crawlers can read the
  header.
- Referrers stay `strict-origin-when-cross-origin` (paths, and so booking
  ids, never leave eleva.care; video join pages send none). A stricter
  `same-origin` was not adopted because Stripe and Google sign-in flows can
  rely on the origin.
- Migration `0076_namespaced_notification_links` rewrites stored in-app
  notification links to the new addresses: `/{slug}/team/…` →
  `/expert/{slug}/…` (the CRM follow-up digest wrote these before #407),
  `/{slug}/admin/…` → `/team/{slug}/…`, `/{slug}/academy/…` →
  `/academy/{slug}/…`, `/space-{hex}/…` → `/space/…`. Links already in the
  new shape, fixed routes and public profiles are untouched; re-running it
  changes nothing. CI migrates preview branches only: production needs
  `0076` applied explicitly.
- Founder decisions for the closure slice (recorded in ADR-026): a closed
  practice's public address shows a "Practice closed" page served as 410, and
  the owner can reopen the practice while the username is held.
- Not yet: expert settings and "Close your practice" (slice 6).
- Owner: engineering
- Status: `active`

### 2026-11-16: One expert practice per person (ADR-026) (active)

- Rule: a person owns at most one expert practice; it holds several
  specialties and services. A separate company or NIF is a Team (clinic).
  Only the `owner` membership counts: an admin helping in someone else's
  practice, delegates and clinic seats never block their own practice. The
  picker reads the same server rule (`loadExistingPractice`), so UI and API
  never disagree.
- Enforced on every creation path: Better Auth `beforeCreateOrganization`
  refuses a second `expert` org (409 `EXPERT_PRACTICE_EXISTS`), and
  `POST /organizations` answers 409 with the practice's `slug` and `path`
  (documented in OpenAPI) so a person or agent can go there instead.
- UI: the workspace picker (switcher modal and `/account/workspaces/new`)
  shows the Expert card as the practice the person already has, with "Open
  your practice"; `/account/workspaces/create/expert` redirects there.
  Pattern reference: Mobbin, Qatalog "Select your account" (open what you
  have before creating another).
- Data: the pilot expert's test practice `sdasdas` was removed from
  production on founder request (Stripe test subscription cancelled and
  customer deleted first; audit row `organization.deleted`; restore branch
  `restore/pre-sdasdas-delete-2026-11-16`).
- Owner detection parses Better Auth role lists (`owner,admin`) with
  `toMembershipSeniority`, not an exact string match.
- When the hook refuses a request that raced another, `POST /organizations`
  still answers the documented 409. Known gap: two requests that both pass
  the check before either commits can still both create a practice (no
  database constraint across `member` and `organization`); acceptable
  pre-launch, revisit with the expert closure API.
- Not judged by the full design panel (small state change on an existing
  card); EN/PT/ES copy written natively.

### 2026-11-16: Clinics live at /team/{slug} and academies at /academy/{slug} (ADR-026 slice 3) (active)

- Change: clinic management moved from `/{slug}/admin` to `/team/{slug}`
  (`/team/{slug}/notifications`), and lecturer tools from `/{slug}/academy` to
  `/academy/{slug}`. Clinicians keep using `/expert/{clinic}`; a clinic manager
  who opens it is sent to `/team/{clinic}`.
- Gateway routing now has no `/{slug}/…` dashboard rules: every signed-in
  surface is chosen by its first segment (`/space`, `/expert`, `/team`,
  `/academy`, `/account`), and any other root address is public.
  `workspaceSlugFromPath` reads only namespaced addresses, so a public
  `/{username}` never names a workspace for Server Actions or `x-eleva-org`.
- `/academy/{slug}` now answers 404 unless the workspace is an academy, the
  same type check the expert and team layouts already make.
- The last active workspace cookie also remembers team and academy slugs (the
  shared auth proxy already handled every slugged namespace).
- Fixed on the way: a clinic manager opening `/expert/{clinic}` was redirected
  with a relative path, which stayed on the expert app's own host in local dev
  and ended on a 404; the hop now goes through the gateway URL.
- Proof: unit suites (config, auth, dashboard, gateway), typecheck and lint;
  local check with the seeded clinic manager — `/team/clinicamota` and its
  inbox 200 and set `eleva-last-org=clinicamota`, `/expert/clinicamota` →
  `/team/clinicamota` 200, `/clinicamota/admin` and `/academy/clinicamota` 404.
  No seeded lecturer exists, so `/academy/{slug}` was not opened signed in.
- Not yet: noindex headers, stored CRM inbox links, the one-practice guard,
  expert settings and closure.
- Owner: engineering
- Status: `active`

### 2026-11-16: The member Space lives at /space, with no name in the link (ADR-026 slice 2) (active)

- Change: the member hub moved from `/space-{12 hex}` to `/space`
  (`/space/sessions`, `/space/reports/{id}`, …). Each person has one Space,
  found from the session; the personal org slug stays in the database as an
  internal id. No production data was edited (founder chose the code path
  over renaming the pilot member's slug).
- Gateway routing reads the address only (ADR-026): `/space` and `/join` go
  to the member app, `/expert/*` to the expert app, `/account/*`,
  `/onboarding` and the sign-in routes to the account app, `/{slug}/admin`
  and `/{slug}/academy` to the clinic and academy apps (until `/team` and
  `/academy` ship), and `/docs` to the help center. Any other root address is
  public: `/{username}` is the profile and `/{username}/{service}` the booking
  funnel. The per-request org-type database lookup is gone.
- The last active workspace (`eleva-last-org`) is written by every zone's
  auth proxy (`space` or the expert slug); `/dashboard` checks it against the
  person's memberships and falls back to their own session.
- Dashboard logos and "Back" now always go to the workspace home, never to
  `/{slug}` (the public profile).
- Proof: unit suites; local check with the demo member — `/space` and its
  five pages 200, gateway `/space/sessions` → member app, old
  `/space-3d4f155f88c8` → 404, `/dashboard` → `/space` from either cookie,
  and a settings Server Action saved and persisted under `/space/settings`.
  The full `e2e/member.spec.ts` sign-up journey did not finish locally: a cold
  account dev server reloads `/signup` in a loop on an existing
  `packages/observability` Edge instrumentation warning, not on this change.
- Not yet: `/team/{slug}`, `/academy/{slug}`, noindex headers, stored CRM
  inbox links, the one-practice guard, expert settings and closure.
- Owner: engineering
- Status: `active`

### 2026-11-16: Every workspace lives under a fixed namespace (ADR-026) (active)

- Decision ([ADR-026](./adrs/ADR-026-namespaced-workspace-urls.md)): public
  profiles stay at `/{username}`; signed-in tools move to `/space` (member hub,
  no slug), `/expert/{slug}`, `/team/{slug}` and `/academy/{slug}`;
  `/account/settings` is unchanged. One expert practice per person (many
  specialties and services); an expert closes a practice, never self-deletes it.
- Research: Mobbin (Instagram professional account, Upwork specialized
  profiles, Whereby personal account, Deputy/Sketch businesses), LinkedIn,
  GitHub, Airbnb, Udemy and Doctolib URL patterns, Next.js multi-zones guide.
  Context7 was not connected in that session; the Next.js guide was read from
  the published docs.
- Panel (UX/IA, UX writing EN/PT/ES, trust/legal/a11y, platform): `space` 4/4
  with no slug 4/4, `expert` 4/4, `team` 4/4, `academy` 2 of 4 (`teach` and
  `instructor` 1 each; `teach` had the best total score and is held).
- Shipped in slice 1: `/expert/{slug}` for an expert's own practice and a
  clinician seat in a clinic; the duplicate `[orgSlug]/team` tree is gone; the
  partner-decision email and the "no access" redirect no longer land on the
  public profile.
- Not yet shipped (next slices): `/team/{slug}`, `/academy/{slug}`, `/space`,
  dropping the gateway's org-type lookup, the last-org cookie as
  `{namespace}:{slug}`, noindex headers, migrating stored CRM inbox links,
  the one-practice guard, expert settings and the closure API.
- Owner: engineering
- Status: `active`

### 2026-11-15: Correct licence details while verification is pending (active)

- Change (references `_context/mobbin/library/06-expert-onboarding` 13–15):
  the pending licence card keeps the summary of what was sent, a "Sent on
  {date}" line and a quiet "Edit details" button. Editing swaps the card to
  the form (the next-steps list and "why we ask" note are hidden), says
  that sending starts the check again, refuses to resend unchanged details,
  and returns focus to the button on cancel or send. A correction updates
  the open application in place (no second review row) and the audit
  payload lists the changed field names, not values.
- Unchanged: a verified licence stays locked (support only), because the
  numbers appear on the public profile; public profiles read only the
  approved application, so a pending edit never reaches members.
- Captures: `docs/eleva-v3/design-audit/captures/2026-11-15-before-licence-edit/`
  and `2026-11-15-after-licence-edit/` (seeded demo expert, Spanish).
- Judges panel: round 1 UI 8.0, UX 8.0, trust 7.5; round 2 UI 8.7, UX 8.8,
  trust 8.6. Open nits: the shared outline button reads faint on a white
  card; a listed expert might like "your profile stays visible" in the edit
  note; manual VoiceOver/NVDA pass not done.
- Owner: engineering
- Status: `active`

### 2026-11-15: Portrait-led expert profile header (D2.2) (active)

- Change (design slice D2.2, references `_context/mobbin/library/03-profile`
  16–21): the profile opens with a large 4:5 portrait (edge to edge on
  phones, the name and headline set on it); without a photo the same frame
  holds a teal field with her initials. Under the name: the registration
  proof, then fact rows with icons (languages, how and where you meet,
  where she sees members; the whole EU reads "across the EU"), then area
  chips, her links and an icon-only share. Training is not repeated in the
  header (it has its own section).
- Body: a three-step "How booking works" (choose, book, everything is in
  your email) replaces the FAQ items that said the same; the FAQ keeps
  account, cancel and who provides care. Free sessions show no "free
  cancellation" line. A profile with nothing bookable says bookings open
  once a service is added and offers bookable experts in the same area (or
  on Eleva, when she has no area), never a dead end.
- Payment copy names no method ("pay securely online"): methods come from
  the Stripe payment-method configuration and vary by country.
- Follow-ups (not shipped): "Tell me when bookings open" email on an empty
  profile (PROF-08, needs a consented notify list); a profession line when
  the headline is empty (setup should require the headline, Phase D4);
  "My approach", "Your first session" and a two-line header bio (PROF-02,
  from setup data, D4); "New on Eleva"; reviews; the next free time in the
  hero; whole-euro prices (D2.3).
- Judges panel: round 1 UI 7.8, UX 7.5, trust 8.0; round 2 UI 8.6, UX 8.7,
  trust 8.8. Open nits: the no-photo hero and the small-tile initials use
  two styles on one page; long in-person service labels wrap on phones.
- Owner: engineering
- Status: `active`

### 2026-11-15: Accepting a clinic invitation (11.1c) (active)

- Change (Phase 11.1c): invitation emails link to `/accept-invitation`
  (account app), which now exists. It names the clinic, who invited her and
  to which email, and offers Join, Decline (final) and Decide later.
  Wrong account, unavailable and unverified-email states each say what to
  do; switching account signs out and returns to the invitation.
- Accepting and declining are audited from Better Auth's
  `after*Invitation` hooks (`membership.created`, `invitation.rejected`);
  a failed audit is reported to the error monitor. Invitations require a
  verified email (`requireEmailVerificationOnInvitation`). Account-app
  paths are reserved usernames, with a test keeping them in sync.
- Follow-ups (not shipped): accept through an `apps/api` route so the
  membership and its audit row commit atomically; Better Auth invitation
  endpoints in `/openapi.json`; the inviter's display name instead of
  email; a resend button on the verify state; auditing invitation sending
  (team UI slice). When the clinic shared-records toggle ships, the
  invitation must say records of clinic bookings may be shared among its
  experts.
- Judges panel: round 1 UI/UX 7.6, trust 7.4; round 2 UI/UX 8.8, trust 8.8.
- Owner: engineering
- Status: `active`

### 2026-11-15: Checked-registration proof on profiles and cards (D2.1) (active)

- Change (design slice D2.1): under the expert's name, a proof block says
  Eleva checked the registration and in which month (the approval's
  `reviewed_at`, published at month precision), names the professional body
  and licence and the ERS number, and explains "What we check" in line with
  the staff checklist (register entry active, name matches, ERS confirmed)
  and its limit (registration, not an assessment of the care). The check
  repeats in the booking card and on every explorer card (every listed
  expert passed it: `licenceVerified()`); how the list is ordered sits above
  the results.
- Legal wording approved by the founder on 2026-11-15 (checked and
  correct as shipped): "checked" (EN), "confirmada" (PT) and "comprobada"
  (ES) for the mark (DL 238/2015, ERS Regulation 1058/2016). The legal
  terms (`content/legal/*/terms.mdx` clauses 1, 3 and 8) keep "verified /
  verificada"; the founder accepted both words as they stand.
- Follow-ups (not shipped): the body name links to its website, not a
  public-register search (add `registerSearchUrl` per body where one
  exists); no recheck cadence exists, so the mark shows the month of the
  last check only; the explorer's trust line has no "What we check" target
  yet; a Top Expert card is not in the design capture (no seeded Top
  Expert).
- Owner: engineering; legal wording: founder (approved 2026-11-15)
- Status: `active`

### 2026-11-14: A clinic is verified by an approved staff check, not a profile flag (active)

- Decision (Phase 11.1): the phase spec gates the clinic public surface on
  `clinic_profiles.verification_status = 'verified'`. `clinic_profiles` is
  tenant-writable, so a status column there would let a clinic mark itself
  verified. Instead, a clinic is verified while an `approved` row exists in
  `clinic_verifications`, a staff-decided queue with the same RLS shape as
  `become_partner_applications` (the clinic files or refiles a pending row;
  decisions and deletes are platform-admin only; an approved row needs a
  reviewer, a date and every `CLINIC_CHECKLIST_ITEMS` check). This mirrors
  `licenceVerified()` for experts.
- The legal name and NIF live only on `clinic_verifications` (not on the
  profile), so editing the profile can never change who was verified; a
  new identity is a new filing and review. Invoices use the latest
  approved row.
- Also added: billing address, specialties and `payout_mode` (default
  `expert`); `bookings.attributed_org_id`, set only
  from the booking source (later 11.1 PR).
- Production database: migrations 0074 and 0075 applied to the production
  Neon `main` branch on 2026-11-15 at the founder's request, after restore
  branch `restore/pre-0074-0075-2026-11-15`. Nothing is pending there; the
  new clinic columns and `clinic_verifications` exist.
- Owner: engineering

### 2026-11-14: Thank-you page and booking unhappy paths (D1.5) (active)

- Change (design slice D1.5): the thank-you page names the expert and the
  time, says where the confirmation went, puts Add to calendar first (Google,
  Outlook.com, Microsoft 365 links built in the browser, or the `.ics` file),
  lists dated next steps and every dated cancellation line, and gives the
  Space invitation its own band. Steps follow the confirm state: pending
  says we are confirming, a failed confirm shows only the retry. Requests
  promise nothing that only exists after the expert accepts.
- Unhappy paths are next steps: a taken time returns to the times naming
  it (details kept, nearest open day shown); an ended hold says nothing was
  charged and offers "See open times"; a decline says nothing was charged
  only when Stripe reports `paymentFailed`, and a thrown confirm says the
  outcome is unknown.
- Calendar links send the session name, time and place to Google or
  Microsoft only when the member picks them; a line under the button says
  so. No intake notes, member identifiers or join grants go in them.
- Follow-ups (not shipped):
  - Confirmation email carries only the policy name; the dated
    cancellation deadlines belong there too (durable medium, DL 24/2014
    art. 6). Needs legal review.
  - Pending and failed thank-you states and request-to-book are not in the
    design capture (the funnel cannot reach them without mocking confirm).
  - Summary offer title as an `h2`; ES uses both "email" and "correo".
  - From D1.4: the sticky "Pick a time to continue" bar covers the last row
    of times on desktop and is narrower than the column on phones.
- Judges panel: round 1 UI 8.6, UX 7.8, trust 8.0; round 2 UI 8.8, UX 8.8,
  trust 8.8.
- Owner: engineering; legal review: counsel (email deadlines)
- Status: `active`

### 2026-11-14: Booking details ask for two ticks (needs legal review)

- Change (design slice D1.3): the details step asks only what the booking
  needs (phone only for phone sessions, the tax number behind a link on paid
  sessions) and replaces four ticks with two:
  1. **Health data**, on its own: "I explicitly agree that Eleva uses the
     health information in this booking to arrange my session and shares
     what I write with {name}", recorded as `health_data_processing`.
  2. **Terms with the age line**: "I'm 18 or older, I'm booking this session
     for myself, and I agree to the terms of use and booking terms",
     recorded as `terms` and `adult_confirmation`.
     The privacy notice is information, not consent: it is linked in a
     sentence and `privacy` is still recorded with the booking, with no tick
     of its own.
- Free sessions show a courtesy line instead of refund rules on the details
  step and the thank-you page; the confirmation email drops the
  cancellation-policy row.
- Needs legal review before launch, not shipped as signed off:
  - bundling the terms and age confirmation in one tick;
  - recording `privacy` without a tick;
  - health consent as a condition of booking (GDPR art. 7(4)), and whether
    "cancel any booked session first" fits withdrawal "as easy as giving"
    (art. 7(3)).
- Open founder decision before production: `CONSENT_DOCUMENT_VERSION`
  `2026-11-14` (#388) was first recorded against the old wording ("I consent
  to health data processing"). The same version now covers the new
  statement, which weakens proof of what each person saw (art. 7(1)). Either
  bump the version to the next published date, ship the statement-text hash
  below, or accept the gap here; check production `consents` rows on
  `2026-11-14` before launch.
- Follow-ups: a basis column and a statement-text hash on `consents`; a
  `#bookings` anchor on `/legal/terms` so "booking terms" lands on its
  section; a `#bookings` anchor on Privacy settings for withdrawal; a
  shorter spoken name for the terms tick (its two links each say "opens in a
  new tab"). A missing tick is now described by the error message
  (`aria-describedby`).
- Merging to `main` deploys, so production records the new health statement
  under `2026-11-14` from then on until the founder decides the above.
- Judges panel: round 1 UI 7.9, UX 8.0, trust 7.6; round 2 UI 8.6, UX 8.2,
  trust 8.2; round 3 UX 8.7, trust 8.6 (UI 8.6 from round 2).
- Owner: engineering; legal review: DPO and counsel
- Status: `needs-review`

### 2026-11-14: Onboarding no longer writes cookies while rendering (active)

- Fix (design slice D0.2): `/onboarding` set the last-active-org cookie
  during a Server Component render, which Next.js 16 forbids, so anyone who
  already had a membership got the error page. It now redirects to
  `/onboarding/continue`, a route handler that records the org (only a
  valid, unreserved slug) and sends the person to `/dashboard`, which checks
  it against their memberships. The academy layout had the same write and
  drops it.
- Known gap: visiting an academy no longer records it as the last org;
  only the member app's proxy (`trackLastActiveOrg`) does. Moving that
  helper into a shared package and calling it from the academy proxy is a
  follow-up.
- Judges panel: UX 8.7, trust and security 8.7 (no visual change, so no UI
  seat).
- Owner: engineering
- Status: `active`

### 2026-11-14: Demo experts for design work are fictional and dev-only (active)

- Decision: the demo seed (`pnpm db:seed:demo`) now has seven fictional
  experts with portraits, bios, fictional institutions and `DEMO-` register
  numbers, and a demo member (Leonor Almeida) with four free sessions, so
  design slices are judged on realistic content (slice D0.1 of
  [`design-audit/plan.json`](design-audit/plan.json)).
- Guard: the seed refuses a production deployment and the production Neon
  endpoint (`assertNotProductionDatabase` in `@eleva/config/env`), and
  `media:demo-portrait` writes only to a dev public bucket. Seeded sessions
  use free offers and write the same `free` payment row as the real free
  flow, so no payout, fee, refund or reconciliation job sees fake money.
- **Needs legal review:** the portraits are Pexels photos of real,
  identifiable people shown as named, licensed clinicians (one as "Dr.").
  They stay dev-only. Design captures that show them
  (`design-audit/captures/*`) must not be reused in marketing, sales or
  investor material until legal clears it or the portraits are replaced.
- Open: `demo.ts` keeps the real Patrícia Mota register entry for the
  empty-profile demo (`patimota`); confirm she agrees to appear in demo and
  design material.
- Judges panel (three rounds): UI 8.6, UX and writing 8.6, trust, legal and
  accessibility 8.7. The new seed makes three app defects visible, now
  queued for the member and profile slices: phone and in-person sessions
  show a video "Join session" button, a free session reads "€0.00 · Paid",
  and an empty profile says "See their work below" with nothing below.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: `packages/db/src/seed/offer-fixture-specs.ts`,
  `packages/db/src/seed/demo-member-sessions.ts`.

### 2026-11-14: Design work starts on Mobbin and is judged against it (active)

- Decision: every design challenge, UX problem or UI improvement follows one
  loop. Search Mobbin for how shipped products solve it, save the references
  in `_context/mobbin/library/{surface}/`, capture the screen before, build
  one slice, capture it after, and have the review panel score the result
  against that surface's judging criteria with the references open. Three
  judges score each slice out of 10: UI and visual design; UX and UX writing;
  trust, legal, compliance and accessibility. A slice ships only when every
  judge scores 8.5 or more (founder, 2026-11-14) and its P1 findings are
  closed; otherwise it is revised and judged again. Mobbin shows patterns, not
  templates: the logo, palette, type and voice stay.
- What exists (audit and plan only; no design change is built):
  - Baseline `2026-11-14-before`: 100 screenshots and 8 videos, desktop and
    phone, of ten surfaces, taken on loopback with
    `e2e/design-capture.spec.ts` (opt-in, `E2E_DESIGN_CAPTURE=1`).
  - A six-seat panel (marketing, marketplace and profile, booking and
    checkout, onboarding, dashboards, trust/legal/governance) filed 127
    findings (37 P1, 73 P2, 17 P3) and saved 119 Mobbin references.
  - The plan, with before captures, findings, references and a roadmap of
    small slices: [`design-audit/index.html`](design-audit/index.html),
    built by `design-audit/build.mjs` from `references.json` and
    `design-audit/plan.json`.
- Out of scope for this pass, not audited: video call and waiting room,
  emails, `apps/docs`, admin, team and academy; open mega menus, the cookie
  banner, the choose-how-to-meet step and error states; dark mode and PT/ES
  layouts; accessibility tooling. The demo data has no photos and the demo
  member has no bookings, so profile and member-home designs were judged on
  placeholders (slice D0.1 fixes that).
- Found while capturing, not fixed: `/onboarding` in `apps/account` sets a
  cookie during render and returns the error page for a signed-in person who
  already has a membership (slice D0.2).
- Slices marked "Legal review first" (consents at booking, privacy controls,
  report a concern, policy layout) are design proposals, not legal advice.
- Owner: founder (Rodrigo Barona)
- Status: `active` for the loop; every slice in the roadmap is `proposed`.
- Related: `design-audit/plan.json`, `_context/mobbin/readme.md`,
  `audits/2026-10-ux-inventory.md`, `expert-profile-booking-ux-spec.md`.

### 2026-11-14: Heidi review panel follow-ups: no AI training in the contract, extractive AI drafts, trust index (active)

- Decision: apply the five gaps named by the review panel
  ([`audits/2026-11-heidi-health-review-panel.md`](audits/2026-11-heidi-health-review-panel.md)).
  1. **No AI training is a contract term.** DPA §9, the AI notice and expert
     agreement §12 say session data is never used to train, fine-tune or
     improve an AI model, by Eleva or a provider, including after it is
     de-identified or aggregated. `CONSENT_DOCUMENT_VERSION` moves to
     `2026-11-14` because the AI notice changed.
  2. **AI report drafts are extractive.** Prompt contract
     `session-report.v2` restates the expert's notes and has no field for
     model-originated advice or risk flags; a test fails if one is added. The
     draft is written in the language the member booked in.
     `ai-reporting-spec.md` gains an intended-purpose table per AI feature,
     **proposed, pending device counsel**.
  3. **Trust documents have a front door.** `/trust` lists every legal and
     trust document with its last-updated date and replaces the footer's
     Security link. A vulnerability disclosure page and
     `/.well-known/security.txt` are published. Sub-processor changes are
     announced by email to account owners and in a change log on
     `/trust/sub-processors`.
  4. **DAC7 clause states what the law requires** (expert agreement §16,
     EN/PT/ES). Eleva collects every tax number a seller holds, checks the
     data, and keeps it for 10 years. When details are still missing after
     two reminders and 60 days, Eleva **holds transfers** (it used to say it
     "may" act) and may also close the account under §13. For bookings
     through a clinic, the clinic is the reported seller.
- Drafted, not adopted or reviewed:
  - [`legal/payment-services-position.md`](legal/payment-services-position.md):
    the payment-services (RJSPME / PSD2) question, for the lawyer.
  - [`operator-tasks/dac7-reporting.md`](operator-tasks/dac7-reporting.md):
    the DAC7 procedure, with questions for the accountant.
  - [`operator-tasks/sub-processor-change-notice.md`](operator-tasks/sub-processor-change-notice.md):
    the notice is an email sent by hand.
- Not built, not done:
  - **DAC7 remains unbuilt**: no seller tax profile, no reminders, no yearly
    export. The fields belong on the expert billing profile (PR 07.3).
  - The new clauses were written after the 2026-11-10 lawyer redlines and
    have **not** been read by the lawyer. The safe-harbour wording on the
    disclosure page needs the same review.
  - Transcription rests on Daily's default opt-out from Deepgram's model
    improvement programme, not on a contract term. Written confirmation from
    Daily is open (`legal/fact-sheet.md`).
  - AI Gateway routing for report drafts is constrained by zero retention
    and the EU zone, not by provider name. Pin the provider, or list every
    eligible one as a sub-processor, before `ff.ai_reports_beta` is switched
    on (`legal/fact-sheet.md`).
  - Contract precedence is unchanged: the expert agreement still prevails
    over the DPA. Recording each expert's acceptance, splitting the
    `ai_processing` consent, the AI event log, the evaluation set and the
    publish attestation are still open (panel report §4).
- Owner: founder (Rodrigo Barona)
- Status: `active` for items 1–4; the memo and both runbooks are drafts.
- Related: ADR-009, `ai-reporting-spec.md`, `legal/fact-sheet.md`,
  `packages/ai/src/prompts/session-report.v2.ts`,
  `packages/content/content/trust/*`.
- Next review: 2026-11-16, with the Daily recheck already on the fact
  sheet's calendar.

### 2026-11-11: A confirmed session that is over is shown as ended (active)

- Owner: engineering. Noticed by a judge on the attendance fix.
- Finding: no code marks a booking as over when its time has passed. A
  member's past session kept the label "Confirmed" for ever, as if it
  were still to come.
- Decision: the member app shows a `confirmed` or `rescheduled` booking
  that is over as "Ended", in a neutral colour, in the list and on the
  session's page. It is display only (`shownBookingStatus` in
  `@eleva/ui`); the stored status is not changed.
  - "Ended", not "Completed": it says the time has passed and nothing
    more. Nobody records whether the two met at a phone or in-person
    session, and an online session can have ended with one of them
    absent; the terms give a refund when the expert does not attend, so
    the label must not tell that member the service was delivered. (The
    first version of this change said "Completed"; the judge panel
    scored it 7.0 on this point and it was changed.)
  - An online session keeps "Confirmed" until joining closes, 30 minutes
    after its booked end, so "Ended" never sits beside a working Join
    button. Once ended, the page no longer shows the Join button or the
    line about joining 15 minutes before.
  - An ended session's page offers "Book again" (as the list does)
    instead of "Add to calendar", and the manage panel, which had only a
    disabled Reschedule and a red Cancel, becomes a short line: if
    something went wrong, for example the expert did not join, write to
    support@eleva.care.
- Not built: marking bookings as over in the database (it would touch
  payouts and the no-show policy, which is not decided: D-06); telling a
  member that a session was missed; the list of past sessions is split
  by start time, so a session in progress sits under "Past"; the API
  still returns `confirmed` for a past session (agents and other clients
  see the stored status, not "Ended"); the label is worked out when the
  page loads, so a page left open across the end keeps its old label
  until it is reloaded; a self-service "report a problem" form for an
  ended session (today it is the support address).

### 2026-11-11: Actions that refund need a session that can be revoked, and declining asks first (active)

- Owner: engineering. From the judge panel on the expert cancellation
  (security and GDPR lenses) and its follow-ups.
- Findings:
  - Two routes that start a refund still accepted a short-lived token
    that cannot be revoked: a member cancelling their booking, and an
    expert declining a request. The staff refund route and the expert
    cancellation already refused it.
  - Declining a request was one press, with no question, next to
    "Accept". It refunds the member in full and cannot be undone.
  - The note an expert could type when declining was free text in an
    unencrypted column, about a request in which the member describes a
    health need. Nothing read it, and retention and erasure did not
    cover it.
  - The code that records a refund as owed and frees the time existed
    three times (member cancel, request decline, expert cancel).
- Decisions:
  - `POST /me/bookings/{id}/cancel` and `POST
/expert/bookings/{id}/decline` need a session or an API key that can
    be revoked. The apps send the session, so nothing changes for people
    using them.
  - Declining asks first: who is told, that they are refunded in full,
    that it cannot be undone. The safe button has the focus.
  - The reason for declining is optional and one of a fixed list (I
    can't take that time, this isn't my area, another reason), kept as
    `expert_decline:<reason>`. The `note` field is gone from the API. No
    new free text is stored.
  - One helper records a refund as owed and one frees the time
    (`packages/scheduling/src/refund-due.ts`); the three flows use them.
  - The member's email about a declined or unanswered request is sent
    whatever their email preference, as for an expert's cancellation:
    the session they paid for will not happen, and it was not their
    choice.
  - A request answered elsewhere (accepted in another tab, expired)
    closes the question, says so and shows the page as it is now.
- Operator (founder, before the beta opens): notes typed before this
  change are still on their bookings as `expert_decline: <words>`. Count
  them on production, and if there are any, reduce each to the code. The
  notes were about requests in which members describe a health need, so
  they should not stay.

  ```sql
  select count(*) from bookings
  where cancellation_reason like 'expert_decline: %';

  update bookings
  set cancellation_reason = 'expert_decline'
  where cancellation_reason like 'expert_decline: %';
  ```

  Run on 2026-11-11 on production (after Neon restore branch
  `restore/pre-operator-fixes-2026-11-11`): the count was 0, so the
  update was not needed and nothing was changed.

- Not built: a limit on how many requests an expert may decline; the
  cancellation reason and time in the member's data export; one shared
  dialog for "decline" and "cancel session" (they are two copies of the
  same pattern); `accept` and `reschedule` still take a short-lived
  token (neither starts a refund).
- Proven on 2026-11-11, locally, against Stripe test mode:
  `pnpm e2e:request-smoke` (accept; decline with a reason from the list,
  stored as `expert_decline:unavailable`, refunded in full; expiry) and
  `pnpm e2e:cancellation-smoke` (a member's cancellation under the three
  policies, with a session, through the shared helper).
  A test request was also declined through the screen itself, on a
  phone (open the request, Decline, choose a reason, confirm): the
  booking was cancelled with `expert_decline:unavailable` and the whole
  price recorded as owed back.
- Not proven: the refusal of a short-lived token against the running
  API (it is covered by unit tests of the helper and of each route).

### 2026-11-11: A phone or in-person session is never recorded as a no-show (active)

- Owner: engineering. Noted while fixing early-closed sessions (entry "A
  session stays joinable; only a meeting that happened ends early") and
  fixed here.
- Finding: every booking has a session row, whatever its mode. The
  attendance sweep closes sessions 30 minutes after their booked end from
  who was in the video room. A phone or in-person session never has
  anyone in a room, so each one was recorded as `no_show` with attendance
  `nobody`, and an audit event said so. That is a false record against
  both people, for a session Eleva cannot see. Nothing reads it for money
  today (payouts and refunds do not use session attendance) and no screen
  shows it, which is why it went unseen.
- Found by the judge panel on this fix, same root, also fixed:
  - A session row kept its old times after a reschedule unless it was
    online (the times were brought up to date together with the room). The
    sweep read the session row's end, so a rescheduled phone or in-person
    session was closed at its old time, before it took place. The
    expert's calendar entry and the check that keeps a time from being
    booked twice read the same stale times.
  - A cancellation closes its session in every mode. The paths that do
    not go through a cancellation (a failed payment, a full refund, an
    account deletion) close it only when it is online, so a phone or
    in-person session could stay open until the sweep, which then closed
    it like any other.
- Decisions:
  - Attendance is recorded only for online sessions. The sweep closes a
    phone or in-person session as `ended` with no attendance (`null`),
    ended at its booked end. `ended` then means "its time has passed",
    not "the two met"; the audit event carries the mode so the two can be
    told apart.
  - A reschedule now moves the session row with the booking, in the same
    transaction, in every mode. The sweep also reads when a session is
    from its booking, the source of truth, so it does not depend on that.
  - The session of a cancelled booking is closed as `cancelled`, with the
    audit action every other cancellation of a session writes.
- Operator (founder, before the beta opens, after this change is live on
  production: until then the sweep keeps writing new false records).
  Past rows are repaired by a script, not by hand, so that each change is
  written to the audit log. The audit log is append-only: the earlier
  wrong events stay, and the correction beside them says they were wrong.
  The script does two things:
  - Sessions recorded as a false no-show become what their booking says:
    `cancelled` if the booking was cancelled; open again at the booking's
    time if the booking is still ahead (a session the member moved);
    otherwise `ended` with no attendance, at the booking's end. Audit
    event: `session attendance_corrected`.
  - Sessions still open that kept an old time after a reschedule take
    their booking's time. Audit event: `session updated`.

  With `DATABASE_URL` in `.env.local` pointing at the production main
  database (unpooled URL). The script prints the database host first and
  changes nothing unless that same host is given back to it:

  ```bash
  pnpm video:correct-nonvideo-attendance
  pnpm video:correct-nonvideo-attendance --apply --confirm-host=<host it printed>
  pnpm video:correct-nonvideo-attendance    # both counts must now be 0
  ```

  The first part touches only sessions that are not online, `no_show`
  and `nobody`. Only the sweep ever wrote `no_show`, and only online
  sessions have a room, so every such row is one of the false records.
  Put `.env.local` back straight afterwards. Record the date and the two
  counts here when it has been run.

  Run on 2026-11-11 on production, with this change live (deployment of
  `38f64b9e`): false no-shows 0, open sessions with an old time 0.
  `--apply` had nothing to change and was not run. (The database URL was
  given to the script through the environment, not by editing
  `.env.local`.)

- Not built: a way for the expert to mark that a phone or in-person
  session did not take place (a no-show flow for those modes); closing a
  phone or in-person session at once after a failed payment or a full
  refund (the sweep closes it later); an index for the sweep's query.
- Proven on 2026-11-11, locally: the sweep of this change ran on the
  local API against the development database and closed the 23 sessions
  that were due (all online test sessions with an empty room, closed as
  no-shows, which is right for them), so the query that joins the
  booking and locks the session row runs. The repair script counts 0
  and 0 there, and refuses `--apply` without the host.
- Not proven: closing a real phone or in-person session, and the repair
  changing a row (the development database has no such sessions). Those
  rules are unit tested; no test runs them against a database.

### 2026-11-11: An expert can cancel a confirmed session; the member is refunded in full (active)

- Owner: engineering. Found in the beta readiness survey: the terms
  (section 7) promise a full refund and a new booking "if the expert
  cancels", and there was no way for an expert to cancel. An expert who
  fell ill could only write to support while the member waited.
- Decisions:
  - `POST /expert/bookings/{id}/cancel` (session or API key, capability
    `events:manage`, rate limited, in the OpenAPI document). Because it
    moves money, short-lived tokens that cannot be revoked are refused.
    It cancels a `confirmed` or `rescheduled` booking of the caller's
    own expert profile that has not started. Another expert's booking
    answers 404.
  - The member is refunded everything they paid and not yet got back,
    whatever the service's cancellation policy: that policy binds the
    member, not the expert. The refund is made by the existing refund
    sweep. The time becomes bookable again.
  - It reuses the `booking.cancelled` event with `cancelledBy: "expert"`
    in its payload (no new notification kind, no migration), so the
    calendar entry is removed and the video room closed as for any
    cancellation.
  - Both people are told. The member's email says who cancelled in its
    subject, says sorry, states the refund and when it usually arrives
    (as the payments page does: the original payment method, usually 5
    to 10 business days), leaves the policy out and has a "Book a new
    time" button to the expert's public profile. The expert's email
    confirms what they did.
  - The member's email is sent even if they switched booking emails
    off: without it they may travel to, or wait for, a session that
    will not happen. It is the one booking email that ignores that
    preference, and only by email (text messages and quiet hours are not
    overridden). Founder may reverse this; it is one flag
    (`essential`) on the send.
  - In the expert calendar the session's sheet has "Cancel session". It
    asks first, names the session, says what happens (the member is
    told and refunded, it cannot be undone, the time can be booked
    again) and takes an optional reason.
  - The reason is optional and one of a fixed list (I can't make it, an
    emergency, a scheduling conflict, another reason), kept on the
    booking as `expert_cancel:<reason>` and not sent to the member.
    There is no free text, so no health detail about the expert or the
    member is written to the booking. "I can't make it" covers illness
    without saying so.
  - The cut-off (not started) is checked again by the database's clock
    in the write itself, so a session that starts while the request
    runs is not cancelled.
  - The calendar sends the start time the expert was looking at. If the
    member has moved the session since, nothing is cancelled (409
    `SESSION_CHANGED`) and the calendar loads the week again. A booking
    already cancelled (a second press, or the member cancelled first)
    answers 200 with `alreadyCancelled`, refunds nothing more, and the
    expert is told it was already cancelled.
  - Audit: `booking canceled` with reason `expert_cancel`, actor the
    expert, refund 100% (no percentage for a free session).
- Not built: cancelling after the start (that is a no-show, a separate
  flow); a confirmation step before declining a request; a count or
  limit of expert cancellations, and an alert on a burst of them (the
  general limit of 60 requests a minute applies); telling the member
  the reason; a text message at night for a cancellation at short
  notice (quiet hours apply as for any cancellation); the same action
  in the member list or the Today page; a help-center page.
- Follow-ups (engineering, by the Phase 13 hardening pass):
  - The note an expert can type when declining a request is still free
    text in the unencrypted `cancellation_reason` column, not covered by
    retention or erasure. Give it the same fixed list.
  - The refund-due and release-the-time block now exists three times
    (member cancel, request decline, expert cancel). Extract one helper
    the next time any of them changes.
  - The kit's destructive button is below 4.5:1 in dark mode (computed
    from tokens, not seen); it is shared, so it is a kit fix.
- Proven on 2026-11-11, locally, against Stripe test mode
  (`pnpm e2e:expert-cancel-smoke`, opt-in, loopback only): a guest pays
  for the seeded first visit and the session is confirmed; a caller who
  is not signed in gets 401; a stale start time gets 409 and cancels
  nothing; free text as a reason gets 400; the expert cancels and the
  answer says the whole price is refunded; the booking, the payment, the
  freed time, the event and the audit row are as described above; a
  second press says it was already cancelled; the refund sweep returns
  the whole price through Stripe and makes no transfer; both people's
  emails go through the notification pipeline with no error.
- Not proven: the same on staging with the deployed services (the mail
  provider is skipped for the test addresses used locally, so no real
  inbox has received the email), and the video room being closed (the
  test booking has no room yet).

### 2026-11-11: The expert calendar shows every session of the week (active)

- Owner: engineering. Found in the beta readiness survey of the expert app.
- Finding: the week grid drew sessions only between 07:00 and 21:00 and
  cut each block to the hour it started in. A session at 06:30 or 21:30
  was not on the calendar at all, and an expert whose device is in
  another time zone (the Azores, Brazil, a trip) could lose a whole day
  of sessions from view. A 90-minute session looked like 60 minutes. Two
  sessions in the same hour sat on top of each other. On a phone the
  grid was 720 px wide inside a 390 px screen. Details opened below the
  grid, off screen. With the server in UTC, an expert west of it opened
  the calendar on last week.
- Decisions:
  - The grid shows 07:00 to 21:00 and widens to hold every session of
    the week. Nothing booked is ever off the grid.
  - A block starts at the session's real start and is as tall as the
    session lasts (never shorter than 25 minutes, so its time can be
    read and it is easy to press). A session across midnight is drawn on both days. Sessions
    that overlap sit side by side.
  - Under 576 px of room the week is a list, day by day, with the same
    sessions. The choice follows the room the calendar has, not the
    screen, so the sidebar does not matter.
  - Times are in the device's time zone, 24-hour clock in every
    language, and the calendar names that zone. The week is loaded and
    drawn in the browser, where the zone is known; the server no longer
    loads a week it has to guess. A week still loading shows a
    placeholder, never an empty week.
  - Every block says who the session is with, and has an icon for its
    mode (video, phone, in person), so the mode is not told by colour
    alone. The browser receives only the fields the calendar shows.
  - A session's details open in a sheet (side on a wide screen, bottom
    on a phone) that takes focus and gives it back.
  - "You can join 15 minutes before the session starts" is shown only
    while that is true: not for a session that is over, cancelled or
    not confirmed. The component is shared with the member app, whose
    pages use its button form and are not changed by this.
  - After a request is accepted or declined the sheet closes; a
    declined request leaves the calendar and focus goes to the week
    heading. On a phone the list opens at the next day with sessions,
    and sessions already over are muted.
  - A week that fails to load says so and offers "Try again", instead
    of showing an empty week.
- Accepted: on the two nights a year the clocks change, a session
  inside the changed hour is drawn an hour longer or shorter than it
  lasts (its start and written times are right). Two short sessions
  back to back (under 25 minutes) sit side by side, because each is
  drawn tall enough to read.
- Found by the judge panel and fixed here: a member who booked signed
  in had no name on the calendar, the Today page or the calendar feed,
  because only the name typed by a guest was read. The account's first
  name is now used when no name was typed (first name only, as for
  guests). The private calendar feed is not changed: it leaves Eleva
  for the expert's own calendar app, so it still carries only a name
  typed at booking, until the privacy notice says more. Without any
  name the calendar says "Member".
- A booking request and a booking still being paid are outlined and
  say so ("Booking request", "Awaiting payment"); they no longer look
  like confirmed sessions. Sessions already over are muted.
- The open week loads again when the expert comes back to the page
  after a minute or more, and when they choose "This week". If that
  reload fails, the week already on screen stays, under a notice.
- Not built: day and month views; a switch between grid and list on a
  wide screen; showing the expert's schedule time zone when it differs
  from the device; busy times from connected calendars on the grid;
  live updates while the page stays in view; "nothing booked today" in
  the phone list; more than three sessions at the same time are bars
  without text (each still opens its session and names it on hover and
  to screen readers).
- Not proven: a booking request, an unpaid booking, a phone or
  in-person session, today's line and dark mode have no screenshot
  (the local data has none of them); they rest on reading the code.
  No test renders the component: the rules for what a week shows are
  tested as plain functions (`week-data.ts`, `calendar-layout.ts`).

### 2026-11-11: The join page waits for the session and opens it (active)

- Owner: engineering. Follows the founder rule that opening a join link
  before the 15-minute window shows a waiting room with when joining
  opens.
- Before: the join page answered an early visit with "Could not join" and
  a "Try again" button, and said the same, or "This join link is invalid",
  after the session was over.
- Now, for members, guests and experts (one `WaitingRoom` and one
  `SessionClosed` in `@eleva/video`):
  - before joining opens: "Your session starts at 10:00", "You can join
    15 minutes before: 09:45", a countdown in the last hour (also in the
    tab title), a line on getting ready and what is and is not recorded.
    More than an hour ahead it says to come back with the same link. The
    countdown follows the server's clock, so a wrong device clock cannot
    open it early or late;
  - as it opens: the camera check shows by itself, only while the page is
    in view (the camera preview never starts in a tab nobody is looking
    at), and the person still chooses "Join session". Up to five quiet
    tries over about 40 seconds, the first one staggered. A try is
    repeated only for what can clear by itself: a room still being made,
    a dropped connection, a busy server. A rate limit stops the tries at
    once. Then a "Try again" button that stays in place, with where to
    write;
  - once it is over: "This session has ended. Joining is closed for this
    session", with where to write (support@eleva.care) and no "Try
    again". A cancelled or otherwise inactive session says "This session
    is not active" the same way;
  - after leaving a call: a "Rejoin session" button until joining closes.
- API: `POST /sessions/{bookingId}/join` answers `SESSION_ENDED` (410)
  when joining has closed, when the session was completed, ended or
  marked no-show after its booked start, and for a join grant that Eleva
  signed for this booking but is past its end (the signature is checked
  first; a forged or older link still gets `INVALID_GRANT` with no
  detail, which is tested). `SESSION_NOT_OPEN` now means only "not yet"
  and also carries `closesAt` and `now` (server time). Both are answered
  only to a participant or the holder of a genuine grant.
- Members and guests see the urgent-help note under the waiting room,
  the ended and not-active screens and "Could not join" (PRIV2-03: the
  join page was the missing surface). Experts do not. It is not shown
  during the call or on the camera check.
- Guest join page: it carries the Eleva logo, linked to the public home
  page with no referrer (the address holds the join grant), and has no
  back button while waiting. Elsewhere its back button says "Go to
  Eleva"; it used to say "Back to session" and point at a Space named
  "home".
- Depends on "A session stays joinable; only a meeting that happened
  ends early" (same day): without it, a room that emptied early closed
  the session and these screens would have said "ended" during the
  booked time.
- Not built: a camera and microphone check inside the waiting room;
  showing the expert's name or service while waiting (the join answer
  carries no names before the window opens, on purpose; revisit with
  the DPO); a browser notification when the session opens; a way to
  tell support from the call screen that the other person never arrived
  (today: the email address on the ended screen, and terms section 7);
  keying the join rate limit on the booking instead of the visitor's
  network, so many people behind one network do not share ten requests
  a minute; shared call copy for the member and expert apps (the same
  strings are kept in both).
- Not proven: two real browsers waiting and entering on staging, and a
  real expired link. `pnpm e2e:waiting-room` proves the page against a
  mocked API answer (early, opening, failed tries, ended); it is not in
  CI because CI does not run the member app. The timing rules and the
  retry rules are unit-tested in CI.

### 2026-11-11: Every read of a session record is logged, and the log ships every hour (active)

- Owner: engineering; closes the engineering part of council findings
  PRIV2-04 and PRIV2-05 once deployed.
- Before: reads of session records were audited at 100% for members and
  as a 1% sample for the expert who wrote them. Lei 58/2019 art. 29
  expects a log of who accessed health data and what they accessed,
  which a sample is not. Separately, the job that ships audit rows to the
  append-only audit database moved at most 100 rows per run, twice a
  day, in no order, so the durable log could fall behind without limit,
  and it kept only the time a row was shipped, not when the event
  happened.
- Now:
  - `auditRecordRead` writes one `record.decrypted` audit row for every
    read, whoever reads: ids, viewer and purpose, never content. The
    sampling code and its `sampleRate` field are gone. A read that
    returns no records writes nothing. A read that cannot be logged
    fails: the records are not returned.
  - The drainer runs every hour inside the hourly tick (Vercel Cron,
    not QStash), oldest row first, batch after batch until nothing is
    pending (up to 2,000 rows a run; the result says when it stopped at
    that cap). A row that fails is not retried within the same run.
    Ten failures in a row mean the audit database is down: the run stops
    without counting an attempt against those rows, sends no heartbeat
    and reports once. A run that ends with rows marked failed, or with
    more waiting at the cap, is reported too.
  - Every shipped event carries `occurredAt`, the time it was written,
    so the durable log keeps the date and time of each read and of
    every other audited action.
- Cost: one audit row per read of a session's records. A read lists all
  the records of one booking, so an expert opening a session writes one
  row, not one per record.
- CI: the clinic-records and CRM row-level-security suites now run with
  the other isolation suites on every pull request's database branch.
- Operator task (founder): run `pnpm qstash:setup` once after this
  deploy; it removes the twice-daily QStash schedule for the drainer.
  Until then the job simply also runs twice a day. Add
  `neon-branch-migrate-and-rls` to the required checks on `main`.
  Done on 2026-11-11: production logs showed the hourly tick answering
  2xx six hours out of six, the outbox had nothing pending, and only the
  drainer's QStash schedule was deleted (the four payout and
  reconciliation schedules were left as they were, so their bearer
  secret did not change). `neon-branch-migrate-and-rls`, `i18n-parity`
  and `CodeRabbit` (the CodeRabbit app's check) are now required on
  `main`; a neutral CodeRabbit result (a skipped review) passes, a
  cancelled one has to be re-run.
- Not built: the member's own view of who read their records; an access
  view for experts; per-day grouping of an expert's own reads; reads of
  session files and of the CRM (they have their own paths and are not
  covered by this log); a distinct purpose for the read an AI draft or a
  template check makes (logged as `session_view`); a test that the read
  functions call the log (the log function itself is tested); rows
  already shipped before this change have no `occurredAt`.
- Not decided: who tells the member about an access (DPIA R12 keeps the
  position that the expert, as controller, does).

### 2026-11-11: A session stays joinable; only a meeting that happened ends early (active)

- Owner: engineering. Found by the judge panel on the waiting-room slice;
  the fault predates it.
- Finding: Daily sends `meeting.ended` shortly after the last person
  leaves a room. The webhook treated that as the end of the session at
  any time. An expert who opened the room ten minutes early to check it
  and left turned the session into `no_show` before it started, and
  nobody could join any more. Two people who both dropped on a bad
  connection mid-session were locked out the same way, although the help
  center tells members to refresh the page and join again. Attendance
  also counted anyone who ever joined, so two people who each came alone
  would have been recorded as having met.
- Decisions:
  - `meeting.ended` closes a session only when it happened: the booked
    end has passed and expert and member were in the room at the same
    time. Otherwise the room has only emptied: the session goes back to
    `scheduled`, keeps its first start time and stays joinable.
  - A no-show is never declared by a webhook. The attendance sweep
    declares it when the join window closes, 30 minutes after the booked
    end, and it also closes any session still open then.
  - `both` means the two were in the room together for at least two
    minutes in total: a look into the room is not a session. When they
    did not meet, one side is named only if the other spent no time in
    the room during the booked time; if both were there in the booked
    time and still missed each other, the record blames no one
    (`nobody`) and support reads the history.
  - When Daily says the room is empty, every visit still open is given
    that end, so a lost "left" event cannot make someone "meet" whoever
    comes next. A member who booked without an account (`guest:` id) is
    counted as the member.
  - History that arrives late no longer rewrites the attendance of a
    session that is already closed, except to correct a no-show when the
    two were in the room together.
  - The end time of a session closed by the sweep is when the room last
    emptied; if someone is still recorded inside, or nobody came, it is
    when the sweep ran.
  - The audit events for `meeting.ended` and for the sweep carry `final`,
    the resulting `status` and, when closed, the attendance, so an
    emptied room and a closed session can be told apart.
  - An event time further than five minutes ahead of our clock is
    replaced by the time we received it.
- Rules in one place: `packages/workflows/src/video/attendance.ts`
  (`deriveAttendance`, `afterMeetingEnded`, `nextLifecycleState`).
- Effect to know: a session where one person waited alone, or where the
  room emptied before the booked end, is stored as `scheduled` until the
  sweep closes it, up to about 40 minutes after the booked end (window
  plus one 10-minute tick). No screen and no payout reads this status
  today: lists and buttons use the booking and the time, payouts use the
  booked end, and a no-show refund is still handled by support.
- Known limits, not changed here: the sweep closes a call still running
  30 minutes past its booked end; the recorded start can be an early room
  check, before the booked start; a failed payment or a full refund
  before the start does not cancel a session while someone has the room
  open (existing rule, tested as such), and that session is now joinable
  again once the room empties; the sweep has no heartbeat alert and no
  index on status and end time; the sweep also closes phone and in-person
  sessions, which have no room, as `no_show` with attendance `nobody`
  (follow-up: skip them); the member help page says a call can be
  rejoined after a refresh, which is true until the two have met and the
  room empties after the booked end.
- Existing rows: sessions already closed before their booked end are not
  repaired by this change, and a future session in that state stays
  unjoinable. Until 2026-11-07 every booking on the production database
  was one of the team's own tests (see "Public listing needs a verified
  licence"). Operator task (founder, at this deploy and before the first
  member outside the team books): reopen future sessions closed early
  with
  `update sessions set status = 'scheduled', attendance = null, ended_at = null where ends_at > now() and status in ('ended', 'no_show') and ended_at < ends_at`
  and record the number of rows changed here. Past sessions keep the
  record they were given. Run on 2026-11-11 on production: 0 future
  sessions matched, so the update was not needed and nothing was changed.
- Not proven: Daily's real timing and ordering of `meeting.ended` and
  `meeting.started` on staging with two browsers (leave early, rejoin,
  finish).
- Related: 2026-10-07 "Session attendance finalizes on meeting.ended,
  then corrects" and 2026-10-08 "Attendance fallback after the join
  window closes when Daily is silent", both superseded in part.

### 2026-11-11: Urgent help is signposted where members book and wait (active)

- Owner: engineering; addresses council finding PRIV2-03 (no crisis or
  emergency signposting where members are). The finding stays open until
  this is deployed and the join page carries the note.
- Sessions on Eleva are booked ahead, so anything urgent is sent to 112,
  free in every EU country. National lines are always named with their
  country, in every language: for Portugal, SNS 24 (808 24 24 24, health
  advice by phone) and 1411 (suicide prevention, free, 24 hours); for
  Spain, 024 (suicidal thoughts and those close by, free, 24 hours).
  Checked on 2026-11-11 against sns24.gov.pt, portugal.gov.pt and
  sanidad.gob.es.
- One source each: numbers and `tel:` links in
  `@eleva/config/urgent-help`, web copy in the shared `urgentHelp`
  messages (`packages/dashboard/messages`), one `UrgentHelp` component in
  `@eleva/dashboard`, one `UrgentHelpNote` for emails. Copy names a line
  by key and never types a number.
- Shown on:
  - the booking details step, under the note to the expert, saying the
    expert reads the note when preparing, not right away, and to call
    112 for anything that cannot wait;
  - the booking thank-you page and the member's page for an upcoming
    session (112 and the national lines);
  - member emails: confirmation and cancellation (112 and the national
    lines), reminders and reschedule (112 only). Expert emails never
    carry it.
- Same change: the "Create your Eleva account" link on the thank-you page
  and in the confirmation email is built by one helper
  (`@eleva/config/guest-signup`). It carries `claim=1`, the email and the
  name, so sign-up finishes with a sign-in link sent to that inbox: it
  completes the account a confirmed booking started, or creates one (with
  the name) when the booking is still a request. The phone number is no
  longer put in that link; the sign-up page never read it. Email and name
  stay in the query string, so they remain in the browser history and in
  request logs of the web and account apps (`Referrer-Policy` keeps them
  from other sites). Accepted for the beta. Follow-up (engineering, by
  the Phase 13 hardening pass): carry the email only, or a short-lived
  opaque token.
- Built since (2026-11-11, "The join page waits for the session and opens
  it"): the note on the join and waiting page.
- Not built: a line in the help center; choosing lines from the
  reader's country instead of their language; national lines for other
  EU countries.
- Not signed off: a clinical read of which lines to name and how is
  still needed before launch. Owner: founder (Rodrigo Barona) with
  Patricia Mota. Next review: before the first member outside the team
  books, and no later than 2026-12-01. The copy gives no medical advice.

### 2026-11-10: Live transcript on Deepgram's medical model (active)

- Owner: founder (Rodrigo Barona); engineering.
- Stay on Daily's built-in transcription (Deepgram, EU) rather than adding
  Speechmatics or a Pipecat bot. Deepgram announced on 2026-10-29 that it
  is acquiring Daily (Pipecat stays open source), so video and
  speech-to-text now come from one company; Deepgram (through Daily)
  remains the sub-processor already listed.
- Until now the call started transcription with no model or language, so
  Daily used English and an unnamed default model. Live transcripts now
  use `nova-3-medical` with `language=multi` (detects and follows en, pt,
  es and 7 more languages). The booked language seeds the setting; other
  languages use `nova-3` with `language_hint`; Daily errors step down to
  `nova-3`, then `nova-2`. The expert can switch to English only in the
  call. SSOT: `packages/video/src/client/transcription-settings.ts`.
- Fixed in the same change: Daily 0.93 `startTranscription` and
  `stopTranscription` return `undefined`, and the call chained `.catch()`
  on them, so **Leave** threw before saving notes or leaving the room
  (since 2026-10-13), and the expert's call errored right after joining
  when transcription was allowed. Neither e2e test pressed Leave or turned
  transcription on.
- Not verified yet: that Daily accepts `nova-3-medical` and `multi` and
  forwards `languages` in `rawResponse` (check on staging with a consented
  booking; the fallback chain keeps a transcript if it does not).
- Founder 2026-11-10: the transcript stays **real time** (streamed during
  the call, no audio stored). Whether to add an after-call review from a
  recorded session is a later decision: it means recording health
  consultations (Phase 16.8 / D-08) and needs DPO sign-off and new legal
  copy.
- Still open: per-language and per-specialty `keyterm` lists; a
  role-played accuracy test in European Portuguese, Spanish and English
  (medical-term recall) before any vendor change or after-call review;
  transcripts store the setting as a marker line, not per-line language.

### 2026-11-10: Third judge round, legal wording (active)

- Owner: engineering; lawyer judge 8.2, EU compliance 8.0, security 8.2,
  design/UX 7.3 (2026-11-10).
- Terms, payments and the expert agreement now describe request to book
  (pay on request; 24 hours or before the session; decline or timeout
  refunds 100%), the 8% Top Expert fee and which document prevails, the
  clinic as invoicer, and the sort control only when the directory is
  large enough. DPA summary limited to what Eleva can show (TLS 1.2+).
- Still open: session files are deleted 7 years after upload
  (`sweepExpiredSessionDocuments`) while Privacy and the DPA say 7 years
  after the last session, so the sweep must count from the last session
  before any file is 7 years old; live transcription and AI drafts share
  one consent in the product (split needs the `consent_kind` migration);
  Beehiiv needs SCCs and a transfer assessment before the newsletter embed
  goes live; the health-data legal basis at booking (art. 9(2)(h) vs
  consent) is a founder/DPO decision.

### 2026-11-10: Help center describes only what v3 does (active)

- Owner: engineering; written for the internal-expert preview.
- Members, experts and clinics help is rewritten against the v3 screens
  and the legal pages, in native EN, PT (Portugal) and ES (Spain). Pages
  for features v3 does not have were deleted, not marked "coming soon":
  member reviews; clinic analytics, branding, plans and expert invites.
- Help links keep the reader's language, and `https://eleva.care/…` links
  go to the site the deployment serves (`@eleva/content/help-links`), so
  they reach v3 before the apex cutover.
- Still open: a native PT/ES read of the help text; clinic expert
  invitations (the invite email links to `/accept-invitation`, which
  `apps/account` does not have); the For clinics page still describes
  planned clinic features (founder decision); docs `<html lang>` is
  always `en`.

### 2026-11-10: Apex is not trusted until it serves v3 (active)

- Owner: engineering; security-judge re-review 2026-11-10 (8.0/10, High).
- `eleva.care` still serves the previous app. v3 no longer trusts it for
  credentialed CORS, the CSRF origin check or Server Actions;
  `ELEVA_APEX_IS_V3=true` turns that trust on at the cutover (set it in
  every v3 project). `@eleva/config/apex` is the single helper;
  `next-dev.mjs` mirrors it for Server Actions.
- Stripe webhook failures log and return only the error name and code;
  the full message stays in the internal events row and Sentry.
- Sanitized links always carry `rel="noopener noreferrer nofollow ugc"`.
- Server code forwards session cookies only to an HTTPS API
  (`@eleva/config/api-url`), loopback excepted in development.
- Payments, booking confirmation and workflow subscribers log errors with
  `logError` (names and codes only).
- Still open: the production cookie domain (`.eleva.care` also reaches the
  previous app and staging), staff two-factor sign-in, breached-password
  check, Better Auth organization endpoints, nonce CSP.

### 2026-11-10: Night UX pass after the judge panel (active)

- Owner: engineering; design/UX judge review 2026-11-09 (6.8 and 6.9/10).
- Public header leads with "Find an expert" (a search icon on phones);
  sign-up stays one click from Log in and Become an expert. The hero's
  second button says "Become an expert" like the menu.
- Become an expert: signed-in visitors see "Set up your practice", not
  "Create your account".
- Expert sidebar: Today, Calendar, Services, Members; then "Practice"
  (public profile, schedule, relationships, templates) and "Settings"
  (finance, connected calendars, integrations). "Dashboard" is "Today".
- Practice setup step 2: countries and languages are chosen by name
  (Intl.DisplayNames), never typed as ISO or BCP-47 codes.
- Profiles without a photo show a 112 px monogram beside the name instead
  of a 380×470 empty frame, so the booking card starts above the fold.
- Cookie banner: Eleva tokens, pill buttons, equal weight for "Reject
  optional" and "Accept all", floating bottom-right so it never covers
  the hero action. The "Secured by Inth" tag stays until the founder
  confirms the Inth plan allows hiding it.
- Booking time step: placeholders while times load (never the previous
  window's times); the subtitle that repeated the heading is gone.
- "For experts" imagery uses the physiotherapy session photo; white coats,
  stethoscopes and pill blisters stay out (art direction).
- Production incident the same night: public profiles and `PATCH
/expert/profile` returned 500 because jsdom (via isomorphic-dompurify)
  failed to load in Vercel functions. Rich text is now sanitized with
  sanitize-html; never add a DOM library to server bundles.

### 2026-11-09: Security quick wins before internal experts (active)

- Owner: engineering; security-judge review 2026-11-09 (7.6/10).
- The API reads sessions with `disableCookieCache`, so sign-out,
  revocation and bans apply at once instead of after up to 5 minutes.
  Frontends keep the cookie cache for page renders.
- Password reset signs out every other session
  (`revokeSessionsOnPasswordReset`).
- API CORS: HTTPS only (localhost in development), an explicit
  first-party host list, and `*.preview.eleva.care` never trusted by the
  production deployment. `dev.eleva.care` and `admin.dev.eleva.care` stay
  trusted because they serve the production deployment today.
- Caught errors in API routes are logged with `logError()` (names and codes
  only) and sent to Sentry through its redaction hook.
- Still open: per-environment cookie scope (H1 second step: host-only
  production cookie or a separate staging domain), two-factor for staff
  roles, a breached-password check, `disabledPaths` for Better Auth's
  organization endpoints (audit), a nonce-based CSP, and onboarding Space
  limits.

### 2026-11-09: Legal redlines before experts sign (active)

- Owner: founder + engineering; lawyer-judge review 2026-11-09 (7.5/10).
  Working pre-launch copy, not DPO or external legal sign-off.
- Expert agreement: §1 clinic clause (the clinic provides the care,
  invoices, is paid and is controller; it answers for the expert); §5 free
  non-exclusive licence to host, display, translate and format profile
  content while live; §6 Top Expert €29/month at 8% instead of 15%
  (matches `TOP_EXPERT_COMMISSION_BPS`), 15% again from the end of the
  paid month; §11 label "Top Expert first" (same as the directory sort);
  §13 session records kept 7 years after the last session on the expert's
  documented instruction, export at any time; §14 second P2B mediator
  (Centro de Arbitragem Comercial, Lisbon) next to CEDR.
- Terms §6: paying Eleva discharges the member's debt to the expert.
  Terms §12: the same profile licence.
- Payments: expert cancellation or no-show refunds "everything you paid"
  (members pay no Eleva fee); illness or another serious reason the
  member can show earns one free move when the expert has another time
  (handled by support, not self-service yet).
- Health data notice rewritten in plain words in EN/PT/ES, dated the
  same, retention aligned with the Privacy notice (session records 7
  years, bookings and payments 10 years, security logs up to 1 year).
- DPA: Article 28(3) particulars added (subject matter, duration, nature
  and purpose, data types, data subjects); retention after termination
  stated; the stale "Effective Date" line removed.
- Become an expert: registration in the Ordem checked before going live,
  the payout timing from the agreement, no internal jargon, and the
  15-day change notice.
- Out of scope, still open before members book publicly (lawyer issues 1,
  11, 12, 13): booking health-data consent no longer tied to the booking
  (needs the booking checkbox and Privacy §4 changed together), per-feature
  AI retention wording, the "Eleva team cannot read it" claim checked
  against key management, and the DPO appointment. Commission invoices
  still wait for `issueInvoice()` (AUD-007 waiver).

### 2026-11-09: One fixed address per mode; one Eleva Academy (active)

- Owner: founder (product) + engineering
- Founder review of Airbnb's guest/host model (fixed `/hosting` address,
  "Switch to hosting" in the top bar, a type picker for new listings, an
  invitation card instead of a header button for guests). Refines the
  shell entry below; the sidebar workspace switcher stays only for people
  with several work workspaces.
- Addresses, each found from who is signed in, not from a name:
  - `eleva.care/space` – your own care: sessions, payments, reports,
    privacy, and the courses you are enrolled in. Replaces `/space-…`
    addresses, which stay as redirects.
  - `eleva.care/practice` – your own practice (was `/{name}/team`).
  - `eleva.care/lecture` – your teaching: courses, learning paths,
    learners, earnings.
  - `eleva.care/clinic/{name}` – the only named workspace, because a
    clinic is shared with other people (was `/{name}/admin`).
  - `eleva.care/academy` – the one public Eleva Academy catalog, like the
    expert directory. There are no per-organization academies.
  - `eleva.care/{name}` – public expert profiles only.
- Top bar: once someone has more than their Space, a text switch between
  modes ("Switch to your practice", "Switch to your care"; a short list
  when there are three or more). Members see "Offer sessions on Eleva" as
  an invitation card in the avatar menu only, never in the top bar, since
  most members are not clinicians.
- Practice: four main destinations (Today, Calendar, Services, Members),
  "Today" as home with setup steps when empty; the practice menu opens with
  this month's earnings, the next session and one notice. "Add a
  workspace" is a type picker: Practice, Clinic, Lecture.
- App hosts are internal. A browser that visits `app.`, `account.`,
  `expert.`, `team.` or `academy.eleva.care` directly is redirected to the
  same path on `eleva.care`; requests the gateway forwards keep working.
  The "Select a workspace" pickers at those hosts' roots go away (founder
  found `expert.eleva.care/` showing one, 2026-11-09).
- Not built yet. Today's code still has an `academy` organization type with
  per-organization academies at `/{name}/academy`; that changes when the
  lecture slice is built.

### 2026-11-09: One app shell for every signed-in app; workspace switcher model (active)

- Owner: founder (product) + engineering
- Founder review after Patrícia's first sign-in on dev.eleva.care: the avatar
  menu looked broken, the sidebar "Back" in a Space went nowhere, and nothing
  led from a member's Space to the expert app. Industry comparison (Airbnb,
  Doctolib, Vercel, Linear, Slack, Stripe, Upwork, Calendly) and five
  wireframed approaches; founder chose **B: one workspace switcher at the
  top of the sidebar**, plus an avatar-menu shortcut, for every app.
- Rules: the switcher shows a menu only with two or more workspaces, one row
  per workspace (role tags, not one row per role), grouped by what you do
  there. Eleva staff is never in the switcher: a staff-only avatar-menu line
  opens admin.eleva.care, which asks you to confirm before switching into the
  staff workspace. Members see "Offer sessions on Eleva" until they have a
  work workspace. A bottom-of-sidebar card (setup, status, what's new, tips;
  one at a time, dismissed per account; care help only for members) and
  "Home" everywhere are part of the same plan.
- Founder also rejects the `/{slug}/team` (expert) and `/{slug}/admin`
  (clinic) path names; they get renamed with redirects in a later slice.
- Built in slice 1: one `AccountMenu` in `@eleva/dashboard` for every
  signed-in app and the public site (rows from the person's memberships,
  44px touch rows, cookie preferences as a real menu item, no duplicate
  Profile/Settings), solid menus and select lists in `@eleva/ui`, and the
  staff entry page.
- Not built yet: the switcher changes, Back naming, menu groups and
  "Home" naming, page name in the header, the sidebar card, the staff look,
  waiting dots, the path renames, and a Language row in the avatar menu.
- Phase 12: once admin.eleva.care uses its host-only cookie (ADR-017), the
  staff row still links there, but the person signs in on that host; the
  confirm-and-switch step then runs on the staff session.
- Reference: ADR-017, [`identity-rbac-spec.md`](./identity-rbac-spec.md),
  [`organization-and-clinic-model.md`](./organization-and-clinic-model.md)

### 2026-11-09: Booking slice 2 "Pick a time" built as a days strip (active)

- Founder review of the first build (React Aria month calendar above a
  times list): the expert dropped out of view and picking took two steps.
  Hands-on comparison of intro.co, Cal.com and Doctolib (screenshots in the
  session); founder chose "expert + days strip".
- Built: the expert panel on every step (left on desktop, compact card on
  phones) with "About {name}" back to the profile; a strip of open days with
  their times (one tap), "+N more", four weeks per load and "Later dates";
  "Choose a date" calendar popover; "Next available" only after jumping
  past it; "Times in {city} time · Change time zone" with a searchable list
  that keeps the chosen time; "Continue with {day, time}" under the strip
  and sticky on phones (WCAG 2.4.11 scroll padding); 24-hour clock and EU
  date formats everywhere (`intlLocales` in `@eleva/config/i18n`).
- Removed from the earlier spec: the month calendar as the main picker,
  Morning / Afternoon / Evening groups, and the browser hour cycle.
- Evidence: local recordings (desktop and phone) on the seeded `fisiomota`
  offer, 2026-11-09. Not proven: a screen-reader pass and the e2e booking
  suite against the strip (selectors kept: `booking-slot-day`,
  `booking-slot-time` + `data-start`, `booking-slot-next` = Later dates,
  `booking-continue-when`).
- Not built: slice 3 (Confirm page, merged consent row).

### 2026-11-07: Expert profile, directory and booking UX revision 2.2 (active; two items needs-review)

- Owner: founder. Spec: `expert-profile-booking-ux-spec.md` revision 2.2,
  researched (intro.co, old production profile, Cal.com, Calendly, HubSpot
  Meetings, Doctolib, Zocdoc, Airbnb) and scored by a five-judge design
  council (product design, conversion, EU trust and privacy, accessibility,
  UX writing) until every surface scored ≥ 8.0 for every judge.
- Decided and shipping in slices:
  - Directory: no language or sort controls below 12 listed experts; area
    chips only for areas with experts; calm cards; "Top Expert · paid plan"
    stays as the paid-ranking label.
  - Profile: the expert's home (portrait hero, one share action, services
    with details, credentials, "Booking with Eleva" answers, one booking
    card).
  - Booking (slices 2–3, not built yet): the Month/Week toggle goes; time
    picking moves to a React Aria calendar; details and payment become one
    "Confirm" page; terms, privacy notice and the adults-only declaration
    become one checkbox that still records the three grants; health-data
    consent and the AI notes opt-in stay separate.
- needs-review (legal/DPO, before production): the merged terms, privacy and
  adults-only checkbox (slice 3). Not reviewed; do not mark as approved.
- needs-review (legal): terms §8 says members "can also sort" the directory;
  while fewer than 12 experts are listed the sort control is hidden (deep
  links still sort, default order is alphabetical and unpaid). Either
  reword §8 at the next legal revision or show the sort again.
- Next review: when slice 3 is ready, or at 12 listed experts.

### 2026-11-07: Minute, 10-minute and hourly jobs run on Vercel Cron (active)

- Finding: every QStash schedule stopped at about 09:13 UTC on 2026-11-07
  and stayed silent for the rest of the UTC day. Two per-minute schedules
  (`slot-reservation-expiry`, `domain-events-publisher`) used up the free
  QStash daily message allowance by mid-morning. After that, hold expiry,
  domain events (session cancels, rooms, notifications that go through the
  outbox), stuck Stripe events and expert transfers did not run. The tick
  schedules from `pnpm qstash:setup` had never been registered, so
  request-to-book expiry, video sweeps and CRM follow-ups did not run at
  all.
- Decision: the three ticks (`/workflows/tick/{minutely,10min,hourly}`)
  run on Vercel Cron, which the Enterprise team runs every minute without
  a daily cap. The tick route answers GET with `CRON_SECRET` for Vercel
  Cron; POST stays for manual runs. QStash keeps only the daily, monthly
  and payout schedules, about 16 messages a day, and `pnpm qstash:setup`
  removes QStash schedules for the ticks and the jobs inside them.
- Reference: `apps/api/vercel.json`, `apps/api/src/lib/workflow-ticks.ts`,
  `infra/qstash/setup-all.ts`

### 2026-11-07: Eleva v3 hosting moves to the wppes-pt Enterprise team (active)

- Owner: founder (authorized), engineering (executed)
- Status: active
- Summary: The nine v3 Vercel projects (`elevacare-web`, `-api`, `-app`,
  `-expert`, `-team`, `-academy`, `-account`, `-admin`, `-docs`) moved from
  the personal Hobby team to the `wppes-pt` Enterprise team. That team is
  billed to Búzios e Tartarugas, Lda, the Eleva controller. Project ids,
  domains, env vars and Git links are unchanged, and every project was
  redeployed to production from `main` after the move. The Hobby limit of
  100 deployments a day no longer gates releases.
- Moved with the projects: the Neon store `elevacare` (project
  `raspy-mouse-18304810`). It now belongs to the Neon org linked to
  `wppes-pt`. Connection strings did not change. This transfer cannot be
  reversed.
- Still on the Hobby team, on purpose:
  - The Upstash Redis and QStash stores named `elevacare-monorepo`. The v3
    projects keep their `KV_*`, `REDIS_URL` and `QSTASH_*` values as plain
    env vars. Do not delete these stores: rate limits, slot locks and
    scheduled jobs depend on them.
  - The `eleva.care` DNS zone, plus the MVP projects `eleva-care-app` and
    `eleva-care`.
- Object storage stays on Cloudflare R2 (ADR-025). The Enterprise team does
  not use Vercel Blob.
- Follow-ups:
  - Move Upstash Redis and QStash to Eleva-owned paid plans before the
    public beta opens. Free QStash allows 500 messages a day.
  - Raise the Neon plan for longer point-in-time restore than 6 hours. This
    overlaps the restore-drill follow-up in the legal pack entry.
  - Move the `eleva.care` DNS zone once the MVP is retired.
- Reference: [`environment-matrix.md`](./environment-matrix.md)

### 2026-11-07: Public beta legal pack adopted (active)

- Decision (founder): the documents below are adopted for the public beta
  and published as production copy. A DPO and counsel review them later;
  this is the founder's adoption, not their sign-off.
  - Adults only: members are 18 or older and book for themselves, recorded
    per booking as the `adult_confirmation` consent. A booking found to be
    for someone under 18 is cancelled and refunded in full (terms §4/§5,
    privacy §11, DPIA R13 closed).
  - Privacy (en/pt/es): Eleva's own art. 9 conditions (9(2)(h)+(3) and
    explicit consent), the guest account and Space created after a booking
    without an account, full retention table, cookies listed by name.
  - Cookie policy (en/pt/es) rewritten from the cookies the code sets.
  - Complaints page: consumer arbitration and the DSA point of contact.
  - DPIA completed with residual risks accepted; RoPA completed; breach
    response adopted with the founder as incident lead and privacy
    contact; backup, restore and KEK escrow runbook.
- `CONSENT_DOCUMENT_VERSION` moves to `2026-11-07`.
- Follow-ups with dates: (1) the never-used guest account deletion the
  privacy notice promises ("12 months after your last booking ends") must
  run as a sweep before 2027-09-01, the earliest date an account
  qualifies; (2) align `legal/retention-schedule.md` (24 months, draft
  banner) and the fact sheet c15t row with this pack; (3) name a deputy
  incident lead and a second KEK holder; (4) raise Neon point-in-time
  history from 6 hours before launch.
- Owner: founder (Rodrigo Barona).

### 2026-11-07: Public listing needs a verified licence; paid ranking is labelled (active)

- Findings: beta council LEGAL-EU-01/04, UX-4-07. Profiles that were
  `active` before the licence gate stayed listed and bookable although the
  published terms say only verified experts appear, and the "Rating" sort
  was paid placement shown as merit.
- Decision: every public query (directory, profile, service page, slots,
  reserve) requires an approved `become_partner_applications` row for the
  profile (`licenceVerified()` in `@eleva/db`). This amends the 2026-10-30
  "No migration suspends or downgrades anyone" line: nothing is
  downgraded, but unverified profiles are hidden until staff approve them.
  On 2026-11-07 that hides every active production profile (`anaquick`,
  `fisiomota`, `patimota`, `rbarona`, all fixtures or team accounts);
  Patricia Mota's profile lists once staff approve her licence in the
  admin queue. Seeds record an approved fixture application.
- Sort labels are "Name (A–Z)", "Lowest price" and "Top Expert first (paid
  plan)"; the badge reads "Top Expert · paid plan"; a note under the sort
  links to terms §8, which now describes only the filters the UI offers.
  This clarifies §8 without changing rights or obligations, so
  `CONSENT_DOCUMENT_VERSION` stays `2026-10-29`.

### 2026-11-07: Preview deployments get their own database and secrets (active)

- Finding: beta council SEC-3-01 (P0) / SEC-1-03. Every v3 Vercel project
  shared the production `DATABASE_URL`, audit database, `ELEVA_KEK_V1` and
  `BETTER_AUTH_SECRET` with Preview, and CI `pr-N` Neon branches were full
  copies of production.
- Decision: Preview runs on the Neon branch `preview`, created schema-only
  from production `main` (no rows copied), with the migration journal
  copied and synthetic demo data seeded. Preview has its own KEK and Better
  Auth secret. A boot guard (`PRODUCTION_DB_ENDPOINT` on Preview) refuses a
  preview pointed at production. The e2e verify-email bypass is never
  mounted on Vercel. CI forks `pr-N` from `preview`.
- Resolves the open risk in "Expert pilot frame: Patricia Mota" below.
- Follow-up: delete leftover `pr-N` branches forked from `main`; give
  `dev-local-v3-redesign` (a 2026-10-19 copy of production) the same
  treatment before anyone outside the team uses it; split Stripe/Resend/
  Daily/Twilio keys per environment before live keys.
- Owner: founder (Rodrigo Barona).

### 2026-11-07: EU focus, and copy says what Eleva does (active)

- Decision (founder): Eleva is EU-based and EU-focused. US health-privacy
  frameworks are not mentioned anywhere: product UI, emails, legal and
  trust pages, marketing, OpenAPI descriptions, READMEs, docs and code
  copy. Copy never lists what Eleva does not have. It says what Eleva has
  and does well, for example "Your call is private and is not recorded."
  US frameworks are revisited only if Eleva expands to the USA.
- D-07 (a Daily plan tier for US health privacy) is **dropped**, not
  deferred. Video runs on standard Daily with cloud recording off.
  Production clinical video still follows DPIA section 2.6 (Daily DPA in
  the company name, Daily's EU transfer position, recording off). That
  approval stays an open founder decision.
- Voice: Eleva is a health reference and companion. Copy and UX flows must
  feel trustworthy, warm, secure and friendly.
- Enforcement: guard tests in `packages/content/src/content-compliance.test.ts`
  and `apps/web/src/marketing-copy.test.ts`; rule recorded in `AGENTS.md`.
  Applied migration comments are left as written.
- Owner: founder (Rodrigo Barona).

### 2026-11-06: Expert pilot frame: Patricia Mota (active)

- Decision: the first and only pilot expert is **Patricia Mota**, Eleva
  co-founder. She tests v3 on `dev.eleva.care` with her real account once
  the invitation gate below is met; her testing does not start before it.
- Environment fact (checked 2026-11-06 with `vercel inspect`): `dev.eleva.care`
  and its `account.`, `app.` and `api.` hosts are the **production**
  deployments of the v3 projects, on the v3 production database. `eleva.care`
  still serves the MVP (`eleva-care-app`). So the pilot runs on v3
  production, not on a staging copy.
- Open risk (checked 2026-11-07 with `vercel env ls` on `elevacare-api`):
  `DATABASE_URL` and `DATABASE_URL_UNPOOLED` are one entry scoped to both
  Production and Preview, with no Preview override and no per-branch Neon
  value. So every PR preview of the API reads and writes the v3 production
  database, including pilot data. The Preview rows of
  `environment-matrix.md` describe the target, not this state. Give Preview
  its own Neon branch before any member who is not on the team books.
  Resolved 2026-11-07: Preview now has its own database, KEK and auth
  secret ("Preview deployments get their own database and secrets").
- Open: whether Patricia may take bookings from real members during the
  pilot, and how many. Until the founder decides, bookings come from the
  team's own test accounts.
- Paperwork (vendor DPAs, pilot and expert agreements, privacy contact, DPIA
  addendum) is owned by the founder and must be finished before the public
  launch. Founder exception to the 2026-11-06 invitation gate, for this
  co-founder pilot only: these items do not block Patricia's testing. They
  stay **open** findings in the audit and still block any other expert's
  invitation and the launch. Nothing else is excepted: Patricia's pilot
  invitation still waits for the engineering and score parts of the gate
  (every discipline at 8.0 or more, no open engineering P0/P1).
- Owner: founder (Rodrigo Barona).
- Related: [`audits/2026-11-expert-pilot-council.md`](audits/2026-11-expert-pilot-council.md),
  2026-11-06 "Expert pilot invitation gate" below.

### 2026-11-06: Owner-first account linking (active)

- Decision: a provider sign-in (Google) may attach to an existing **verified**
  account only when that account's owner is already signed in. Otherwise
  Better Auth returns `account_not_linked`, and the login page tells the user
  to sign in another way, then use Settings → Security → Connect Google.
  Calendar connect is unaffected (it links from a signed-in session).
- An **unverified** account (guest activation, pending email verification)
  can still be claimed by a Google-verified email, with no extra step for
  guests. The claim first removes everything enrolled before verification
  (other logins including the password, passkeys, two-factor secrets and
  backup codes, API keys). Sessions are revoked first, then those rows are
  deleted in one `withAudit` write that always emits `user.claimed` with the
  rows it actually removed (under a lock on the user row), then sessions are
  revoked again. The provider must itself report the email as verified. If
  the row becomes verified while the claim is in flight, the link is
  aborted. Only a claim approved by the gate for that user and provider in
  the same request purges, so a new OAuth user is never treated as a claim.
- An unverified row never holds a session. No account is created from a
  provider that has not verified the email (`email_not_verified`), and
  `databaseHooks.session.create.before` refuses any session for an
  unverified row, which also covers an existing provider login or passkey
  and staff impersonation. Password sign-in already requires verification,
  and the magic-link and verify-email links mark the row verified before
  creating the session. Nothing can therefore enroll a passkey or start a
  link on the row while a claim runs. Production check on 2026-11-07
  (read-only counts): 22 unverified users, none with a provider login,
  passkey, two-factor secret or API key, 5 with a password (which cannot
  sign in), and no live database sessions.
- The signed-in owner's own link never consumes a pending claim, and a
  verified row reached without its owner is refused unless it was created
  in the same sign-up request.
- Accepted residual risk: Better Auth inserts the provider account after
  the purge transaction commits, so verification landing in that short
  window still lets the link complete. Verifying needs access to the inbox,
  so only the email's owner can trigger it, and the purge has already run.
  A fully atomic check would need Better Auth to share its transaction with
  the hook.
- Implementation: `packages/auth/src/server/account-claim.ts`
  (`user.validateUserInfo` gate and `databaseHooks.account.create.before`).
  `disableImplicitLinking` stays `false`, only so unverified rows remain
  claimable. Amends the ADR-017 implicit-linking note and supersedes the
  2026-10-23 "Google implicit account linking" entry. Unsigned claims are
  limited to Google, whose verified-email claim is reliable.
- Still open from SEC2-01/02: the email telling the user a new sign-in
  method was linked, and asking for the second factor on email-only
  recovery when MFA is enrolled (with SEC2-03).
- Owner: founder (Rodrigo Barona). Related:
  [`audits/2026-11-expert-pilot-council.md`](audits/2026-11-expert-pilot-council.md).

### 2026-11-06: Expert pilot invitation gate (active)

- Decision: no real expert from `eleva-care-app` is invited to test v3 on
  `dev.eleva.care` until each review-council discipline (UX/UI, security,
  privacy and health) averages at least **8.0/10** and no P0/P1 finding in
  the audit is open. An engineering finding is open until its fix is merged,
  deployed to `dev.eleva.care` and meets any extra closure condition the audit
  lists; a legal or operational finding is open until its owner approves
  documented evidence (for example a signed DPA or an adopted procedure).
- Owner: founder (Rodrigo Barona).
- Exception: the co-founder pilot ("Expert pilot frame: Patricia Mota"
  above) is not blocked by the paperwork items.
- Status: active. Not met: at the 2026-11-05 baseline (`6e976390`) the
  averages were UX/UI 6.3, security 5.3, privacy and health 5.9.
- This gate does not decide the pilot's legal frame (participants, member
  cap, data categories, agreements, data isolation). That needs its own
  founder entry, and the gate cannot be met without it.
- Related: [`audits/2026-11-expert-pilot-council.md`](audits/2026-11-expert-pilot-council.md).

### 2026-10-31: Home editorial refresh on staging (active)

- Decision: rework `MarketingHome` around photography, taking structure (not
  artwork or copy) from a Dribbble concept. Hero gets two linked tiles
  (desktop only), trust points become a slim bar, a board of advisors section
  follows the hero, and specialty pills sit above the care cards.
- Advisors stand in for live experts because staging only has fixtures without
  photos. They are labelled as advisors and link to `/about#advisors`; they are
  not presented as bookable.
- Polish pass: scroll reveals (CSS only, off for reduced motion), an advisor
  quote band, and the hero video on `lg` and up only, so phones get the poster.
  Fraunces is now preloaded to stop the hero shifting on font swap.
- Out of scope, follow-ups: live expert cards once real profiles with photos
  exist; member testimonials (no data, needs consent and legal review).
  Founder has not yet signed this off for production.
- Owner: founder + engineering.
- Status: `active`.
- Related: [`brand-book/art-direction.md`](./brand-book/art-direction.md),
  [`brand-book/messaging-framework.md`](./brand-book/messaging-framework.md).

### 2026-10-31: Cloudflare R2 replaces Vercel Blob (active)

- Decision (founder, 2026-10-31): R2 is the only object store, because the production Vercel team
  (Enterprise) has no Blob. Two EU jurisdiction buckets with separate credentials. Full record in
  [ADR-025](./adrs/ADR-025-r2-object-storage.md), which amends ADR-024.
- Shipped on `feat/r2-storage`: `@eleva/storage` backend, `POST /storage/upload` (replaces
  `POST /blob/upload`), `/sessions/{bookingId}/documents/upload-token` now returns a presigned PUT,
  size and type checks in the routes that record an object, `@eleva/config/media-host`, keys in
  `library.json`, CSP, boundary lint, and a one-off migration script (since removed).
- **Migrated 2026-10-31.** `r2.integration.test.ts` passed 10 of 10 on the dev and production
  buckets, including the preflight check and the EU endpoint. Every object in the old stores was
  checked on R2 first (35 public, 1 private). Production and the dev branch were rewritten, the
  stores and `BLOB_*` variables are gone, and `infra/storage` is removed. Neon branch
  `restore/pre-r2-link-rewrite-2026-10-31` holds the state before the rewrite. The 12
  `dsar_requests` rows with `e2e-private://` paths are test data with no object behind them.
- Not proven: a real browser upload on a deployed site, in both the public and private flows.
- Open items:
  - D-08 keeps its decision, but its "private Blob store" wording must be revisited before 16.8.
  - Workers Paid is needed before launch. Media moves off `rbarona.workers.dev` only after a
    domain is bought and set up as a zone in the same Cloudflare account as the bucket (ADR-025,
    "Media host"). The move then changes `R2_PUBLIC_BASE_URL` and `NEXT_PUBLIC_MEDIA_BASE_URL`
    and rewrites the stored avatar and logo URLs.
  - Cloudflare's DPA (v6.3) must be accepted in the company's name. A DPF listing is not claimed
    because it was not verified.
  - The sub-processor change was written into the trust pages with `lastUpdated: 2026-10-31`.
    `CONSENT_DOCUMENT_VERSION` stays `2026-10-29`; whether this change needs a bump, and the 30-day
    notice the DPA promises experts, is a founder and DPO decision.
  - Session document **bytes are not application-encrypted**; only `metadata_encrypted` is. The
    DPIA, fact sheet and privacy notice were corrected on 2026-10-31. Adding application-layer
    encryption for files stays open.
- Follow-ups, not built: a sweep for uploads never recorded; signing `Content-Length` once tested
  on real R2; renaming `blob_pathname` and
  `blob_url`; retiring `sessionDocumentsBlobFailures` and `blobFailures` counter names; Academy HLS.

### 2026-10-30: Licence verification before public listing (active)

- Implements item 4 of the 2026-10-29 "Launch legal posture" entry and supersedes the activation rule of 2026-10-20 "Expert setup wizard v3 and activation rule".
- Shipped in PR 1 (`feat(db,api,expert)`):
  - Migration `0071_become_partner_applications` recreates `become_partner_applications`
    (one open application per profile) and adds `professional_body`, `licence_number`,
    `ers_registration_number` to `expert_profiles`. RLS lets the expert org file or refile a
    pending, unreviewed row only; decisions and deletes are staff-only (`eleva.platform_admin`).
    A DB CHECK refuses an `approved` row without reviewer, `reviewed_at` and every
    `LICENCE_CHECKLIST_ITEMS` check (the licence verification record).
  - Professional bodies SSOT: `@eleva/config/professional-bodies` (seven Ordens, official
    names, official sites) plus the staff checklist ids.
  - Setup Practice step collects body, licence number and ERS number. Finishing setup on an
    `approved` profile files a `pending` application and keeps the profile `approved` (not
    listed). `409 LICENCE_REQUIRED` when the licence is missing.
  - `GET|POST /expert/profile/licence-application`: experts read their status and resubmit after
    `needs_changes` / `rejected`. Active profiles without an approved application submit here too
    and stay active while staff check. A verified licence is locked (`409 LICENCE_LOCKED`).
  - `/{org}/licence` shows the state (pending, needs changes, rejected, unverified, verified); the
    dashboard shows a prompt until verified. Finished `approved` experts can use the dashboard
    to prepare services; they are not public until `active`.
- Shipped in PR 2 (staff review):
  - `GET /admin/partners`, `GET /admin/partners/{expertProfileId}` and
    `POST /admin/partners/{expertProfileId}/decision` (capability `applications:review`, the
    staff bundle; decisions need a revocable session). `apps/admin` `/partners` is the queue
    and the detail view.
  - The queue lists `pending` and `needs_changes` applications plus `active` profiles with no
    approved application ("Needs verification").
  - Approve needs every checklist item, records the verification, copies the checked licence
    onto the profile and moves `approved` to `active`. `active` stays active and `suspended`
    stays paused. Needs changes and reject need a reason. Needs changes leaves the profile
    status alone; reject moves `active` back to `approved`, which unlists it.
  - Decisions are refused when the expert refiled after staff loaded the page (`409
APPLICATION_CHANGED`) and when staff would decide their own application (`403 SELF_REVIEW`).
  - The expert gets an email on each decision: Lane 1 kinds `partner.approved`,
    `partner.needs_changes`, `partner.rejected` (migration `0072_partner_decision_kinds`).
- No migration suspends or downgrades anyone: profiles already `active` stay active until staff
  decide. Rejection unlists an `active` profile straight away, because the public terms promise
  that a registration Eleva cannot confirm stops accepting bookings. Bookings already made stay
  in place; support handles them. A later approval lists the expert again.
- Out of scope (open follow-ups, not shipped):
  - Public profile display of licence number, Ordem and ERS number (ERS Regulation 1058/2016).
  - Licence evidence upload to the private Blob store (`licence_evidence_blob_key`).
  - Phase 12 staff hardening on these routes: mandatory 2FA, fresh step-up, dual control for
    partner approval of a clinical specialty, staff-role route matrix, `e2e/admin.spec.ts`.
  - Decision history in the staff view (the view shows the latest application; older decisions
    stay in the table and the audit trail).
  - Exact public-register search URLs per Ordem (the SSOT links each Ordem's official site).
  - Founder confirmation of the "usually within 2 working days" copy.
  - Retiring the free-text `license_scope` column (the wizard no longer writes it).
- Owner: founder (rule), engineering (implementation). Status: `active`.
- Related: `docs/eleva-v3/execution-plan/phases/12-admin-console.md` deliverable 3,
  `apps/api/src/app/expert/profile/steps/[step]/complete/route.ts`.

### 2026-10-30: Legal pack — provisional rules, corrections and open decisions (proposed)

- Summary: `docs/eleva-v3/legal/` holds internal drafts for a Portuguese lawyer and the external
  DPO. Nothing here is legal sign-off. This entry adds to the 2026-10-29 "Launch legal posture"
  entry and does not repeat it.
- Corrections to the 2026-10-29 entry:
  - ERS registration is DL 126/2014 art. 26 and ERS Regulamento 66/2015. DL 127/2014 is licensing.
  - The DPO advises and monitors (GDPR art. 39). Eleva takes the decisions as controller, so AUD-028
    and AUD-029 close on Eleva's decision with the DPO's advice on record.
  - The DPO's contact details must be published and given to the CNPD (art. 37(7)). The name need
    not be published.
- Provisional rules until the lawyer and DPO have reviewed them:
  - Breach: every health-data breach is S3 or S4 unless exception E1 (ciphertext only, keys safe) or
    E2 (contained disclosure to a trusted recipient) is evidenced. Reclassification does not reset
    the art. 33 clock. The register is kept 5 years, as a proposal with no statutory period. See
    [`legal/breach-response.md`](./legal/breach-response.md).
  - Contact: `privacy@eleva.care` is the proposed single interim and published data protection
    contact, routed to the DPO after the appointment.
- Handoffs to the public pages (not changed by the legal pack):
  - Replace `dpo@eleva.care` and its DPO label in the DPA, security, privacy and expert-agreement
    pages. Founder input needed: is that address monitored, and by whom?
  - Replace "digital health platform" and "telemedicine" wording in the DPA, expert agreement and
    `/trust/ers` (all three locales). Risk analysis: [`legal/ers-position.md`](./legal/ers-position.md) §4.
- Open decisions:
  - **Production clinical video.** Production clinical video on Daily stays blocked until the
    founder records a decision for standard Daily (recording off) stating scope and conditions. See
    [`legal/dpia.md`](./legal/dpia.md) §2.6.
  - **D-12-A intake.** `eraseMemberClinicalRecords` deletes every intake today. Decide whether an
    intake is kept with the clinical record once a session has taken place. See
    [`legal/positions-d06-d11-d12.md`](./legal/positions-d06-d11-d12.md).
  - **R12 access logging.** Decide what Lei 58/2019 art. 29(6)–(7) requires. The DPIA conclusion
    stays open until each required control is implemented and verified.
  - **DPA acceptance.** Define the DPA version (shared with `CONSENT_DOCUMENT_VERSION` or its own)
    and how experts and clinics accept it. See
    [`legal/experts-dpa-checklist.md`](./legal/experts-dpa-checklist.md).
- Engineering follow-up: refunds read the current tier table, not `cancellation_policy_version`.
  Add versioned rules and a policy-version test before any tier edit ships.
- Owner: founder. Status: `proposed`.
- Related: D-06, D-07, D-11, D-12, AUD-028, AUD-029, [`legal/README.md`](./legal/README.md).
- Next review: 2026-11-16 (with the Daily DPF recheck), or at the DPO's appointment if sooner.

### 2026-10-29: Launch legal posture — intermediary, external DPO, D-06 balanced, regulated experts only (active)

- Decisions (founder, 2026-10-29):
  1. **Intermediary only.** Búzios e Tartarugas, Lda does not deliver care. Experts are independent,
     hold their own ERS registration and bill members. Eleva does not register with ERS as a
     provider (DL 127/2014). If Eleva ever employs or contracts clinicians who deliver sessions
     under its name, it must register first.
  2. **External DPO.** Eleva appoints an external DPO service (GDPR art. 37(1)(c), large-scale
     health data). The DPO is named in the privacy notice and notified to the CNPD, and signs off
     AUD-028 (retention) and AUD-029 (AI-processing copy).
  3. **D-06 balanced policy.** A member no-show counts as a late cancellation under the service's
     tier (usually no refund). An expert no-show or expert cancellation refunds 100% to the member,
     including Eleva's fee, and offers a rebook. Chargebacks: when the session was not delivered,
     the amount is recovered from the expert's transfer; when it was delivered, Eleva contests with
     the join and attendance logs.
  4. **Regulated professionals only at launch.** Only experts with a licence verified against their
     professional body (Ordem dos Médicos, Psicólogos, Nutricionistas, Fisioterapeutas, Enfermeiros,
     and so on) may sell. Non-regulated wellness practitioners are out of scope for launch.
- Consequences for engineering:
  - Setup completion must stop moving profiles straight to `active` (2026-10-20 "Expert setup
    wizard v3 and activation rule"). A profile stays `approved` until staff verify the licence.
    `become_partner_applications` was dropped in migration 0013 and must be recreated (Phase 12
    deliverable, corrected 2026-10-29).
  - Expert cancellation and expert/member no-show handling are not built. They are open work that
    must follow item 3. (Expert cancellation was built on 2026-11-11: see "An expert can cancel a
    confirmed session; the member is refunded in full". No-show handling is still open.)
- Legal drafting from these decisions is tracked in `docs/eleva-v3/legal/`. It must be reviewed by a
  Portuguese lawyer or the appointed DPO before reliance.
- Owner: founder. Status: `active`.
- Related: D-06, D-11, D-12, [`legal/fact-sheet.md`](./legal/fact-sheet.md) "Open founder inputs".

### 2026-10-29: Legal pages for the launch posture (active)

- Decision (founder): Eleva is an intermediary only; experts are independent,
  hold their own ERS registration and invoice members from their own
  certified software. Only regulated health professionals whose licence
  Eleva has verified with their Ordem may sell at launch. An external DPO is
  being appointed (no name yet; `privacy@eleva.care` meanwhile). D-06
  balanced policy: member no-show = cancellation at session start under the
  service tier (no refund in all three tiers); expert cancellation or no-show
  = 100% refund including Eleva's fee plus a rebook offer; chargebacks on
  undelivered sessions are recovered from the expert's payout, delivered
  sessions are contested with join/attendance logs. Promotion codes are
  Eleva-funded and never reduce the expert's share. Paid bookings use Stripe
  Checkout; Eleva collects the member's optional NIF for the expert's invoice
  and does not invoice the session.
- Change: rewrote `expert-agreement`, `terms`, `payments`, `privacy` and
  `trust/ers`, and revised `ai-processing`, `trust/dpa` (Art. 28 terms and
  vendor list) and `trust/sub-processors`, in pt/en/es; bumped `CONSENT_DOCUMENT_VERSION` to
  **`2026-10-29`**.
- Out of scope (not shipped by this change): automated expert-cancel and
  no-show refund flows, a no-show time threshold, the external DPO
  appointment itself, lawyer review of the new text, an ERS number field on
  expert profiles (the agreement requires it to be displayed; the product has
  no field yet), and automatic issuance of the service-fee invoice to experts:
  the invoice is a contract term in the agreement, but `issueInvoice()` stays
  closed and AUD-007 stays waived.
- Owner: founder (policy) + engineering (content).
- Status: `active` — working pre-launch. D-06 finance + legal re-sign is still
  pending (not waived); the published text lists points for lawyer review in
  the PR.
- Related: D-06, D-10, [`legal/fact-sheet.md`](./legal/fact-sheet.md).

### 2026-10-24: Publish consent documents (D-10 switch) (active)

- Decision (founder): publish the legal/trust consent set. Set
  `CONSENT_DOCUMENT_VERSION` in `@eleva/compliance` from `dev-2026-09-09` to
  **`2026-10-24`** so production (`VERCEL_ENV=production`) can accept funnel
  consents on `POST /bookings/reserve`. Remove legal/trust fallback draft
  banners and replace the public footer draft note with a neutral document
  version line. Marketing landing draft banners (`/become-expert`,
  `/for-clinics`, `/contact`) stay unchanged.
- Unblocks: production booking reserve that previously 500'd with
  `cannot accept production consent`.
- Owner: founder (publication approval) + engineering (switch).
- Status: `active`.
- Related: D-10, [`legal/fact-sheet.md`](./legal/fact-sheet.md) §6,
  [`audits/consent-inth-manual-checklist.md`](./audits/consent-inth-manual-checklist.md).

### 2026-10-23: Better Auth rate-limit Redis TTL + Vercel IP headers (active)

- Decision: `secondaryStorage.increment` must `INCR` + `EXPIRE key ttl NX` so
  Better Auth’s 3/10s `/sign-in*` window resets; configure
  `advanced.ipAddress.ipAddressHeaders` to prefer `x-vercel-forwarded-for` /
  `x-real-ip` before multi-hop `x-forwarded-for` (avoids shared
  `no-trusted-ip` bucket). Stuck keys without TTL need a one-shot Redis delete
  (`pnpm clear:better-auth-rate-limits`).
- Symptom fixed: permanent `429` on `POST /auth/sign-in/social` (Google login).
- Related: [`packages/auth/src/server/secondary-storage.ts`](../../packages/auth/src/server/secondary-storage.ts),
  [`operator-tasks/google-oauth-setup.md`](./operator-tasks/google-oauth-setup.md).
- Status: `active`.

### 2026-10-23: Better Auth i18n error messages (active)

- Decision: add server-only `@better-auth/i18n` to `@eleva/auth` with built-in
  translations for Eleva launch locales `en` / `es` / `pt` only.
- Detection (priority): `ELEVA_LOCALE` cookie → session `user.locale` →
  `Accept-Language` header; `defaultLocale: "en"`.
- UI: account login/signup keep Eleva next-intl product copy for mapped codes
  (`INVALID_EMAIL_OR_PASSWORD`, `EMAIL_NOT_VERIFIED`, rate-limit); unmapped codes
  and settings/2FA surfaces use the plugin-translated `message`.
- Out of scope: client i18n plugin; schema migration; full UI chrome (next-intl).
- Related: [ADR-017](./adrs/ADR-017-better-auth-identity.md) amendment 2026-10-23
  (i18n); pairs with marketing→auth `ELEVA_LOCALE` persistence.
- Status: `active`.

### 2026-10-23: Google implicit account linking (superseded)

- Superseded by 2026-11-06 "Owner-first account linking": implicit linking
  now attaches Google only to an unverified row (with the purge) or for the
  signed-in owner. That entry is also the ADR-017 amendment.
- Decision: enable Better Auth implicit link-on-sign-in for Google
  (`accountLinking.disableImplicitLinking: false`, `requireLocalEmailVerified: false`,
  keep `enabled: true` and `trustedProviders: ["google"]`). Same verified e-mail Google
  OAuth attaches to an existing Eleva user (password / magic-link / passkey / unverified
  guest) and opens a session instead of `account_not_linked`.
- Also: `account.storeStateStrategy: "cookie"` so OAuth PKCE/state survives Fluid
  multi-region without Redis verification lookup; staging cookie domain defaults to
  `.dev.eleva.care` (never share `.eleva.care` with prod).
- Rationale: recovery UX when the member does not remember password / link / passkey;
  BA’s default `requireLocalEmailVerified: true` still returned `account_not_linked` for
  guest-activation rows; cookie state matches Better Auth guidance for reliable callbacks
  ([users-accounts § account linking](https://www.better-auth.com/docs/concepts/users-accounts#account-linking),
  [options § storeStateStrategy](https://www.better-auth.com/docs/reference/options#account)).
- Trade-off: softens ADR-017’s prior “no implicit link” + local-email-verified gate.
  Mitigation: Google-verified e-mail + Google is the only trusted social provider; no
  `allowDifferentEmails`; successful link sets `emailVerified` from the IdP claim.
- Explicit `linkSocial()` unchanged for calendar scopes / settings.
- Related: [ADR-017](./adrs/ADR-017-better-auth-identity.md) amendment 2026-10-23;
  [`operator-tasks/google-oauth-setup.md`](./operator-tasks/google-oauth-setup.md).
- Status: `active`.

### 2026-10-21: Dev-prod evidence exception (active, operator-gated)

- Decision (founder-approved engineering exception):
  - Phase **06** (Stripe test-mode pay → transfer → payout + AUD-001 cancellation refunds),
    **09** (two-browser Eleva grant join + Daily `meeting.*` / `participant.*` webhooks), and
    **04** guest funnel evidence may run on **production hostnames** (`eleva.care`, `api.eleva.care`)
    while the product remains in pre-launch configuration.
  - **Stripe test keys only** — abort if production env exposes live `sk_live_*`.
  - **Seeded expert only** — `fisiomota` / `first-visit` / €60; no real members or PHI in notes.
  - **Daily standard, recording off** — unchanged from Phase 09 posture.
  - **BotID** — prod may stay `off` (AUD-017); record observed state in the runbook row.
  - **Capture** — redacted join URLs, Stripe object ids, Daily webhook delivery ids in
    [`audits/staging-evidence-runbook-2026-10.md`](./audits/staging-evidence-runbook-2026-10.md);
    stamp audit rows **dev-prod PASS** with date, not “production ready”.
- Blockers (stop and ask): live Stripe keys, missing `DAILY_WEBHOOK_SECRET`, BotID blocking guest funnel without test bypass, or founder revokes the exception.
- Status: `active` — engineering may run; human evidence rows stay **PENDING** until operator runs complete.

### 2026-10-22: API security hardening D1–D3 (active)

- `pnpm check:route-guards` now enforces `ROUTE_POLICY` instead of only checking it exists:
  `rateLimit: true` needs a reachable `applyRateLimit(`, `botId: true` a reachable `checkBot(`, and a
  mutating public/session route a reachable Zod parse or `withAudit`/`withPlatformAudit` (route file or
  two local import hops; Better Auth's catch-all is the only exemption).
- Money and privacy mutations (refunds, payout approve/hold/release, platform-fee invoicing, accounting
  connect/disconnect, Stripe Connect/identity/account-session, billing checkout/subscribe/portal, account
  deletion, DSAR, cancel-deletion) reject non-revocable JWT bearers (`403 jwt-not-revocable`) via
  `requirePrivilegedApiAuth` / `requireRevocableApiCapability`.
- Rate limiting fails closed (`503 rate_limit_unavailable`) for the `public`, `publicSsr` and `webhook`
  tiers on Vercel production/preview when Redis is missing or erroring; authenticated tiers, local dev
  and CI keep the permissive default.
- `Idempotency-Key` (8–128 chars) is honoured on `POST /bookings/reserve`, `/bookings/confirm` and
  `/payments/intent` (Redis, per-actor, 1 h replay of 2xx only, `Idempotent-Replayed: true`) and
  documented in OpenAPI alongside the existing refund key.
- Out of scope / follow-up: the `withApiRoute(policy, handler)` wrapper is deferred until a route family
  needs it (the CI check already enforces the behaviour); web booking client does not send keys yet.
- Status: `active`.

### 2026-10-22: Phase 10 close-out — record DTO and PHI lint (active)

- Decision: keep the shipped plain DTO (`SessionRecordView`, mapped from `Decrypted<T>` inside
  `@eleva/records` and validated by the `@eleva/api-client` response schemas registered in OpenAPI)
  instead of introducing a second `toRecordResponse(decrypted, viewer)` indirection. The spec
  wording in `execution-plan/phases/10-records-crm-ai.md` now names the real mapper.
- Enforcement: instead of a type-blind ESLint rule on `NextResponse.json`, apps cannot import
  `Decrypted`/`isDecrypted` or `decryptForOrg`/`decryptRecordFields`/`decryptOAuthToken`
  (`packages/eslint-config/boundaries.js`), so a `Decrypted` value cannot be constructed in a route
  handler. `.reveal()` stays banned outside the domain packages.
- Drift guard: `packages/records/src/ai-draft-redaction.test.ts` fails when a key of
  `SessionReportDraftSchema` is not scrubbed by the Sentry/logger key list.
- Status: `active`; Phase 10 stays open for DPO/legal sign-off (AUD-028/029).

### 2026-10-22: Content migration engineering status (active)

- Decision (engineering progress on branch `feat/content-legal-mdx` / PR #263):
  - **Shipped on main path:** `@eleva/content` MDX (legal, trust, evidence, help en/pt/es);
    headless Fumadocs in `apps/docs` (hub, portals, search index, `llms.txt`, help redirects);
    `@eleva/site-chrome` mega menu/mobile nav, docs marketing strip, **shared
    `PublicSiteFooter`** on web + docs; landing JSON for become-expert, for-clinics,
    about, history; pillar pages `/newsletter`, `/podcast`, `/community` with
    `ConsentGate` for Beehiiv embeds; `@eleva/consent` (c15t/Inth) on all
    user-facing apps with Eleva theme + `ELEVA_LOCALE` on `resolveConsent`;
    content vitest + Playwright smoke (legal metadata, docs, pillars).
  - **Still open before “content plan closed”:** founder fields on fact sheet
    (share capital, registry, DPO name, RAL, ERS); native review of AI-drafted
    help copy; **manual Inth five-journey verification** on a production build;
    Beehiiv/podcast production URLs in `@eleva/config/editorial-pillars`;
    full **SiteHeader** on docs (auth + i18n `Link` stay web-only today);
    `CONSENT_DOCUMENT_VERSION` publication switch after legal/DPO sign-off.
  - **Fact sheet SSOT:** `docs/eleva-v3/legal/fact-sheet.md` (restored in repo
    2026-10-22; vitest cross-checks sub-processors names).
  - **Media: Mux dropped.** Marketing video + posters ship from the **public Vercel
    Blob** store via `@eleva/storage`/`@eleva/media` (native `<video>`, no third-party
    player); see the 2026-10-22 amendment in
    [ADR-024](./adrs/ADR-024-marketing-media-library.md) (supersedes the Mux choice).
    CSP gained `media-src https://*.public.blob.vercel-storage.com` (`img-src` does not
    cover `<video>`).
  - **Build/runtime fixes landed with the migration:** `withElevaConsentManifest` must be the
    **outermost** `next.config` wrapper (it returns an async function that
    `withMDX`/`withNextIntl`/`withBotId` would otherwise spread, dropping Turbopack MDX
    rules and `images`); `pretypecheck: fumadocs-mdx` for generated `.source`; shared
    Zod frontmatter schemas with `Date` normalisation for `lastUpdated`; docs default-locale
    (`en`) help URLs are served unprefixed via `beforeFiles` rewrites while `pt`/`es`
    stay prefixed; CI build runs with `--concurrency=2`. The CI **Build** job has also been
    cancelled on `main` (infra, not caused by this PR).
  - Not changed: `CONSENT_DOCUMENT_VERSION` stays at its working pre-launch value;
    landing/legal draft banners stay until founder/DPO review.
- Owner: engineering + founder (legal fields, pillars URLs). Status: `active`.
- Related: content migration plan, [`consent-inth-manual-checklist.md`](./audits/consent-inth-manual-checklist.md).

### 2026-10-21: Content approach, no blog, four public pillars (active)

- Decision (founder + engineering):
  - **Long-form content is Git-versioned MDX** in `@eleva/content`
    (legal, trust, evidence-based care, help center), read with headless
    Fumadocs (`fumadocs-core` + `fumadocs-mdx`). All UI comes from
    `@eleva/ui` (React Aria); Fumadocs UI is not used because it depends
    on Radix (ADR-023 boundary).
  - **Landing pages stay TSX on v3 blocks** with copy in next-intl JSON
    (`apps/web/messages/*.json`). The old repo's MDX landing pages full of
    bespoke section components are not ported as MDX.
  - **CMS later, not now.** Every content type has a Zod frontmatter
    schema and is read through a small loader interface
    (`getDocument`, `listDocuments`, `getTree`). A future Sanity/Payload
    migration swaps the loader, not the pages.
  - **No blog.** The editorial channel is the Femme Focus newsletter by
    Eleva on Beehiiv. The public site has four pillars: Eleva as a care
    marketplace and clinics, Academy, newsletter and community (Beehiiv),
    and the "Just Between Us... and Science" podcast sponsorship. They are
    grouped in one "Learn & community" mega dropdown and the footer.
  - **`/community` changes disposition** from 404 (D-10, 2026-09-10) to a
    landing page that links out to the Beehiiv community.
  - Legal and trust documents are written as final text in en/pt/es from
    a sourced fact sheet (`docs/eleva-v3/legal/fact-sheet.md`). Publication
    stays behind one switch: `CONSENT_DOCUMENT_VERSION` in
    `@eleva/compliance` moves from `dev-2026-09-09` to the publication date
    only after founder review.
  - Cookie consent uses c15t hosted on Inth (organization `eleva`,
    project `eleva-care`, runtime region Europe/Frankfurt), strict opt-in:
    no optional requests before a choice.
- Owner: founder (content, pillars), engineering (implementation).
  Status: `active`.
- Out of scope (follow-ups, not shipped):
  - Headless CMS adoption.
  - Showing latest Beehiiv issues on-site via a cached `GET` in `apps/api`
    (Beehiiv API v2).
  - Legal/DPO sign-off of the legal set; the version switch above.
  - Native-speaker review of AI-drafted help locales.
- Related: [`content-seo-spec.md`](./content-seo-spec.md),
  ADR-023, D-10.

### 2026-10-20: Phase 10 retention sweep + AI legal notice (active)

- Decision (engineering, AUD-028 / AUD-029):
  - `POST /workflows/retention-sweep` runs `runRetentionSweep`: unpublished
    `ai_draft` (90d), `session_documents` (private Blob delete then row;
    working pre-launch **7×365d**), and `notification_deliveries` (365d).
    Blob delete failures increment `retention_sweep_attempts` (max 3) on
    migration **0069**.
  - Optional `ai_processing` consent links to versioned draft
    `/legal/ai-processing` (`AI_PROCESSING_CONSENT_DOCUMENT`, same
    `CONSENT_DOCUMENT_VERSION` as funnel consents). **Not DPO/legal
    production text.**
- Owner: engineering. Status: `active` (working pre-launch).
- Next review: DPO final retention periods + legal sign-off on AI copy before
  go-live; QStash schedule apply on staging only when operator chooses.
- Related: `docs/eleva-v3/data-retention-export-matrix.md`,
  `docs/eleva-v3/audits/2026-10-phases-01-10-audit.md` (AUD-028, AUD-029).

### 2026-10-20: Operational audit exemptions and null-org deliveries (active)

- Decision (engineering, AUD-037):
  - Room-create leases, capacity retry flags, notification claim/lease
    rows, webhook receipts and in-app inbox rows skip `withAudit`. They are
    retry and concurrency state; the business transition each supports is
    audited. The list lives in `packages/audit/README.md` (Operational
    Exemptions).
  - Notification deliveries with `org_id` NULL (password reset, e-mail
    verification, guest booking mail) now audit through
    `ELEVA_PLATFORM_AUDIT_ORG_ID` (`resolveNotificationAuditOrgId` in
    `@eleva/audit`, `recordNotificationDeliveryAudit` in `@eleva/notifications`)
    on send completion, Resend webhooks, and Twilio status callbacks. Payload
    marks `platformScoped: true` and `recipientUserId` when the delivery row
    has no tenant org. Without the env var, behaviour matches the previous
    skip (local dev only — set the platform org in staging/production).
  - `audit_outbox.org_id` stays NOT NULL; no separate outbox table.
- Owner: engineering. Status: `active`.
- Next review: Phase 13 compliance hardening, before launch.
- Related: AUD-037 in `docs/eleva-v3/audits/2026-10-phases-01-10-audit.md`,
  `packages/notifications/src/handle-resend-webhook.ts`.

### 2026-10-20: CRM contacts reuse booking history (proposed)

- Decision (engineering, Phase 10.2c):
  - `crm_contacts` holds only the relationship layer: lifecycle stage
    (`lead|active|dormant|churned`), tags, and for manual leads a name plus
    encrypted email/phone. Session history, last session and upcoming
    sessions are read from `bookings` at query time; there is no
    `last_session_at` column to keep in sync (crm-spec: "CRM should not
    reinvent booking state").
  - Member contacts are created when the expert first acts on that member
    (stage, tag or follow-up), not from booking domain events. The members
    list stays the booking-derived view.
  - `crm_follow_ups.note_encrypted` is ciphertext; `notified_at` lets the
    due-reminder job notify once. Failed sends increment
    `notify_attempts` (cap 5) so a poison author cannot occupy the
    500-row hourly scan; preference-disabled in-app (empty deliveries)
    is terminal. Held deliveries stay retryable.
  - The due sweep runs under `withPlatformAdminContext`. `crm_follow_ups`
    is in `ADMIN_BYPASS_TABLES`: tenant isolation stays the class; the
    policy also allows `eleva.platform_admin = 'true'` on USING and WITH
    CHECK so the job can list ids/routing across orgs and stamp
    `notified_at` / `notify_attempts`. The sweep never selects
    `note_encrypted`. Ciphertext is still readable to any other
    platform-admin caller; plaintext needs the org DEK. Same hatch as
    billing webhook tables — not a new RLS class.
  - Account deletion deletes the member's contact rows and their follow-ups
    (Phase 10 spec). Manual leads are the expert's own records and are not
    matched by email.
- Out of scope for the first slice: segments, suggested appointments,
  Resend audiences, org-wide CRM views (crm-spec "Deferred").

### 2026-10-20: Record templates ship as plain text (proposed)

- Decision (engineering, Phase 10.1f):
  - Template bodies are plain text with `{{member.firstName}}`,
    `{{session.date}}` and `{{expert.name}}` placeholders, not Plate JSON.
    The notes and report editors are still plain textareas, so ADR-023
    does not apply to record templates until those editors move to Plate;
    the migration then converts bodies in place.
  - The Eleva starter set is code constants
    (`@eleva/records` `STARTER_RECORD_TEMPLATES`) that experts copy into
    their library, not seeded rows, so starters stay versioned with the
    code and no org owns platform content.
  - "Start from" and "Save as template" are in the report composer only;
    the in-call notes panel gets them later. "Save as template" refuses
    40+ character sentences copied verbatim from that session's records.
  - The scrubber checks the member's name, e-mail, phone and session
    date/time. Date of birth and location are not checked because bookings
    do not store them.
- Compatibility: the scrubber and placeholder model carry over unchanged
  when bodies become Plate JSON.
- Owner: engineering. Status: `proposed`.
- Next review: when the notes/report editors adopt Plate.
- Related: `docs/eleva-v3/adrs/ADR-023-plate-rich-text-editor.md`,
  10.1f note in `docs/eleva-v3/audits/2026-10-phases-01-10-audit.md`,
  migration `0063_record_templates`.

### 2026-10-20: Session-record retention on account deletion and AI drafts (proposed)

- Decision (engineering, under the D-11 and D-12 working decisions):
  - Unpublished `ai_draft` records are deleted 90 days after their last
    update by the daily retention sweep (`POST /workflows/retention-sweep`).
  - When a member's account deletion comes due, records the member wrote
    are hard-deleted. That includes the booking-form `intake`, which is
    stored with the expert as `created_by`.
  - Records an expert wrote about the member stay under the clinical
    retention exception. `member_user_id` is replaced by an HMAC tombstone
    (`subject_pseudonym`, migration 0062), the same token D-12 uses for
    consents. They have no scheduled hard delete until the DPO sets the
    statutory clinical period; no number is assumed.
- Compatibility: D-12 already erases account data and keeps legally
  required rows pseudonymised; this applies the same rule to `records`.
  D-11 author-only reads are unchanged. Open question for the DPO: whether
  an intake the expert relied on should be kept as part of the clinical
  record instead of deleted.
- Owner: engineering. Status: `proposed` (needs DPO review).
- Next review: 2026-10-27.
- Related: AUD-028 and AUD-030 in
  `docs/eleva-v3/audits/2026-10-phases-01-10-audit.md`,
  `docs/eleva-v3/data-retention-export-matrix.md`,
  `packages/compliance/src/retention.ts`.

### 2026-10-20: AI processing consent and author-only record reads (proposed)

- Decision (engineering, under the D-11 working decision):
  - `ai_processing` is a consent kind (migration 0060). It is off unless the
    member grants it from Privacy, and withdrawal closes every active row,
    including booking-scoped ones. `hasActiveAiProcessingConsent` in
    `@eleva/compliance` is the check Phase 10.2b must run before any AI draft.
  - Expert records are readable by their author only (AUD-031, migration
    0061). The booking-expert read clause is removed from `records`. It stays
    on `session_documents`, because members upload files their expert must
    read.
- Out of scope: the join-page consent banner, a booking-form checkbox and
  versioned legal text for `ai_processing`; AI drafting stays fail-closed.
- Owner: engineering. Status: `proposed` (consent copy is a draft, not
  DPO-approved).
- Next review: 2026-10-27 (DPO/legal review of the consent copy).
- Related: D-11 (working pre-launch, now author-only SELECT for expert
  records), migrations `0060_ai_processing_consent` and
  `0061_records_author_only_select`, AUD-029 and AUD-031 in
  `docs/eleva-v3/audits/2026-10-phases-01-10-audit.md`,
  `packages/compliance/src/member-consents.ts`,
  `packages/db/src/rls/policies.ts`.

### 2026-10-20: Expert setup wizard v3 and activation rule (proposed)

- Decision (engineering, for founder review): `/{org}/setup` uses the v3
  design (sticky stepper aside, one goal per step, localized en/pt/es) and its
  last step is a summary that finishes setup instead of the old schedule form,
  which never saved its fields. The default weekly schedule is still created
  when that step completes and is edited later under Schedules.
  - Activation: completing the last step moves a self-service profile from
    `approved` to `active` (listed in the marketplace). Before this change
    nothing set `active`, so experts stayed in setup forever.
  - The last step requires practice and invoicing as before, plus a verified
    or processing Stripe Identity check when `ff.expert_identity_verification`
    is on (`409 IDENTITY_REQUIRED`). Paid offers still need Connect at publish.
  - Stripe Identity loads through `@eleva/billing/embedded`
    (`verifyElevaIdentity`), not a direct `@stripe/stripe-js` import.
- After setup, Finance > Invoicing (`/{org}/finance/invoicing`) shows the
  method, reconnects an expired TOConline link, and disconnects or changes it
  through the same picker. OAuth callbacks that land on `/setup` after
  onboarding are forwarded there.
- Out of scope: an admin review gate before `active`.
- Superseded 2026-10-30: setup completion no longer activates; see "Licence verification
  before public listing".
- Owner: engineering. Status: `proposed`.
- Next review: 2026-10-27 (founder sign-off on the approved-to-active rule).
- Related: `apps/api/src/app/expert/profile/steps/[step]/complete/route.ts`,
  `apps/expert/src/app/[orgSlug]/setup/`.

### 2026-10-20: Identifier-first sign-in and sign-up (accepted)

- Decision (founder feedback): `/login` and `/signup` ask for one thing at a
  time. Step 1 is Continue with Google or an email; step 2 is the password or
  an emailed sign-in link (sign-up: name, password, consent); step 3 is the
  "check your inbox" screen with Gmail/Outlook shortcuts and a 30-second
  resend cooldown.
  - No account lookup between steps, so the form never reveals whether an
    email is registered (one generic credential error).
  - Passkeys: browser autofill on the email field (`username webauthn`) plus a
    quiet "Sign in with a passkey" button.
  - Google button follows Google's branding guidelines (white pill, `#747775`
    border, standard G mark, Google Sans Medium vendored in `@eleva/ui`,
    lazy-loaded). Shared as `@eleva/ui/components/google-sign-in-button`.
  - Brand panel is CSS-only (drifting gradients, dot texture, rotating care
    area word, real value points) to keep the page light; motion respects
    `prefers-reduced-motion`.
- Out of scope: enterprise SSO (no Better Auth SSO plugin configured yet;
  needs a product decision), Apple sign-in, and showing the Google step to
  experts with a different default.
- Owner: founder, engineering. Status: `accepted`.
- Related: ADR-017, `packages/auth/src/client.ts`,
  `@eleva/ui/components/google-sign-in-button`.

### 2026-10-20: Public header menus and marketing blocks (accepted)

- Decision (founder feedback): the public header groups its links into three
  menus in the style of dub.co and resend.com, and the weak marketing blocks
  get stronger visuals.
  - Menus: Find care (the four care areas with photos, plus Browse all
    experts), For professionals (Become an expert, For clinics) and Company
    (About, Our story, Contact). Each desktop panel has a photo card; below
    `lg` the same links sit in a side sheet. SSOT:
    `apps/web/src/lib/public-site-nav.ts` and `apps/web/src/lib/care-areas.ts`.
  - Trust strip: one panel with hairline dividers and solid teal duotone icon
    tiles.
  - About facts: each count is derived from the list it describes (meeting
    modes, launch locales, care areas), so numbers cannot drift from content.
  - The Our story and Experts CTA bands now carry a photo like the others.
- Out of scope: help center and evidence entries in the menus (pages not
  built yet); trust pages stay out of the nav until legal sign-off.
- Owner: founder, engineering. Status: `accepted`.

### 2026-10-20: Email header logo and corner radius (accepted)

- Decision (founder feedback): emails show the white logo PNG in the teal
  header instead of a "Eleva Care" text wordmark, and drop pill shapes.
  - Logo: `https://eleva.care/eleva-logo-white.png` at 160×32, served from
    `apps/web/public` so the URL survives the v3 web cutover. PNG only (Gmail
    and Outlook strip SVG), always an absolute production URL.
  - Shapes: buttons 8px (primary teal fill, secondary 2px teal outline),
    message card 12px, details card 8px.
- Spec: [`brand-book/email-system.md`](./brand-book/email-system.md).
- Owner: founder, engineering. Status: `accepted`.

### 2026-10-19: Expert profile and booking UX direction (proposed)

- Decision: redesign the public expert profile and the booking flow per
  [`expert-profile-booking-ux-spec.md`](./expert-profile-booking-ux-spec.md).
  - Layout: two columns (portrait and bio left, sticky service cards right),
    in the intro.co / old eleva-care-app direction but a clear step up.
  - New expert content: rich bio (ADR-023), social links (https only, host
    checked per network), credentials, and per-service "What's included",
    "What to expect" and "Example questions".
  - Trust: no stars, counts or badges until real data exists; post-session
    reviews are a later slice.
  - Booking flow keeps its steps but always shows them, with the exact date,
    time zone and cancellation deadline as a date in the summary.
- Slice 1 (data and API) adds migration 0059, the api-client schemas and the
  expert/public endpoints. Expert editing pages, the profile redesign and the
  booking flow pass follow as separate PRs.
- Slice 2 (expert editing) adds the expert Public profile page and a Details
  tab in the service editor.
  - Portraits go to the public Blob store under `expert/portrait/<userId>/`.
    The upload route and `PATCH /expert/profile` only accept the uploader's
    own folder, and a replaced portrait is deleted only from that folder. The
    account avatar (`user.image`) is never used as the public portrait.
  - Bio translation runs through `POST /ai/editor` and is saved as an
    `ai_draft` the expert reviews. Prompts name European Portuguese and
    Spanish from Spain.
- Out of scope (not shipped): session packs and monthly plans (a later phase
  once the founder sets commercial terms; nothing is built or shown), reviews.
- Owner: founder (review), engineering. Status: `proposed`. Next review:
  founder walkthrough once the profile redesign slice is on main.

### 2026-10-19: Brand v3 rollout — member and expert app slices (proposed)

- Decision: signed-in apps follow the web rollout, one surface per PR,
  checked locally against a Neon dev branch (`dev-local-v3-redesign`),
  never the production branch.
  - Member app (#192): Space home with the next session featured, sessions,
    booking detail with a manage aside, payments list, v3 `PageHeader`,
    `EmptyState` and `SettingsFieldset` (shared by every app's settings).
  - Expert app: practice dashboard (week stats, booking requests with
    accept/decline in place, next 14 days, shortcuts) and the services list.
    Expert copy now says "Services" instead of "Event Types".
  - `StatusPill`, `DateTile` and `bookingDateParts` live in `@eleva/ui`;
    public profile and explorer URL helpers live in `@eleva/config/env`.
  - Expert follow-up slices, each its own PR: schedule editor (#194),
    finance (#195), calendar week view (#196), integrations (#197),
    connected calendars (#198), member invoices (#199) and the service
    editor shell with a localized basics/policies form (#200). Layout and
    copy only; booking, Stripe, calendar OAuth and invoicing behaviour is
    unchanged, and `issueInvoice()` stays closed.
  - Bug fix (#195): the expert layout, setup and account billing read
    `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, which no env file defines, so
    Stripe embedded components never mounted. They now read the canonical
    `STRIPE_PUBLISHABLE_KEY` via `env()`. Finance no longer bounces experts
    without a Stripe account to setup; it offers payouts setup in place
    (or an "unavailable" notice when Stripe is not configured).
- Out of scope, follow-ups (not shipped):
  - Invoicing can only be configured during onboarding; there is no
    post-onboarding invoicing settings page yet.
  - The connected-calendar account cards and the invoices table were only
    checked in their empty states locally (no OAuth account or invoice rows
    on the dev branch).
  - Account, team, academy and admin apps are not restyled yet.
- Addendum 2026-10-20 (founder loopback, **unproven**): connected-calendar
  cards and the invoices table were reviewed **empty only** on the Neon
  dev branch — no Google/Microsoft OAuth row and no invoice rows; no
  Connect, save or payouts buttons were pressed. Local `.env.local` still
  targets the dev branch (switch back to production when signed-in app
  review finishes; dev branch deletion is a separate founder call).
  Expert setup/onboarding wizard v3 layout merged (#246) — layout and copy
  only; founder walkthrough **unproven**. Account app v3 polish in progress
  (`feat/account-brand-v3`: auth headings, workspace create shell, org
  `EmptyState`, card tokens). Next rollout: team, academy and admin.
  CodeRabbit CLI was ~0.7.6 vs 0.9.0 with ~3 reviews/h
  on the Hobby allowance, pacing merge batches — not a merge gate; Vercel
  Hobby deploy quota failures are likewise not merge gates.
  - The dashboard has no earnings stat: finance reads stay on the finance
    page until payouts are proven end to end.
- Owner: founder (review), engineering (rollout). Status: `proposed`.

### 2026-10-19: Brand v3 rollout — public web and email slices (proposed)

- Decision: brand v3 rolls out one surface per PR. Shipped as PRs (each
  still `proposed` until the founder reviews a preview deploy):
  - Web: home (#184, merged), docs blocks gallery (#190), about, history,
    expert, clinic and contact pages (#187), experts explorer and public
    profile with the `ExpertCard` block (#188), booking funnel (#189,
    visual only).
  - Email: v3 theme tokens, serif headings, pill buttons (#191).
- Copy honesty: "verified" claims are removed from the explorer and
  profile because there is no credential-verification schema. The official
  "independent, licensed experts" wording and the advisor list stay
  pending founder review.
- Out of scope, follow-ups (not shipped):
  - Authenticated apps: see the member and expert app slices entry above.
  - Email header logo: no public URL serves the logo PNG, so the header
    keeps the text wordmark.
  - Email copy: the footer says "active account" for guest bookings, and the
    member join hint shows an internal video-vendor compliance line.
  - Booking inputs lack accessible names (Field/FieldLabel association), and
    the header login `LinkButton` has a hydration warning.
  - Decide whether to keep the `VerifiedBadge` kit primitive.
- Owner: founder (review), engineering (rollout). Status: `proposed`.

### 2026-10-19: Brand v3 warm editorial (proposed)

- Decision: the founder chose a brand evolution (option B) for the premium
  redesign. `brand-book/v3/README.md` proposes warm sand surfaces (new
  `sand` scale), Fraunces display and headings in place of Lora, fluid display
  type steps, a 0.75rem base radius, warm-tinted shadows and motion tokens.
  All v2 colour scales stay unchanged, and every text pair passes WCAG AA
  (`v3/tokens.json`).
- The logo, wordmark and name are unchanged, and dark mode keeps the v2
  surfaces.
- Rollout: tokens merge to `main` with the kit. Vercel deploys are manual, so
  the founder reviews the v3 preview before any production deploy. Until then
  this stays `proposed`, not founder-approved.
- Owner: founder (approval), engineering (kit). Status: `proposed`.

### 2026-10-13: Remaining 2026 ELEVA FTs issued (18–90)

- Decision: Operator batch issued the remaining 2026 platform-fee FTs
  on the proven fluid path (previous-API header → line → `status: 1` →
  AT → v1 Recibo with `lines` → email). **73** documents: **FT ELEVA/18**
  (id 227) through **FT ELEVA/90** (id 299), each with matching
  `RC ELEVA/{n}`, AT `communication_status=success`, and email to the
  cliente mailbox. Two 2026-03-04 sessions were dated **2026-03-09**
  (series floor after ELEVA/17). Julio
  `py_3ULl0LK5Ap4Um3Sp18JmkZuB` session **2026-12-17** is deferred —
  no future-dated FT. `issueInvoice()` stays closed. No v1 FT POST.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: worksheet
  `~/Documents/eleva-2026-commission-report.html`, progress
  `~/Documents/eleva-2026-issue-progress.json`,
  `docs/eleva-v3/toconline-platform-fee-issuance-flow.md`
- Next review: issue Julio’s 2026-12-17 session on that day.

### 2026-10-13: Recibo closes every ELEVA FT (fluid live path)

- Decision: A finalized FT with no Recibo stays **red** in the TOC list
  (`status: 1`, `pending_total` unpaid). Green is settled AR
  (`status: 3`, `pending_total: 0`, `receipts_ids` set) — not AT or
  email. Live path is now one sequence: previous-API FT header → line →
  `status: 1` → AT → **v1 Recibo with `lines`** (RC ELEVA series 303,
  DDA, `receivable_type: Document`, `received_value` = gross) → email
  the FT. v1 **FT** POST stays banned. `issueInvoice()` stays closed.
  Catch-up 2026-10-13: **RC ELEVA/16** id 126 settled FT 225;
  **RC ELEVA/17** id 127 settled FT 226.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: `docs/eleva-v3/toconline-platform-fee-issuance-flow.md`
- Next review: Julio 2026-12-17 session still deferred.

### 2026-10-13: FT ELEVA/17 issued to Raquel (cliente 21)

- Decision: The charge skipped yesterday for missing NIF,
  `ch_3T42zSK5Ap4Um3Sp0dNJkBPv`, is now **FT ELEVA/17** (TOC id 226,
  line 227, date 2026-03-09 session day, €10,50 = 8,54 + 1,96 IVA).
  Settled **RC ELEVA/17** (id 127). Previous-API live path: header →
  line → `status: 1` → AT PATCH `communication_status=success` → Recibo
  → email to the cliente's invoice mailbox. Cliente **21**. Do not
  re-issue. `issueInvoice()` stays closed. Raquel’s second 2026 charge
  (`ch_3TzD4PK5Ap4Um3Sp1jBivgx9`, session 2026-08-17) is still unissued.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: worksheet
  `~/Documents/eleva-2026-commission-report.html`, sidecar
  `~/Documents/eleva-2026-toc-raquel-ch_3T42zS.json`
- Next review: remaining ELEVA FTs still unissued.

### 2026-10-13: Madalena is a founder-confirmed individual Cliente

- Decision: A founder-confirmed personal NIF (checksum valid, natural
  person; value kept in the restricted invoicing sidecar, not here) is
  now live TOConline Cliente **23**, Patricia-style (short
  `business_name`, Identity legal name on the fiscal card, street on
  `main_address` 155, invoice mailbox on related `email_addresses` 107
  from the expert's Connect account). Same digits as the earlier
  Checkout guest/payer tax ID field — founder confirmation is now the
  expert invoicing source of truth; do not treat Checkout
  `tax_id_collection` as expert NIF in general. Reuse id 23; do not
  create a duplicate. No FTs issued in this slice.
  `issueInvoice()` stays closed. 2026 worksheet Clientes: Patricia 17,
  Bee 18, Raquel 21, Jessica 22, Madalena 23.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: worksheet
  `~/Documents/eleva-2026-commission-report.html`, sidecar
  `~/Documents/eleva-2026-toconline-customers.json`
- Next review: remaining ELEVA FTs still unissued.

### 2026-10-13: Paid bookings charge via Checkout Sessions Elements

- Decision: Charge paid bookings with Stripe Checkout Sessions
  (`mode: payment`, `ui_mode: elements`) so Adaptive Pricing, automatic
  tax, promo codes, tax ID, and billing address stay on Stripe objects.
  Confirm still happens on `payment_intent.succeeded`.
  `checkout.session.completed` only enriches Customer / tax / address /
  discount / CS ids. Instant Book vs Request stays in `flipPaidBooking`.
  Amount matching, application fee, and Instant Book decline/expiry
  refunds use the **charged** total (`session.amount_total` /
  PaymentIntent amount), not the reservation list price when a promo
  applied. Signed-in members keep the member-or-guest bookability gate
  (not forced through `funnel.guest`). Schema `0058` and the helper are
  additive; the live pay path flips in a follow-up.
- Amendment 2026-10-29 (founder + legal review, server slice). **Supersedes** the original
  entry's Adaptive Pricing, automatic tax, Stripe invoice and "fee on the charged total" points
  above; where they conflict, this amendment wins:
  - **No `automatic_tax`, no `invoice_creation`, no `tax_behavior`.** Eleva intermediates a
    healthcare service the expert sells and invoices from certified software (Tier 2). A Stripe
    invoice from Eleva's account, or Stripe Tax computing VAT on the session, would present Eleva as
    the seller and could charge VAT on a CIVA art. 9 exempt service.
  - **No Adaptive Pricing** for the EUR-only launch (D-02), so the PaymentIntent amount is always the
    EUR session total.
  - **Promotion codes are Eleva-funded** (founder 2026-10-29). Commission and the expert transfer
    use the list price (`amount_cents + discount_cents`); `booking_payments.amount_cents` becomes
    what the member paid, which bounds refunds. When the expert's share exceeds the charge, the
    transfer omits `source_transaction` and is funded from Eleva's balance.
  - **Promotion codes are validated server-side**, never `allow_promotion_codes` (which accepts
    any active code in the account, subscription coupons included). A code applies to bookings
    only when the Stripe promotion code or its coupon has `metadata.eleva_scope = booking`, the
    coupon is valid, not 100% off (a zero-total session cannot confirm) and EUR when amount-off.
    A different code expires the open session and creates a new one (`422 PROMO_INVALID`
    otherwise). **Operator rule:** create booking codes in Stripe with
    `metadata.eleva_scope=booking`.
  - Session expiry is the reservation's creation + 60 min (Stripe needs 30 min-24 h from the
    session's own creation); the hold-expiry sweep closes it far earlier.
  - Confirm accepts a discounted intent only when the session subtotal is the list price and the
    intent amount is the session total. The member's NIF, business name and billing address are
    copied from the session.
  - `POST /payments/checkout-session` is live; the public confirm accepts `checkoutSessionId`
    after a token + bound-session check (no Stripe call before authorization). The hold-expiry
    sweep reads the session and expires it when nobody started paying.
  - **No Stripe tax ID collection.** The member's NIF stays on Eleva's funnel field (stored as
    `bookings.buyer_tax_id` for the expert's invoice). Stripe's tax ID UI is business-oriented
    (requires a business name, validates VAT numbers against VIES) and a private member's NIF is
    not a VAT number. Confirm still copies a tax ID if a session ever carries one. This replaces
    the earlier preference to collect the member's NIF through Stripe `tax_id_collection`.
  - Accountant to confirm the bookkeeping of an Eleva-funded discount (third-party-funded
    voucher on the expert's invoice; marketing cost for Eleva).
  - **Two payment surfaces, one per caller (2026-10-29).** The browser funnel uses Checkout
    Sessions (#283). `POST /payments/intent` stays as the **API-only** path for agents and M2M
    callers, the daily booking probe and the API-level smokes (request-to-book, cancellation
    refunds), which cannot run Stripe Elements; it has no promotion codes. A hold can only ever
    have one of the two (`unavailable` otherwise).
- Owner: engineering
- Status: `active`
- Related: Phase 04.2 payments, Instant Book 2026-10-13, Stripe Checkout
- Next review: before launch, with the first live (non-test) Stripe run.

### 2026-10-13: Instant Book vs Request to book (Airbnb-style)

- Decision: Keep `event_types.requires_approval` (default false = Instant
  Book). Snapshot onto the reservation and booking. Request mode parks
  after pay/free confirm in `awaiting_confirmation` — no session, guest
  activation, `booking.confirmed`, or Connect transfer until the expert
  accepts. Response window is 24 hours or session start if sooner
  (`approvalDeadlineAt`). Capture payment now; decline, expiry, or member
  cancel of a pending request refunds 100% and frees the slot.
  Cancellation policy applies only after confirmed. Transfer is blocked
  with `booking_not_confirmed`. Out of v1: guest requirements, pre-booking
  questions, approve first N, per-mode/date, search ranking, expert cancel
  of a confirmed booking.
- 2026-10-20 addendum (AUD-046): Instant Book offers may set
  `instant_book_lead_minutes` (presets 2/12/24/48 h, max 7 days). A slot
  that starts sooner than that is snapshotted as Request to book;
  `slotRequiresApproval()` in `@eleva/config/booking-settings` decides for
  both reserve and the funnel copy.
- Owner: engineering
- Status: `active`
- Related: Phase 10.1 booking settings, cancellation-policy snapshot pattern
- Next review: after expert calendar Accept/Decline is in use.

### 2026-10-13: Session documents use the private Blob store (10.1)

- Decision: Booking documents persist in `session_documents` with
  envelope-encrypted filename metadata and bytes in the **private**
  Vercel Blob store (`BLOB_PRIVATE_READ_WRITE_TOKEN`). Pathname prefix
  is `records/<expertOrgId>/<memberUserId>/<actorUserId>/` (guest
  bookings use `guest-<bookingId>`). Client upload mints a token via
  `POST /sessions/{bookingId}/documents/upload-token`; metadata is
  committed with JSON `POST .../documents` (not form-data). Download is
  a 15-minute Eleva grant, audited, streamed by the API — never a raw
  private Blob URL. D-11: uploader-only writes/deletes (expert or
  member; member uploads are always `scope=shared`); author and
  assigned-expert reads; member reads `scope=shared` only. Clinic-shared
  read is compiled but inactive (`clinic_shared_records` default off,
  member opt-out honoured, `scope=shared` only). Member-account erasure
  deletes member-uploaded and shared documents (Blob then row) and
  clears `member_user_id` on remaining expert-only files (D-12).
  Cloud recording/S3 stays 16.8.
- Owner: engineering
- Status: `active`
- Related: Phase 10.1, D-07, D-11, ADR-009
- Next review: DPO re-sign before production clinical records.

### 2026-10-12: EU-first; session records open on standard Daily

- Decision: Eleva is **EU-first**. **D-07 stays deferred.** Product stays
  **standard Daily, recording off**, with no `sessions.eleva.care` CNAME. Phase **10.1** may store encrypted session artifacts on the
  member record for that booking: (1) member intake / pre-agenda from the
  booking form, (2) expert in-call notes that must not be lost on
  refresh or leave, (3) a **live** Daily transcript (raw) and later an AI
  summary draft, (4) an unpublished **internal report** the expert writes
  for themselves (notes, suggestions, recommendations) — never member-
  visible; distinct from Phase 10.2 published `report`. This is **not** Phase 16.8 cloud recording or the D-08
  S3 landing zone. Live transcript uses Daily `startTranscription` /
  `transcription-message` (Deepgram), with `enable_recording: false`.
  D-11 is a **working pre-launch** decision (author-only reads now;
  clinic share stays Phase 11). DPO/legal re-sign before production PHI.
  AI summary stays fail-closed until a zero-retention model is on
  `APPROVED_MODELS` (ADR-009).
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: D-07, D-08, D-11, ADR-009, Phase 10.1, 16.8
- Next review: DPO re-sign before production clinical records.

### 2026-10-12: Local Eleva two-browser join PASS

- Decision: Local Eleva join is **PASS** (Chrome signed-in expert +
  Safari unsigned guest `/join/{id}?g=`, same private room, live chat).
  That is **not** the Phase 09 staging exit gate. Staging Daily webhook
  subscribe (`meeting.started`/`ended` → `sessions.status`) remains
  leftover.
- Owner: engineering
- Status: `active`
- Related: Phase 09.7, spike `09-daily-account.md`
- Next review: staging webhook + staging two-browser.

### 2026-10-12: ELEVA/16 AT Comunicação failed — Finanças password invalid

- Decision: Founder asked to Comunicar FT ELEVA/16. Proven method is
  `PATCH /api/send_document_at_webservice` with
  `document_type: sales_document` (POST is 404). Omitting Finanças
  credentials uses TOC’s stored sujeito-passivo password. AT rejected it:
  `A palavra-chave do sujeito passivo não é válida`. Document 225 is
  `communication_status=error` (`communication_code_source=webservice`).
  FT stays issued and emailed; it is **not** communicated. Retry only
  after the Portal das Finanças password is updated in TOC or supplied as
  gitignored `TOCONLINE_AT_USERNAME` / `TOCONLINE_AT_PASSWORD` (API wants
  password base64). Do not invent the password. `issueInvoice()` stays
  closed.
- Owner: founder (Rodrigo Barona)
- Status: `needs-review`
- Related: FT ELEVA/16, issuance-flow SSOT
- Next review: retry PATCH after password refresh.

### 2026-10-12: v3 TOC issuer = previous API, no review, AT then email

- Decision: Live path for Eleva v3 Tier 1 FTs is the **previous
  JSON:API**, not v1 auto-finalize. Product does **not** queue rascunhos
  for founder review. One workflow: header (`status: 0` internal only) →
  line → immediately `PATCH status: 1` → Comunicar AT → email.
  Operator ELEVA/16 paused for learning; that pause is not UX. Series
  prefix **`ELEVA`** (`FT ELEVA/{n}`). AT API still unproven (needs
  encrypted Portal das Finanças credentials). `issueInvoice()` stays
  closed until remaining fiscal params + those credentials. SSOT:
  `docs/eleva-v3/toconline-platform-fee-issuance-flow.md`.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: ADR-013, phase 07, `.cursor/rules/toconline-integration.mdc`
- Next review: first automated previous-API issue after the gate opens.

### 2026-10-12: FT ELEVA/16 finalized and emailed to Patricia

- Decision: After founder review of draft 225, previous-API
  `PATCH status: 1` finalized it as **FT ELEVA/16** (date 2026-03-06,
  €10,50, cliente 17, worksheet charge id on file). Internal rascunho
  notes were cleared so they do not print. Email
  `PATCH /api/email/document/225` returned `success: true` to the
  cliente-17 mailbox. AT `communication_status` is still
  **unsent** — API Comunicação needs Portal das Finanças credentials
  (not in env; operator-gated). Comunicar in TOC UI. Do not re-issue.
  `issueInvoice()` stays closed.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: 2026 commission worksheet card for this session
- Next review: founder confirms inbox + AT communication in TOC.

### 2026-10-12: Next Patricia FT saved as TOConline draft 225

- Decision: Chronological next Stripe charge is Raquel
  (worksheet charge id on file) — skipped, no NIF/cliente. Next ready
  Patricia charge is the 2026-02-27 payment (paid 2026-02-27,
  session **2026-03-06**, commission €10,50). Created as previous-API
  draft only: `POST /api/commercial_sales_documents` id **225**,
  `status: 0`, `document_no` null (ELEVA number not consumed),
  `communication_status=unsent`, not emailed. Cliente 17, tax NOR 23%
  id 1, service item 5, VAT-inclusive 8,54 + 1,96. Do **not** POST v1
  (auto-finalizes). **Superseded the same day:** founder approved;
  finalized as FT ELEVA/16 and emailed.
- Owner: founder (Rodrigo Barona)
- Status: `superseded`
- Related: 2026 commission worksheet card for this session
- Next review: n/a — see FT ELEVA/16 entry.

### 2026-10-12: TOConline invoice email is related email_addresses, not attributes.email

- Decision: Cliente **17** (Patricia) and **18** (the Bee company)
  have empty `customers.attributes.email`. The mailbox
  is on JSON:API `relationships.main_email_address` /
  `email_addresses` (Patricia id 62 primary; Bee id 63 primary).
  GET with `include=email_addresses,main_email_address`.
  `PATCH /api/email/document` `to_email` should use those addresses.
  Do not treat a null attribute as “no email on the cliente”.
  `issueInvoice()` stays closed.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: TOConline “Clientes, Morada e E-mail”, worksheet fiscal cards
- Next review: first remaining FT email send using these mailboxes.

### 2026-10-12: Remaining ELEVA FT date = session day

- Decision: For unissued commission FTs, TOConline `date` (data de
  emissão) is the **session day** (meeting start, Lisbon calendar date),
  not the day the operator types the FT and not the Stripe `created`
  timestamp. That keeps the ELEVA series in session order (Airbnb-style
  invoice date = reservation day). Pack purchases use the pack-acquired
  day. FT ELEVA/1–15 already issued on 2026-02-23 stay locked — do not
  re-issue to backdate. IVA period follows document date; confirm with
  the accountant if a closed period would be hit. `issueInvoice()` stays
  closed.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: D-03, worksheet invoice-date field, payments-payouts-spec
  line item `date`
- Next review: first remaining Patricia FT (session 2026-02-27) if typed
  with that date.

### 2026-10-12: Existing ELEVA FTs mapped to 2026 Stripe charges

- Decision: GET-only `filter[customer_id]` on sales documents. Patricia
  (cliente 17) already has **FT ELEVA/1–13** (issued 2026-02-23,
  €10,50 each, AT `communication_status=success`). All 13 map to 2026
  destination charges via the PaymentIntent stem in the line;
  ELEVA/5 had a placeholder PI id and was
  matched by session 2026-01-29 15:00 UTC + amount. Bee (cliente 18)
  has **FT ELEVA/14–15** for **2025** sessions (€13,50 / €11,25) — not
  among Julio’s four 2026 worksheet charges. Do not re-issue any of
  these 15. `issueInvoice()` stays closed.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: worksheet
  `~/Documents/eleva-2026-commission-report.html`,
  `~/Documents/eleva-2026-toconline-ft-map.json`
- Next review: remaining 66 Patricia + 4 Julio 2026 FTs still unissued.

### 2026-10-12: TOConline Clientes ids for 2026 ELEVA-FEE worksheets

- Decision: Live `GET /api/customers` on Eleva’s TOConline company
  (no FT POST) found the two clientes already created for commission
  FTs. Reuse these ids; do not create a second customer per expert.
  - Patrícia / personal NIF on file → TOConline `customer_id` **17**,
    business name shorter than the Identity legal name. Stripe Connect
    account id is in `internal_observations`.
  - Julio’s company / company NIF on file → TOConline `customer_id` **18**,
    company business name, contact name Julio. Stripe Connect
    account id is in `internal_observations`.
    Raquel, Jessica, and Madalena are not in Clientes yet. `issueInvoice()`
    stays closed.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: D-03, worksheet
  `~/Documents/eleva-2026-commission-report.html`, sidecar
  `~/Documents/eleva-2026-toconline-customers.json`
- Next review: when remaining expert NIFs exist and those clientes are
  created; snapshot `customer_id` onto `platform_fee_invoices` in 07.3.

### 2026-10-12: Commission FT description is platform service fee + member, not Stripe id

- Decision: The Eleva commission line is a **platform service fee**
  (same role as Airbnb’s “taxas pela utilização da plataforma online”),
  not the clinical session itself. Experts do not know Stripe
  `ch_` / `py_` ids; they know the member. Manual 2026 ELEVA-FEE
  worksheets (and future `issuePlatformFeeInvoice`) use Portuguese
  copy with **minimised PII**: first given name in full, later name
  tokens as `{initial}***` (particles `da`/`de`/`do` kept), email
  local-part truncated to 2 characters + `***@domain`. Example:
  `Taxa de serviço da plataforma Eleva relativa à sessão com Inês G*** S*** (in***@hotmail.com) efetuada no dia 2026-01-21`
  (packs: pack / adquirido). Source remains charge
  `metadata.meeting`; the FT must not reprint the full name or
  mailbox. Stripe payment id stays `external_reference` only.
  Airbnb’s sample 0% reverse-charge IVA is **not** Eleva’s D-03 23%
  working example. `issueInvoice()` stays closed.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: D-03, `payments-payouts-spec.md` line item,
  `07-invoicing-toconline.md` Tier 1 description
- Next review: when live FT POST opens; confirm TOConline line-length
  and whether accountant prefers dropping email entirely.

### 2026-10-12: Platform commission FT customer is invoicing entity, not Identity

- Decision: Stripe Identity / Connect KYC identifies the **natural
  person**. The TOConline customer on Eleva commission FTs
  (`customer_business_name`, `customer_tax_registration_number`,
  address) is the **invoicing entity** the expert taxes under — either
  a personal NIF (ENI / natural person, typically 1–3…) or a company
  denomination + NIF (Unipessoal Lda and similar, typically 5…). An
  expert can have **both** on file; only one is the default FT
  customer. Julio is the Identity person;
  commission invoices go to **the Bee company** /
  company NIF and registered address on file — not his personal NIF.
  v3 still has a single
  `expert_profiles.nif` and does **not** yet store personal vs company
  identities (unbuilt). Manual 2026 ELEVA-FEE worksheets follow this
  split; `issueInvoice()` stays closed.
- Owner: founder (Rodrigo Barona)
- Status: `active`
- Related: D-03, `payments-payouts-spec.md` recipient
  (“professional legal name or denomination”), ADR-013,
  `expert_profiles.nif`,
  [`execution-plan/phases/07-invoicing-toconline.md`](./execution-plan/phases/07-invoicing-toconline.md)
  PR 07.3
- Next review: when PR 07.3 (expert billing profile + invoice mailbox)
  ships; do not treat the single `expert_profiles.nif` as this model.

### 2026-10-08: Guest confirm sends one booking mail; magic-link only on sign-in

- Decision: After a guest books, `guest-activation` still provisions an
  unverified Better Auth user, a personal Space, `memberUserId`, and
  re-keys consents. It does **not** send Better Auth's "Sign in to Eleva
  Care" magic-link email. Join stays on the confirmation mail (grant +
  `.ics`). Optional account creation is a durable
  `{GATEWAY}/signup?claim=1&name=&email=`
  CTA on member/guest `booking.confirmed` only — never a magic token in
  that mail (tokens expire in minutes; people keep confirmation emails
  for weeks). Magic-link is sent only when the member asks to sign in
  (`/login`, `/signup`, or `POST /auth/sign-in/magic-link`).
- Owner: engineering
- Status: `active`
- Related: Phase 09 guest join grant, thank-you UX
- Next review: after guest book → inbox (one mail) + thank-you CTA check.

### 2026-10-08: Guest join via signed Eleva grant in email and ICS

- Decision: Members can book without an account, so confirmation and
  1h-reminder emails (and ICS `URL`/`LOCATION`) mint a signed Eleva join
  grant at `/join/{bookingId}?g=`. The grant is HS256 (HKDF from
  `BETTER_AUTH_SECRET`), purpose `session-join`, role-bound
  (`member`|`expert`), exp = `endsAt + 30m`. Possession of a valid grant
  joins that role and ignores any session cookie. Guest bookings with no
  `memberUserId` mint Daily as `guest:{bookingId}` (audit actor null);
  never map `guestEmail` onto an existing account. A leaked grant can
  evict the real participant (`enforce_unique_user_ids`, last-join-wins);
  grants are bearer secrets. Daily meeting tokens
  stay in the POST JSON body only — never in URLs. In-app session CTAs
  stay cookie-based. Public grant POST uses BotID + `RATE_LIMITS.public`.
  Gateway first-segment `join` is reserved. Out of scope: overtime UI,
  Phase 10 notes, recording/transcripts, `sessions.eleva.care` CNAME.
- Owner: engineering
- Status: `active`
- Related: Phase 09, scheduling-booking-spec sessions section
- Next review: after local two-browser grant join.

### 2026-10-08: 09.0 standard Daily live probe PASS; Eleva join leftover

- Decision: The 09.0 account probe is **PASS** on standard Daily
  (`elevacare.daily.co`, recording off). Evidence: REST
  `POST /rooms` for `eleva-97fc22a0-583d-424a-9dc7-c7742167192f`, paid
  quota 100k rooms, two browsers on the Daily Prebuilt mint URL, Daily
  session analytics Ended (2 participants, 8 min). Room contract now
  includes `enforce_unique_user_ids`. `DAILY_WEBHOOK_SECRET` is on Vercel
  `elevacare-api` (2026-10-08); Daily `GET /webhooks` is still empty until
  `elevacare-api` is redeployed and the staging webhook is created. Do
  **not** stamp the Phase 09 exit gate: Eleva join pages
  (`/expert/sessions/{id}/join` + `/{org}/sessions/{id}/join`) remain
  leftover. Do not
  delete the probe until the founder says so. Overtime / “coming to the
  end” warning is agreed, not built. D-07 stays deferred.
- Owner: engineering
- Status: `active`
- Related: ADR-018, spike `09-daily-account.md`, Phase 09
- Next review: after staging webhook + Eleva two-browser join.

### 2026-10-08: Phase 09 engineering closed on standard Daily, exit gate unproven

- Decision: Phase 09 slices 09.1–09.6.3 are on main (PRs #163–#170 plus this
  exit-gate stamp). Product is **standard Daily, recording off**.
  Join Permissions-Policy is on `/sessions/.../join`. Meeting-token JWTs are
  redacted in observability and blocked by `pnpm check:no-phi-logs`. Do **not**
  stamp the phase exit gate as proven: the 09.0 Daily Prebuilt probe is
  PASS (see the 2026-10-08 addendum), Eleva two-browser join is still an
  operator leftover, and the
  delayed `ended + 2 min` `finalizeAttendance` job was never built (attendance
  SSOT remains `meeting.ended` plus the join-window sweep). D-07 stays
  deferred.
- Owner: engineering
- Status: `active`
- Related: ADR-018, spike `09-daily-account.md`, Phase 09.6
- Next review: after the first live room and a two-browser staging call.

### 2026-10-08: Daily webhook processed_at commits with the session write

- Decision: Phase 09.6.3b locks `daily_webhook_events` `FOR UPDATE` inside the
  same `withPlatformAudit` transaction as the session status/history write and
  stamps `processed_at` there. Insert-on-conflict still claims the event id so
  Daily retries can resume after a crash; a second apply that finds
  `processed_at` already set returns `{ status: "duplicate" }` without a second
  `ctx.emit`. Ignore paths (missing room, unknown room, session gone) still
  mark processed outside the session write because they do not mutate
  `sessions`.
- Owner: engineering
- Status: `active`
- Related: ADR-018, 2026-10-07 attendance SSOT, Phase 09.6
- Next review: if Daily delivers concurrent retries faster than the lock wait.

### 2026-10-08: Eject a revoked participant before shrinking Daily room capacity

- Decision: Phase 09.6.3a ejects+bans the revoked user, then updates
  `max_participants`. Shrinking the room first can leave a still-present
  revoked participant occupying the last slot. A retryable Daily eject
  failure does not shrink the room; `video-eject-retry` finishes eject
  then repairs capacity.
- Owner: engineering
- Status: `active`
- Related: ADR-018, two-phase revoke in Phase 09 Scope
- Next review: if Daily exposes a single eject+update room API.

### 2026-10-08: Attendance fallback after the join window closes when Daily is silent

- Superseded in part by 2026-11-11 "A session stays joinable; only a
  meeting that happened ends early".

- Decision: Phase 09.6.1 adds QStash `POST /workflows/video-attendance-sweep`
  (`*/15 * * * *`). Sessions still `scheduled`/`live`/`room_unresolved` with
  null `attendance` whose Eleva join window has closed (`endsAt + 30m`,
  `JOIN_TRAIL_MS`) are finalized from participant history (empty history →
  `nobody` / `no_show`). The phase prompt said `end_at + 15 min`; that would
  410 a still-open join. Fallback waits for the same trail as join/token
  `exp`. `meeting.ended` remains the happy path (09.3). Late participant
  events may still flip `no_show → ended`. Never flip `ended` back to
  `no_show`. No-show policy (refund/keep) stays out of Phase 09. The delayed
  `ended + 2 min` `finalizeAttendance` job is still not this slice.
- Owner: engineering
- Status: `active`
- Related: 2026-10-07 attendance SSOT, ADR-018, Phase 09.6
- Next review: if Daily webhooks prove reliable enough to drop the sweep.

### 2026-10-08: Payment-fail and full refund before startAt cancel the session

- Decision: Phase 09.5 cancels `sessions.status` and deletes the Daily room
  when `payment.failed` or a **full** `refund.succeeded` occurs **before**
  `startAt` (compared using the Stripe event time, not delivery time). Partial
  refunds and the same events after `startAt` leave the session intact. The
  room sweep does not recreate a room for a cancelled session. Booking
  `cancelled` still deletes the room.
- Owner: engineering
- Status: `active`
- Related: ADR-018, `scheduling-booking-spec.md`, Phase 09.5
- Next review: if room-name or recording rules change; this payment↔session
  rule stays.

### 2026-10-07: Session attendance finalizes on meeting.ended, then corrects

- Superseded in part by 2026-11-11 "A session stays joinable; only a
  meeting that happened ends early".

- Decision: Phase 09.3 writes `attendance` and `ended|no_show` on
  `meeting.ended` instead of scheduling `finalizeAttendance` at `ended + 2 min`.
  Late `participant.joined` / `participant.left` events still append history and
  may flip `no_show → ended` (`session.attendance_corrected`). They never flip
  `ended` back to `no_show`. No-show **policy** (refund/keep) stays out of
  Phase 09. Follow-ups (not this PR): QStash `finalizeAttendance` at
  `ended + 2 min`, and the `end_at + 15 min` fallback sweep when Daily sent
  nothing. Those land with 09.6 evidence.
- Owner: engineering. Status: `active`.
- Reference: [`execution-plan/phases/09-video-daily.md`](./execution-plan/phases/09-video-daily.md),
  [ADR-018](./adrs/ADR-018-daily-video-only.md)

### 2026-10-07: Founder defers D-07; Phase 09 opens on standard Daily

- Decision: the founder will show the running product to accounting and legal.
  Phase 09 engineering may proceed on a **standard Daily** domain with
  recording off. D-07 is **deferred**, not signed. Never claim that D-07
  closed.
- This waiver unblocks Phase 09 **video engineering only**. It does **not** name
  FT POST, Comunicação, or `invoice.issued`. Those stay closed.
  `issueInvoice()` stays unconditionally closed. D-06, D-12 and Twilio IE1 stay
  open. Legal and trust pages stay draft-bannered.
- Production go-live that processes PHI on Daily still needs a later founder +
  DPO decision (D-07). Until then, rooms use deterministic names
  (`eleva-{bookingId}`).
- Owner: founder. Status: `active`.
- Reference: [`spikes/09-daily-account.md`](./spikes/09-daily-account.md),
  [`audits/2026-10-phase-09-readiness.md`](./audits/2026-10-phase-09-readiness.md),
  [ADR-018](./adrs/ADR-018-daily-video-only.md)

### 2026-10-07: Leftovers stay TODOs, not demo or Phase 09 blockers

- Decision: the founder will show the running product to accounting, legal
  and other stakeholders with honest notes. Staging W3, live pay→transfer→payout,
  D-06/D-12, tax issuance, Twilio IE1, the Daily account probe, and waived 04B
  UX are **TODOs**. They do **not** block Phase 09 engineering or a demo.
- Still closed by design (not TODOs to “just finish”): `issueInvoice()`,
  FT POST / Comunicação / `invoice.issued`, production PHI-video without D-07,
  expert cancel / no-show / custom policies.
- Owner: founder. Status: `active`.
- Reference: [`audits/2026-10-phase-09-readiness.md`](./audits/2026-10-phase-09-readiness.md)
  “Stakeholder leftovers”.

### 2026-10-07: Phases 01–08 production pass closeout

- Decision: the production pass (audit fixes, brand v2, UX inventory, evidence) is closed on
  `main`. Phase 09 video engineering later opened the same day under the
  standard-Daily waiver above; tax/issuance gates stayed closed. D-07 remains
  deferred (not signed). FT POST / Comunicação / `invoice.issued`, D-06,
  D-12 and Twilio IE1 stay open; the Phase 04B waiver stays waived/unproven.
- Evidence is loopback only (never Production): auth, member, member:stripe, cancellation
  smoke, phase06, axe a11y and Lighthouse pass. Staging W3 smokes and staging Stripe
  test-mode payouts were not run.
- AUD-025 (cancel/reschedule never freed paid slots) was found during the member e2e run
  and fixed in #154 with migration `0050`. Operator: run migrations `0049` and `0050` on
  staging, then production, before the next `apps/api` deploy.
- Follow-ups recorded, not shipped: dark mode on `apps/web` (light-only today), UX-009
  inline field errors, the 3 Phase 04B builder fixtures that need an expert session.
- Owner: engineering (code), operator (migrations, staging evidence). Status: `active`.
- Reference: [`audits/2026-10-phase-09-readiness.md`](./audits/2026-10-phase-09-readiness.md),
  [`audits/2026-09-phases-01-08-audit.md`](./audits/2026-09-phases-01-08-audit.md),
  [`audits/2026-10-ux-inventory.md`](./audits/2026-10-ux-inventory.md)

### 2026-10-06: BotID rollout is staged, production stays off (AUD-017)

- Decision: BotID is installed but gated by `BOTID_MODE` (`off` by default,
  then `monitor`, then `enforce`). Enforcement applies only to the booking
  funnel routes (reserve, confirm, payment intent); other routes that call
  `checkBot()` are also called server-to-server and stay monitor-only. In
  enforce mode a failed check counts as a bot.
- `extraAllowedHosts` alone cannot fix the cross-origin funnel: the BotID
  client (1.5.11) never signs cross-origin requests. The funnel therefore
  moves to a flagged same-origin `/api/*` rewrite on the gateway.
- Promotion gate (founder, 2026-10-06): staging must show two networks give
  two different rate-limit keys, the key matches Vercel's forwarded client IP,
  and BotID blocks a scripted request while real bookings pass. Runbook:
  `operator-tasks/botid-staging-validation.md`. Production stays `off` until
  then.
- Owner: engineering (code), operator (staging evidence). Status: `active`.

### 2026-10-06: Staff refunds above the dual-control threshold fail closed (AUD-022)

- Decision: a human staff refund acting for the platform above
  `ADMIN_DUAL_CONTROL_REFUND_CENTS` (200 EUR) returns `409 DUAL_CONTROL_REQUIRED`.
  The second-approver flow (`admin_action_requests`) is Phase 12, so until it ships
  there is no way to approve these refunds in-product. The automated cancellation
  refund sweep (no actor) and expert refunds in their own org are not gated.
- Members now see their expert invoice status (and number once issued) on the session
  detail. `issueInvoice()` stays closed, so rows read "Being prepared" until issuance
  opens.
- The AUD-022 "team app has no notifications page" item was stale: `/[orgSlug]/admin/notifications`
  shipped in #89. The Moloni adapter stays a disabled stub (backlog).
- Owner: engineering. Status: `active`. Revisit when Phase 12 dual control lands.

### 2026-10-06: Brand v2 evolution board approved

- Decision: the founder approved `brand-book/v2/README.md` as proposed. Teal
  `#006D77` (teal-700) and coral `#E29578` (coral-400) stay exact and anchor
  11-step OKLCH scales. `--secondary` becomes soft coral (coral-100 fill,
  coral-800 text). Product-app page titles (h1) use Lora; all other UI uses
  DM Sans, with IBM Plex Mono for data.
- Brand evolution, not a rebrand: logo, wordmark and name are unchanged. The
  only logo change is vectorising the PNG mark.
- Next: the kit PR maps these tokens into `@eleva/ui/globals.css`.
- Owner: founder (approval), engineering (kit). Status: `active`.

### 2026-10-06: Quiet hours silence non-urgent SMS (AUD-004)

- Decision: `sendNotification` reads the member's stored quiet hours and
  evaluates them in the stored timezone (UTC when missing or invalid). Inside
  the window, non-urgent kinds skip the SMS channel; email and in-app still
  deliver immediately, as the notifications spec requires. Urgent kinds
  (`booking.reminder_1h`, `payment.failed`) bypass quiet hours. Windows may
  wrap midnight; an equal start and end means no window.
- Pulled forward from Phase 13 at the founder's request (production pass,
  2026-10). Implements AUD-004 in
  `audits/2026-09-phases-01-08-audit.md` and the quiet-hours rule in
  `notifications-spec.md` (preferences section).
- Out of scope (follow-up): deferring the skipped SMS to the end of the
  window. Today it is skipped, not queued; the email and in-app copies are
  the record. Push does not exist yet.
- Owner: engineering. Status: `active`.

### 2026-09-26: Per-service cancellation policies (D-06 refund rules)

- Decision: each service (event type) carries one of three Airbnb-style
  presets. The member's refund is a percentage of what they paid, and the
  expert's payout and Eleva's commission shrink in proportion (no separate
  fee split).
  - **Flexible** (default): 100% until 24 h before the session, then 0%.
  - **Moderate**: 100% until 48 h before, 50% from 48 h to 24 h, then 0%.
  - **Strict**: 100% until 7 days before, 50% from 7 days to 48 h, then 0%.
  - A cancel exactly on a boundary gets the higher refund (at exactly 48 h,
    Moderate refunds 100%).
  - **Grace period:** 100% for 24 h after booking, as long as the session is
    at least 48 h away.
  - **Always 100%:** expert cancel, account deletion, hold expiry and staff
    override. Expert cancel does not exist in code yet; when it lands it must
    refund in full. (Built 2026-11-11, refunding in full: see "An expert can
    cancel a confirmed session; the member is refunded in full".)
- Mechanics: the booking snapshots the policy and `cancellation_policy_version`
  at booking time, taken from the hold, which records the policy shown to the
  member before payment (same transaction as the funnel consents). A later
  change by the expert never affects existing bookings, and a reserve that
  sends a stale policy gets `409 POLICY_CHANGED`. Member cancel stores the
  refund target in `booking_payments.refund_due_cents`; the refund sweep
  refunds only that amount, and a partial refund before the transfer reduces
  the payout. The member can cancel any time before the session starts and
  sees the quote first (`GET /me/bookings/{id}/cancellation-quote`).
  Reschedule is allowed only while a cancel would still get a full refund.
- Owner: founder (product owner, working pre-launch)
- Status: active — working pre-launch. This fills in the cancellation-window
  part of D-06. It is **not** a finance/legal production sign-off, and it does
  not change the dispute or no-show parts of D-06.
- Review date: with the D-06 finance + legal re-sign before production.
- Reference: [`payments-payouts-spec.md`](./payments-payouts-spec.md) "Refunds",
  [`scheduling-booking-spec.md`](./scheduling-booking-spec.md) "Cancellation Rules",
  `packages/config/src/cancellation-policy.ts`
- **Out of scope (follow-ups):**
  - Expert-initiated cancel (always a 100% refund to the member; an expert penalty
    may apply later). No expert cancel path exists yet. (Built 2026-11-11;
    no expert penalty.)
  - No-show policy (Phase 09 records attendance; D-06 then decides refund / keep /
    partial).
  - Discounted non-refundable option and custom policies beyond the three presets.
  - Legal review of the Strict preset for health services under Portuguese consumer
    and unfair-terms law. Policies must be shown clearly before payment; that review
    is part of the D-06 re-sign.

### 2026-09-25: Phases 01–08 audit triage (founder-approved pack)

- Decision: Founder approved the audit triage in
  [`audits/2026-09-phases-01-08-audit.md`](./audits/2026-09-phases-01-08-audit.md):
  - **Fix before Phase 09 implementation:** AUD-001 (cancel / deletion
    `refund_pending` never refunded; payout still transfers), AUD-008 (transfer
    idempotency remint), AUD-009 (payout created from full gross ignoring
    earlier refund/dispute), AUD-002 (public slots ignore external calendar
    busy), AUD-003 (hold-expiry sweep incomplete). AUD-013 (platform-fee row
    creation swallowed outside the ledger tx) rides in the billing PR.
  - **AUD-007 waived — transfers do not wait for an issued platform-fee
    invoice while `issueInvoice()` is closed.** Enforcing
    `platform_fee_invoices.status = 'issued'` before `transfers.create` today
    would freeze every payout. **Flip clause:** the PR that opens
    `issueInvoice()` / FT POST / `invoice.issued` must add the
    skip-transfer-until-issued check in `packages/billing/src/server/payouts.ts`
    in the same PR, with tests; the waiver ends when that PR merges.
  - **AUD-004 deferred** (quiet hours stored, not applied) to Phase 13. Phase 08
    exit wording "respecting quiet hours" is not met; stamp it deferred.
  - **AUD-006 deferred** (Stripe↔TOConline reconciliation compares
    `expert_invoices`, not platform-fee invoices minus credit notes) to the PR
    that opens issuance. Until then reconciliation mismatches are not a signal.
  - **Phase 09.0** (Daily account spike, docs/evidence only) may start as soon
    as D-07 (Daily DPA and EU processing position, founder + DPO) is in motion. This is a
    carve-out for the docs/evidence spike only and supersedes nothing else.
    Phase 09 implementation still needs all of: the fix pack above merged;
    FT POST / Comunicação / `invoice.issued` open, or a separate founder
    waiver naming all three; and D-07 signed by founder + DPO.
- Owner: founder (directive); stamped by engineering
- Status: active
- Related: [`execution-plan/phases/06-payments-payouts.md`](./execution-plan/phases/06-payments-payouts.md),
  [`07-invoicing-toconline.md`](./execution-plan/phases/07-invoicing-toconline.md),
  [`08-notifications-lane1.md`](./execution-plan/phases/08-notifications-lane1.md),
  [`09-video-daily.md`](./execution-plan/phases/09-video-daily.md)
- Next review: when the fix pack merges (stamp in the audit report), and when
  `issueInvoice()` opens (AUD-007 flip + AUD-006)

### 2026-09-25: Founder waives ALL Phase 04B human evidence

- Decision: Founder explicitly waived **all** Phase 04B human evidence for
  pre-Phase-09 closeout with intent “Waivo toda a evidência humana 04B”
  (2026-09-25). Waived items: design-pass screenshots (wizard/builder/calendar;
  light+dark; pt+en; 360+1280), multi-account calendar OAuth/busy
  (`use_for_busy`), destination-override live booking + revoke/reconnect,
  ICS→Apple Calendar subscribe proof, Connect UI→publish→funnel for net-new
  Quick chat / Physiotherapy, clinical publish-refusal UX next to fields, and
  private-link book-while-closed + revoke live UX. Engineering already on main
  stays as shipped; waiver closes the 04B **human** exit gate only — it does
  **not** claim those flows were operator-proven. **Not waived:** live FT POST,
  Comunicação, `issueInvoice()` / `invoice.issued` (Phase 07 hard gates).
  **Do not start Phase 09** — still blocked on those tax/issuance gates **and**
  on D-07 (Daily DPA and EU processing position, founder+DPO sign-off). The 04B waiver does not
  close D-07.
- Owner: founder (directive); stamped by engineering
- Status: active
- Related: [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md),
  [`07-invoicing-toconline.md`](./execution-plan/phases/07-invoicing-toconline.md)
- Next review: only when Phase 07 hard gates open (or a separate founder waiver
  that explicitly names FT POST / Comunicação / `invoice.issued`) **and** D-07
  is signed (founder+DPO)

### 2026-09-24: Pre-Phase-09 evidence stamp (post-#109) + auth mailer Turbopack fix

- Decision: After `#109` (`pnpm i18n:draft` age gate) on main, attempt local
  `e2e/member.spec.ts` and stamp Phase 04B / 05–08 with founder evidence
  checklists (shipped engineering vs still-needed human/operator proof).
  Auth transactional mailer now lives on `globalThis` (and `/auth` ensures
  injection) so Turbopack instrumentation vs route graphs share one instance —
  fixes local signup/magic-link 500s ("mailer not injected"). Member prefs/DSAR
  and live Stripe remain **not green** this turn (Space settings `401
no-session` under local zone URLs; Stripe CLI key expired). Phase 07
  issuance stays closed. **Do not start Phase 09.**
- Owner: engineering
- Status: active
- Related: [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md),
  [`05-member-app.md`](./execution-plan/phases/05-member-app.md),
  [`06-payments-payouts.md`](./execution-plan/phases/06-payments-payouts.md),
  [`07-invoicing-toconline.md`](./execution-plan/phases/07-invoicing-toconline.md),
  [`08-notifications-lane1.md`](./execution-plan/phases/08-notifications-lane1.md)
- Next review: superseded for 04B human evidence by 2026-09-25 founder waiver;
  Phase 09 still blocked on Phase 07 tax/issuance gates

### 2026-09-24: Phase 04B `pnpm i18n:draft` + draft age gate

- Decision: Ship `@eleva/ai` `translateMessages`, root `pnpm i18n:draft` (writes
  `messages/<locale>.draft.json` envelopes `{ generatedAt, messages }` for keys
  missing vs `en`), and a 14-day draft age gate inside `check:i18n-parity`
  (age from `generatedAt`, not mtime — Git checkouts reset mtime). Re-runs
  merge new keys and preserve human edits / original `generatedAt`. Glossary
  SSOT is `packages/config/glossary.json` (members / Space / expert / Eleva) —
  not a separate `packages/i18n` package yet. Drafts never ship unreviewed.
- Owner: engineering
- Status: active
- Related: [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md),
  `#108` UI builder path
- Next review: Connect-ready UI-built funnel e2e, design pass, multi-account
  calendar busy evidence, member e2e / money-path honest stamps — or founder
  waiver before Phase 09

### 2026-09-24: Phase 04B UI-built offer fixture builder path

- Decision: Ship the minimal UI path for Quick chat / Physiotherapy fixtures:
  modes-panel country presets (EU ∩ service countries, Portugal only, all),
  inline named schedule + location create, and
  `createApiClient().ai.editorAssist` on event-type description. Parity
  ignores `*.draft.json`; `pnpm i18n:draft` shipped in a follow-up slice.
  Seeded public funnel remains the default e2e; `E2E_EXPERT_OFFER=1` covers
  builder affordances. Full UI→publish→funnel for net-new offers still needs a
  Connect-ready expert session — Phase 04B exit gate is **not** fully closed.
- Owner: engineering
- Status: active
- Related: [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md),
  `#107` Plate AI route
- Next review: Connect-ready UI-built funnel e2e, design pass, or founder
  waiver before Phase 09

### 2026-09-24: Phase 04B Plate AI editor assist route

- Decision: Ship `POST /ai/editor` + `@eleva/ai` `editorAssist` (streamText via
  Vercel AI Gateway, model pinned by `AI_GATEWAY_MODEL_EDITOR` +
  `assertApprovedModel`). Expert session + `expert:profile_edit`; org-owned
  `resource`/`resourceId` under org-scoped DB helpers; rate limit 30/h/org;
  context `clinical` rejected until Phase 10. Logs tokens/latency only.
- Owner: engineering
- Status: active
- Related: ADR-023, `phases/04b-expert-offer-builder.md`, `#106` destination
  overrides PR
- Next review: next 04B slice (UI-built Quick chat / Physiotherapy fixtures) or
  founder waiver of remaining acceptance items

### 2026-09-24: Phase 04B per-mode / per-event-type destination overrides

- Owner: engineering
- Status: active
- Summary: Nullable `destination_integration_id` +
  `destination_external_calendar_id` on `event_types` and
  `event_type_modes`. PATCH `/expert/event-types/[id]/destination` and
  `.../modes/[modeId]/destination`. Booking sync resolves mode >
  event type > expert default > ICS e-mail. Expert modes tab exposes
  override selects. Remaining 04B before Phase 09: Plate AI route,
  UI-built Quick chat / Physiotherapy fixtures.
- Related: [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md),
  [`calendar-integration-spec.md`](./calendar-integration-spec.md)
- Next review: next 04B slice or founder waiver of remaining acceptance items

### 2026-09-24: Phase 04B calendar busy + destination UI

- Owner: engineering
- Status: active
- Summary: Expert calendars page loads provider sub-calendars and wires
  existing busy-sources / destination APIs into the UI (checkboxes for
  conflict calendars, one destination radio per expert). Reconnect banner
  for error/expired accounts. Does **not** close Phase 04B exit gate:
  Eleva week view, ICS feed token routes, per-mode destination overrides,
  Plate AI route, and UI-built offer fixtures remain.
- Related: [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md),
  [`calendar-integration-spec.md`](./calendar-integration-spec.md)
- Next review: next 04B slice or founder waiver of remaining acceptance items

### 2026-09-24: Phase 04B services builder tabs (kind / policies / private links)

- Owner: engineering
- Status: active
- Summary: Expert event-type edit is a tabbed builder (Basics, Kind,
  Policies, Delivery modes, Private links). API gains `kind` /
  `visibility` on event-type create/update (kind changes re-check
  offer-invariants against active modes) and `/expert/booking-links`
  (list / create with one-time token / revoke). Closes backlog item (5)
  on the Phase 04B ordered list; exit gate still open for calendar
  polish, Plate AI route, and UI-built Quick chat / Physiotherapy
  fixtures.
- Related: [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md)
- Next review: next 04B slice or founder waiver of remaining acceptance items

### 2026-09-24: Self-host Eleva UI fonts via next/font/local

- Owner: engineering
- Status: active
- Summary: `@eleva/ui` brand fonts (Lora, DM Sans, IBM Plex Mono) now load
  through `next/font/local` with vendored latin WOFF2 files under
  `packages/ui/src/fonts/files/`, not `next/font/google`. Next.js 16.2
  Turbopack CI builds were flaking on GHA with
  `Can't resolve '@vercel/turbopack-next/internal/font/google/font'` /
  `next/font/google queries have exactly one entry` when parallel app
  builds fetched Google Fonts (seen on main after #98 and on #99). Local
  files remove the build-time network fetch so Turbopack no longer hits
  that path. CSS variable names (`--font-lora`, `--font-dm-sans`,
  `--font-ibm-plex-mono`) and `fontClassName` stay unchanged for app
  layouts. Do not switch back to `next/font/google` without verifying
  parallel Turbopack CI builds across all apps that import `@eleva/ui/fonts`.
- Related: `packages/ui/src/fonts.ts`, `packages/ui/src/fonts/README.md`
- Next review: if Next.js documents a stable Turbopack google-font fix
  and we want to drop vendored binaries

### 2026-09-24: Phase 04B onboarding Practice step

- Owner: engineering
- Status: active
- Summary: Add the expert onboarding **Practice** wizard step (practice
  country, service countries with legal helper, languages, licence scope,
  worldwide remote) wired to `PATCH /expert/practice`. Completing Practice
  requires `practice_country` + >= 1 language; completing schedule ensures a
  default schedule exists. Does **not** close the Phase 04B exit gate:
  services builder tabs (kind/policies/private links), calendar polish, Plate
  AI, and UI-built Quick chat / Physiotherapy remain open. Do not start Phase 09.
- Related: [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md)
- Next review: next 04B slice or founder waiver of remaining acceptance items

### 2026-09-24: Phase 04B modes panel + seeded offer e2e (partial exit)

- Owner: engineering
- Status: active
- Summary: Ship the event-type **delivery modes** panel (create / edit /
  deactivate via `/expert/event-types/.../modes`) and
  `e2e/expert-offer.spec.ts` asserting **seeded** fisiomota mode cards on the
  public funnel (`pnpm e2e:expert-offer` / included in `e2e:phase04`). This
  does **not** close the Phase 04B exit gate: UI-built Quick chat /
  Physiotherapy fixtures, private links tab, calendar polish, and Plate AI
  remain open (Practice step closed in a later 2026-09-24 slice). Do not start
  Phase 09.
- Related: [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md)
- Next review: next 04B slice or founder waiver of remaining acceptance items

### 2026-09-25: Phase 08 Twilio Virtual Phone SMS smoke (US1 Trial)

- Owner: engineering (loopback operator)
- Status: closed (channel smoke); IE1 credentials still open
- Summary: Loopback SMS to Twilio Virtual Phone `+18777804236` via
  `TWILIO_MESSAGING_SERVICE_SID` delivered (`SM8417964bd3affb356325af38530cb5d2`,
  status `delivered`) using the same `sendViaTwilio` client as
  `POST /me/phone/verify-start`. Account type Trial, **US1** Auth Token.
  `region=ie1`/`edge=dublin` with the US1 token returns Twilio `20003` —
  install an IE1 Auth Token (or API key) before claiming EU residency. Env
  typo `TWILIO_MESSAGE_SERVICE_SID` is ignored by code. **`invoice.issued` /
  `invoice.failed` stay off** `NOTIFICATION_KINDS`. No Phase 09 / FT POST.
- Related: [`execution-plan/phases/08-notifications-lane1.md`](./execution-plan/phases/08-notifications-lane1.md),
  [`integration-runbooks.md`](./integration-runbooks.md)
- Next review: when IE1 credentials land in env (Vercel + local)

### 2026-09-22: Phase 01–08 closeout before Phase 09 (resume 04B)

- Owner: engineering (founder directive)
- Status: active
- Summary: Before Phase 09, close remaining gaps for phases 01–08. Phase
  **04B** (`@eleva/editor`, expert offer builder, `e2e/expert-offer.spec.ts`)
  was deferred while 05–08 shipped and is now the first closable engineering
  backlog. Phase **05** needs local `e2e/member.spec.ts` execution evidence.
  Phase **06** money-path e2e stays Stripe test-mode / contract-level only
  (no live Stripe abuse). Phase **07** exit gate stays **blocked** (no live
  FT POST / Comunicação / `issueInvoice()`). Phase **08** may SMS-smoke with
  local Twilio; **`invoice.issued` stays off** `NOTIFICATION_KINDS` until
  invoicing opens. Do **not** invent DPO/legal sign-off. Phase 09 must not
  start until this closeout is reported.
- Clarification (2026-09-25): Phase **05** loopback evidence closed via `#113`.
  Phase **08** Virtual Phone SMS smoke closed (US1 Trial deliver); IE1 Auth
  Token still required for EU path. **04B human evidence waived** by founder
  2026-09-25 (“Waivo toda a evidência humana 04B”). Remaining pre-Phase-09
  blockers: hard-blocked **07** FT POST / Comunicação / `invoice.issued`,
  **and** D-07 (Daily DPA and EU processing position, founder+DPO sign-off) — the 04B waiver
  closes neither. Do **not** start Phase 09 until both are satisfied.
- Related: [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md),
  ADR-023
- Next review: when Phase 07 hard gates open (do not start Phase 09 before then)
- Clarification (same day): ADR-023 storage field is **`json`** (not `value`). The phase
  prompt's `{ value, html, text }` spelling is corrected to match the ADR.

### 2026-09-22: Lane 2 marketing stub (sync + triggerAutomation)

- Owner: engineering
- Status: active
- Summary: Phase 08 Lane 2 stub lands `syncMarketingContact` and
  `triggerAutomation` in `@eleva/notifications`. Sync upserts only
  email / first name / locale into Resend Contacts when account-scope
  `marketing` consent is active, and deletes the contact on withdraw.
  `PUT /me/consents` awaits sync for `kind=marketing` (502 on Resend
  failure so the idempotent PUT can be retried). Optional segment
  targeting uses `RESEND_MARKETING_SEGMENT_ID` (preferred) or legacy
  `RESEND_AUDIENCE_ID`. `triggerAutomation` derives first_name/locale
  from the Neon user row; callers may only pass closed `plan_tier` and
  `generic_booking_count`. Per-user in-process lock serializes sync.
  `invoice.issued` / `invoice.failed` stay off the union.
- Reference: `packages/notifications/src/sync-marketing-contact.ts`,
  `packages/notifications/src/trigger-automation.ts`,
  `apps/api/src/app/me/consents/route.ts`
- Next review date: when Lane 2 domain fan-out (welcome / re-engagement)
  is wired in a later phase

### 2026-09-22: Resend delivery webhooks update deliveries and suppressions

- Owner: engineering
- Status: active
- Summary: `POST /webhooks/resend` verifies Svix headers with
  `RESEND_WEBHOOK_SECRET`. Handled events: `email.delivered`,
  `email.bounced`, `email.complained`. Rows match on `tags.deliveryId`
  then `provider_id`. Permanent (`Permanent`) bounces and complaints
  upsert `email_suppressions` (`hard_bounce` / `complaint`); transient
  bounces update the delivery row only. Canonical URL is
  `/webhooks/resend` (not `/resend/events`). Lane 2 marketing stub
  shipped in a follow-up PR the same day. `invoice.issued` stays off
  the union.
- Reference: `packages/notifications/src/handle-resend-webhook.ts`,
  `apps/api/src/app/webhooks/resend/route.ts`
- Next review date: when email.suppressed webhook handling is added

### 2026-09-21: In-app inbox polls via SWR (30s)

- Owner: engineering
- Status: active
- Summary: Phase 08 inbox (NavBell + `/notifications` pages) uses SWR
  polling every 30 seconds against `GET /notifications` instead of
  `LISTEN/NOTIFY` realtime. RLS still scopes rows to the session user
  and active org. Cache keys include `orgSlug` / `inboxUrl` so a
  workspace switch does not flash another org's titles. Inbox rows
  use `title` / `body` / `href` / `data` (not the earlier
  `payload` / `link` sketch).
- Related: `docs/eleva-v3/notifications-spec.md`, ADR-006
- Next review: if inbox volume or unread latency needs push/realtime

### 2026-09-21: Twilio EU SMS for Lane 1 (verified phone only)

- Owner: engineering
- Status: active
- Summary: Lane 1 SMS uses Twilio Programmable Messaging with region
  `ie1` / edge `dublin` and `TWILIO_MESSAGING_SERVICE_SID`. A member
  gets SMS only after `POST /me/phone/verify-start` + `verify-confirm`
  (6-digit OTP, 10 min, hashed) and when the category SMS preference
  is on. StatusCallback is `POST /webhooks/twilio/status`; the
  signature URL is rebuilt from server-only `API_URL` plus the raw
  query string (never re-encoded). SMS is at-least-once: adopt by
  `sha256(body) === sms_body_hash` before a re-send. `invoice.issued`
  stays off `NOTIFICATION_KINDS`. No live FT / Comunicação.
- Reference: `packages/notifications/src/send-sms.ts`,
  `docs/eleva-v3/execution-plan/phases/08-notifications-lane1.md`
- Next review date: when inbox API + bell land

### 2026-09-21: Booking reminders use QStash notBefore (Phase 08 exception)

- Owner: engineering
- Status: active
- Summary: Phase 08 schedules T-24h and T-1h reminders as delayed
  QStash messages (`notBefore`, dedup `bookingId:kind:startsAt`) on
  `booking.confirmed` and `booking.rescheduled`. The handler
  `POST /workflows/booking-reminder` re-checks that the booking is
  still `confirmed` or `rescheduled` and that `startsAt` still matches;
  cancel does not delete the QStash message. This is a documented
  exception to ADR-007's "QStash is cron-only" wording: the Phase 08
  plan names QStash `notBefore` for per-booking reminders, and Vercel
  Workflows DevKit is not used for this delay. Recurring ops stay on
  QStash cron. `invoice.issued` stays off the union.
- Reference: `packages/workflows/src/notifications/reminders.ts`,
  ADR-007, `docs/eleva-v3/execution-plan/phases/08-notifications-lane1.md`
- Next review date: Phase 09 video join-link reminder copy

### 2026-09-21: Payment and payout mail fan out through sendNotification

- Owner: engineering
- Status: active
- Summary: `payment.failed` emits from `markBookingPaymentFailed`.
  `payment.receipt` emits on Stripe `payment_intent.succeeded` after the
  booking payment row is updated. `payout.approval_required` emits when a
  payout state is created above the staff threshold. `payout.paid` emits
  from `markPayoutPaidOut`. Billing and scheduling mirror the outbox
  insert because they cannot import `@eleva/workflows`. Recipients:
  member (or guest email) for payment kinds, expert-org operators for
  `payout.paid`, Better Auth `platform_admin` / `staff_finance` for
  `payout.approval_required`. `invoice.issued` stays off the union.
- Reference: `packages/notifications/src/send-payment-payout-notification.ts`,
  `packages/billing/src/emit-domain-event.ts`
- Next review date: when inbox API + bell land

### 2026-09-21: Booking confirm/cancel/reschedule fan out through sendNotification

- Owner: engineering
- Status: active
- Summary: `confirmBookingPayment`, `cancelMemberBooking`, and
  `rescheduleMemberBooking` emit `booking.confirmed` /
  `booking.cancelled` / `booking.rescheduled` on the domain-events
  outbox (same tx as the booking write). The `send-notification`
  subscriber loads the booking and calls `sendNotification` for the
  member (or guest email) and the expert with the same idempotency
  key. Reschedule keys include `bookings.schedule_revision` so an
  A→B→A→B sequence does not reuse the first outbox row; the revision
  increments in the same transaction as the slot write. Delayed
  reschedule events skip unless `payload.scheduleRevision` matches
  the booking row. Cancel/reschedule updates also lock `starts_at`
  so a concurrent slot change cannot emit the previous time. Direct Resend
  ICS mail is a no-op so those emails are not sent twice; ICS
  attachments stay a later slice. `invoice.issued` / `invoice.failed`
  stay off the union.
- Reference: `packages/notifications/src/send-booking-notification.ts`,
  `packages/scheduling/src/emit-domain-event.ts`
- Next review date: when inbox API + bell land

### 2026-09-18: Better Auth mail goes through sendNotification

- Owner: engineering
- Status: active
- Summary: Better Auth callbacks (verify, reset, magic link, 2FA OTP,
  org invitation) call an injected `AuthTransactionalMailer`. Verify,
  reset, and magic-link persist e2e URLs in `@eleva/auth`; OTP and org
  invitation do not. `apps/api` instrumentation constructs
  `createAuthMailer()` from `@eleva/notifications`. There is no import
  edge between `@eleva/auth` and `@eleva/notifications`. `@eleva/email`
  is renderer-only (no `resend`). `invoice.issued` stays off the union.
- Reference: `packages/notifications/src/auth-mailer.ts`,
  `apps/api/src/instrumentation.ts`
- Next review date: booking fan-out landed 2026-09-21

### 2026-09-18: Phase 08.3 notification tables do not imply issued FTs

- Owner: engineering
- Status: superseded
- Summary: Lane 1 schema (`notifications`, `notification_deliveries`,
  `email_suppressions`, `phone_verifications`) and `NOTIFICATION_KINDS`
  land without `invoice.issued` / `invoice.failed`. Kind CHECKs and
  org-scope CHECKs keep the union honest. OTP `code_hash` is
  service-only. Delivery rows are claimed before any provider call.
  Closed-gate invoice emails remain the only live send path until
  `sendNotification` is wired.
- Reference: `packages/db/src/schema/main/notifications.ts`,
  `packages/notifications/src/kinds.ts`
- Next review date: superseded the same day by the sendNotification claim/lease entry

### 2026-09-18: sendNotification claims before provider and uses Resend idempotency

- Owner: engineering
- Status: active
- Summary: `sendNotification` inserts a `queued` delivery row with
  `lease_owner` + `claimed_at` before any provider call. Unique conflict
  returns `sent` as a no-op, or reclaims `queued` rows older than 60 s.
  Completion is CAS on `lease_owner` + `claimed_at`. Email uses Resend
  `Idempotency-Key` = delivery id (24 h) and `deliveryId` tags. The
  accepted Resend id is persisted on `provider_id` before CAS complete so
  a lost lease after 24 h does not list-scan. List/get tag adoption is
  the fallback for rows that never stored the id. In-app inserts are
  keyed by `data.deliveryId`. SMS is not sent
  in this slice. `invoice.issued` stays off the union.
- Reference: `packages/notifications/src/send-notification.ts`,
  `docs/eleva-v3/notifications-spec.md`
- Next review date: when Twilio SMS lands

### 2026-09-18: Closed-gate invoice emails go to expert-org operators

- Owner: engineering
- Status: active
- Summary: `send-notification` is registered for `invoice.blocked` /
  `invoice.skipped` / `invoice.pending`. It emails owner/admin members of
  `expertOrgId` (payment category, required) using `@eleva/email` closed-gate
  templates and Resend. Payloads with a document number or PDF are rejected.
  `invoice.issued` / `invoice.failed` stay off the union. No TOConline POST
  and `issueInvoice()` stays closed.
- Reference: `packages/notifications/src/send-closed-gate-invoice.ts`,
  `packages/workflows/src/subscribers/send-notification.ts`
- Next review date: when `issueInvoice()` is allowed to POST

### 2026-09-18: Phase 08 consumes closed-gate invoice events, not issued FTs

- Owner: engineering
- Status: active
- Summary: Live FT issuance is still closed (`issueInvoice()` and v1 POST
  stay shut). Phase 08.1 therefore emits domain events only when
  `platform_fee_invoices` persist as `blocked`, `skipped`, or `pending`
  (`invoice.blocked` | `invoice.skipped` | `invoice.pending`). Payloads
  keep `number` and `pdfUrl` null. `invoice.issued` / `invoice.failed` /
  `invoice.credited` stay off the union until a real document exists.
  Outbox deliveries use `send-notification`. Diagnostic logging is not a
  delivery and must not mark the event succeeded without sending.
- Reference: `packages/accounting/src/platform-fee-events.ts`,
  `packages/workflows/src/domain-events.ts`, D-09
- Next review date: when `issueInvoice()` is allowed to POST

### 2026-09-18: 07.1 issuePlatformFeeInvoice is closed-gate

- Owner: engineering
- Status: active
- Summary: Payment-success (`payment_intent.succeeded`) calls
  `issuePlatformFeeInvoice`, which classifies IVA with the conservative
  matrix from #76, runs GET-only tax lookups when a lookup client is
  supplied, and records `blocked`, `skipped`, or retryable `pending` on
  `platform_fee_invoices`. When `ff.toconline_invoicing_enabled` is off, or
  `paidAt` is missing, it returns skipped with no row so a later replay can
  still write. Issuable PT territorial / reverse-charge rows stay
  `pending` with `iva_lookup_unavailable` (ivaRateBps 0 until GET `/taxes`
  succeeds) so a later replay can still classify. Classifier skips
  (`eu_unclassified`, extra-EU, VIES fail-closed, zero fee) persist
  `skipped`. Credit notes are
  originated only when `creditNoteAllocation.platformFeeGross > 0`
  (commission reduction / Manolo 2026-09-15) — a member refund without a
  commission reduction does not create an Eleva NC. Each commission-reducing
  refund records its own blocked NC keyed by `booking_refund_id` so later
  partial refunds are not dropped. `issueInvoice()` and
  v1 `POST /api/v1/commercial_sales_documents` stay unconditionally
  closed. No Comunicar TEST. AT stays `operator_gated`.
- Reference: `packages/accounting/src/platform-fee-issue.ts`, D-03, D-09,
  07.2.1 issuance-gate
- Next review date: remaining Manolo confirmation of live tax
  codes/rates/legal mentions before production issuance

### 2026-09-17: 07.1 IVA matrix is conservative classifiers + GET lookups

- Owner: engineering
- Status: active
- Summary: `classifyIvaRegime` / `resolveIvaLookups` may encode the
  accountant 2026-09-15 conditions in code. PT territorial rates come from
  `GET /api/taxes` (NOR + the expert's `tax_country_region`, including
  `PT-AC` / `PT-MA`), not a hardcoded production rate. EU reverse
  charge requires a VAT number, a valid VIES result, **and** an explicit
  legal-requirement flag, then ISE + exemption code M07 lookup. EU without
  valid VIES is `eu_unclassified` (not auto-consumer). Extra-EU is
  `extra_eu_unclassified` (not indiscriminate zero-rate / not M99). VIES
  downtime fail-closes and is not cached. A 24h VIES cache helper exists
  for engineering; it does **not** supersede D-03 — intra-EU issuance
  stays blocked until the accountant specifically validates 24h reuse +
  downtime (`reverseChargeLegalReqsMet` must stay false until then). OSS
  thresholds are not invented. Still no TOConline v1 POST and no AT
  Comunicação.
- Reference: `packages/accounting/src/core/iva-matrix.ts`,
  `@eleva/accounting/adapters` (`resolveIvaLookups`), ADR-013 (package
  already owns TOConline platform-fee and expert adapters), D-03, D-09
- Next review date: remaining Manolo confirmation of live tax codes/rates
  /legal mentions before production issuance

### 2026-09-17: Founder instruction — IVA/TOC matrix is implementable; 07.1 engineering unblocked

- Owner: founder (Rodrigo Barona)
- Status: active
- Summary: Remaining tax codes, rates, and legal mentions from
  [`payments-payouts-spec.md`](./payments-payouts-spec.md) plus the
  accountant 2026-09-15 Manolo (MB) **Aprovado com condições** may now be
  **implemented in code** so Phase 07.1 engineering can start (schema,
  tax lookups, `issuePlatformFeeInvoice` orchestration, credit notes on
  commission reduction). This is **not** DPO/legal production sign-off and
  **not** permission to Comunicar TEST or to issue fictitious finalized
  documents. AT Comunicação stays operator-gated. TOConline v1
  `POST /api/v1/commercial_sales_documents` auto-finalizes;
  `issueInvoice()` / `assertV1SalesDocumentPostAllowed()` stay
  **unconditionally closed**. Do not treat
  `TOCONLINE_ALLOW_V1_AUTO_FINALIZE`, a TEST prefix, or 07.1 scaffolding
  as permission to POST.
  Accountant conditions still bind the code: EU without a valid VIES NIF
  is **not** auto-classified as consumer; extra-EU is **not** an
  indiscriminate zero-rate; VIES 24h reuse + downtime must fail closed
  or queue — do not invent OSS thresholds. Prefer mapping, GET `/taxes`
  lookups, and dry-run over creating finalized FTs. Do not Comunicar
  TEST FT/NC. Do not use ELEVA production series to simulate.
- Reference: D-03, D-09, 2026-09-15 accountant entry,
  [`accountant-approval-2026-09-15.md`](./accountant-approval-2026-09-15.md),
  [`execution-plan/phases/07-invoicing-toconline.md`](./execution-plan/phases/07-invoicing-toconline.md)
- Next review date: ELEVA series communication and remaining Manolo
  confirmation of live tax codes/rates/legal mentions before production
  issuance

### 2026-09-17: 07.1 platform_fee_invoices schema lands closed-gate

- Owner: engineering
- Status: active
- Summary: Schema + RLS for `platform_fee_invoices`,
  `platform_fee_credit_notes`, and `clinic_saas_invoices`. Staff
  `GET /invoicing/platform-fee` lists rows by Lisbon month. No TOConline
  v1 POST and no AT Comunicação. `at_status` defaults to `operator_gated`.
  `iva_regime` is a conservative classifier (`eu_unclassified`,
  `extra_eu_unclassified`, `vies_unavailable`) — not a signed automatic
  table and not auto-consumer / indiscriminate zero-rate. Credit-note
  reason is `commission_reduction` only. D-09 `legacy` / `legacy_missing`
  exist so pre-cutover rows are never reissued. Platform-admin read/write
  bypass matches `expert_invoices` so webhooks can insert without an
  expert session. Live issuance stays closed.
- Reference: `packages/db/src/schema/main/platform-fee-invoices.ts`,
  D-03, D-09, 07.2.1 issuance-gate
- Next review date: 07.1 tax-matrix + `issuePlatformFeeInvoice` slices;
  still refuse v1 POST

### 2026-09-17: Reconciliation status is existence-only; invoices load independently

- Owner: engineering
- Status: active
- Summary: Follow-up to 07.2.6. While the v1 issuance gate is closed,
  `accounting_reconciliation_runs.status` is `mismatch` only when a paid
  booking lacks an invoice row or an invoice has no paid booking in the
  month (`missingInvoiceCount` / `extraInvoiceCount`). Amount differences
  and `mismatchBps` stay informational. `loadLedgers` queries
  `expert_invoices` by Lisbon `createdAt` independently of paid booking
  IDs, so invoice-only months cannot report as matched. Invoice totals
  include extras. Pending, failed, and blocked rows are not mismatches.
  Tier 1 `platform_fee_invoices` comparison stays skipped until 07.1. No
  FT POST and `issueInvoice()` stays closed.
- Reference: `packages/accounting/src/reconciliation.ts`, 07.2.6 entry,
  D-03, D-09, D-18
- Next review date: 07.1 engineering unblocked 2026-09-17; live POST still gated

### 2026-09-17: Phase 07.2.6 Stripe vs expert_invoices reconciliation does not issue

- Owner: engineering
- Status: active
- Summary: `POST /workflows/stripe-toconline-reconciliation` (QStash monthly,
  1st 04:00 UTC) compares paid `booking_payments` to `expert_invoices` for the
  previous Lisbon calendar month. It persists `accounting_reconciliation_runs`
  and staff can read via `GET /accounting/reconciliation`. Coverage is invoice
  **row existence** (pending/failed/blocked is not a mismatch while the v1
  gate is closed). The job must not POST `/api/v1/commercial_sales_documents`,
  never Comunicar TEST, and never use ELEVA to simulate. Tier 1
  `platform_fee_invoices` comparison is skipped until 07.1.
- Reference: `reconciliation.ts`, D-03, D-09, D-18, 07.2.1 issuance-gate entry
- Next review date: 07.1 engineering unblocked 2026-09-17; live POST still gated

### 2026-09-17: Phase 07.2.5 retry + operator stub stay behind the closed gate

- Owner: engineering
- Status: active
- Summary: `POST /workflows/invoicing-retry` (QStash every 30 min) re-dispatches
  **failed** expert invoices through `retryExpertInvoice` / `issueInvoice()`.
  The v1 auto-finalize gate stays closed: retries must record
  `toconline_v1_auto_finalize_blocked` (blocked/skip), never POST
  `/api/v1/commercial_sales_documents`, never Comunicar TEST, and never use
  ELEVA to simulate. The cron follows D-18: QStash + `runInternalWorkflow`,
  not Vercel Workflows DevKit `"use workflow"`. Operator checklist:
  [`operator-tasks/toconline-setup.md`](./operator-tasks/toconline-setup.md).
- Reference: `invoicing-retry.ts`, D-03, D-09, D-18, 07.2.1 issuance-gate entry
- Next review date: 07.1 engineering unblocked 2026-09-17; live POST still gated

### 2026-09-15: Phase 07.2.1 keeps v1 issuance unconditionally closed

- Owner: engineering
- Status: active
- Summary: Phase 07.2.1 ships TOConline OAuth + TEST series lookup +
  `expert_invoices` schema. `issueInvoice()` / `assertV1SalesDocumentPostAllowed()`
  always throw `toconline_v1_auto_finalize_blocked`. Do not treat
  `TOCONLINE_ALLOW_V1_AUTO_FINALIZE`, a TEST prefix, or PR 07.1 scaffolding as
  permission to POST `/api/v1/commercial_sales_documents`. PR 07.1 acceptance
  that required `issued` FTs, finalize, or Comunicação à AT stays deferred.
  Founder 2026-09-17 unblocks **engineering** of the IVA matrix and 07.1
  code paths; it does not open the v1 POST. Accountant 2026-09-15
  (Manolo (MB)): D-09/D-03 Aprovado com condições.
- Reference: `issuance-gate.ts`, D-03, D-09,
  [`accountant-approval-2026-09-15.md`](./accountant-approval-2026-09-15.md)
- Next review date: 07.1 engineering unblocked 2026-09-17; live POST still gated

### 2026-09-15: Accountant written reply — Aprovado com condições (not a 07.1 issuance unlock)

- Owner: accountant (`Manolo (MB)`);
  recorded by engineering from the founder paste
- Status: active — **Aprovado com condições**, 2026-09-15,
  `Manolo (MB)`. This **is** the
  accountant written reply, with conditions. It is **not** a founder
  D-03–D-06 substitute for accountant production sign-off. It does **not**
  authorize activating automatic issuance or intra-EU flows whose fiscal
  configuration is not yet validated.
- Summary: After review of the proposed Eleva v3 invoicing model, the
  accountant authorized recording this reply in the decision diary as
  **"Aprovado com condições"**, with the date and their name. Automatic
  issuance may be activated only after the stated conditions are met and
  pending fiscal parameters are confirmed. Full verbatim text:
  [`accountant-approval-2026-09-15.md`](./accountant-approval-2026-09-15.md).
  Point-by-point (no invented legal terms): (1) two-tier invoicing model
  **Aprovado**, presupposing that contracts and actual operation frame Eleva
  as intermediary and that amounts collected on behalf of professionals are
  treated that way in accounting; (2) historical `legacy` /
  `legacy_missing` **Aprovado** — see D-09; (3) IVA matrix **Aprovado com
  condições** — see D-03 and the payments spec (pending before production:
  tax codes, rates, legal mentions; VIES 24h reuse + downtime procedure before
  activating intra-EU flows; OSS depends on service/operation classification;
  EU without a valid VIES NIF is not automatically a consumer; extra-EU is
  not an indiscriminate “zero rate”); (4) issuance timing and VAT-inclusive
  commission **Aprovado** — see D-03; (5) credit notes **Aprovado** with
  conditions in the payments spec; (6) billing data + commercial cent rounding
  **Aprovado**, provided taxable base, IVA and total stay compatible with
  legal rules and TOConline — no “single rounding” rule that produces
  divergences; (7) TEST series / no fictitious fiscal documents **Aprovado**;
  ELEVA production series depend on legally required procedures including
  series communication and fiscal configuration; (8) activation **Aprovado
  com condições**.
- Reference:
  [`accountant-approval-2026-09-15.md`](./accountant-approval-2026-09-15.md),
  D-03, D-09,
  [`payments-payouts-spec.md`](./payments-payouts-spec.md),
  [`execution-plan/phases/07-invoicing-toconline.md`](./execution-plan/phases/07-invoicing-toconline.md)

### 2026-09-15: `expert_invoices` is tenant-owned with platform-admin bypass

- Owner: engineering
- Status: active
- Summary: Phase 07.2.1 adds `expert_invoices` (Tier 2 expert → member
  invoice log). RLS class is tenant-owned on `org_id` (= expert org).
  Platform-admin bypass is required so the Stripe webhook / invoicing
  dispatcher can insert `pending` rows with no expert session. A composite
  foreign key `(booking_id, org_id)` → `bookings(id, org_id)` prevents
  cross-tenant invoice rows. Optional `bookings.buyer_tax_id` stores the
  member NIF for later issuance. This does not enable Tier 1 ELEVA
  issuance. D-09 historical classification is recorded separately as
  Aprovado com condições (2026-09-15).
- Reference: ADR-013, `0035_expert_invoices`, D-09 (Aprovado com condições)
- Next review date: with PR 07.2 issuance / Become-Partner gating

### 2026-09-14: TEST FT/NC stay TOConline-only; never communicate TEST to AT

- Owner: founder (Rodrigo Barona)
- Status: active
- Summary: TEST FT and NC series stay **active inside TOConline** for
  sandbox/API testing. They are **never** communicated to AT (`Comunicar
série`) — that would register them as official Portuguese document series.
  TOConline refuses sales-document issuance until a series is AT-communicated;
  that refusal is expected on TEST. When ready for live invoicing, communicate
  and issue on **ELEVA** (and `ELEVA-FEE-*` / `ELEVA-SAAS-*`), not TEST.
  Document AT (`send_document_at_webservice`) also stays off for TEST. This
  closes 07.0 without a TEST invoice. D-09 historical classification is
  Aprovado com condições (2026-09-15). 07.1 automatic production issuance
  stays blocked on remaining fiscal-parameter confirmation. Next
  engineering slice is 07.2.
- Reference: [`spikes/07-toconline.md`](./spikes/07-toconline.md), D-09,
  [`execution-plan/phases/07-invoicing-toconline.md`](./execution-plan/phases/07-invoicing-toconline.md)

### 2026-09-14: Phase 07.0 OAuth + TEST series proven; issuance blocked on AT series communication

- Owner: engineering (spike) + operator (communicate TEST series) + accountant (IVA / D-09)
- Status: superseded by the founder 2026-09-14 entry (TEST stays uncommunicated)
- Review date: with D-09 (2026-09-21 while D-09 is `proposed`)
- Summary: Re-run with a real Dados API secret (not a copy of the client id)
  proved official Authorization Code (`GET /auth` 302 Location code, no
  browser follow; `POST /token` HTTP Basic), refresh grant `expires_in=14400`,
  TEST FT id=337 / NC id=343, customer NIF `999999990`, service
  `ELEVA-SPIKE-070`. Both TEST series have `at_status=uncommunicated`, so
  `POST /api/v1/commercial_sales_documents` refuses issuance. Official
  payment codes are `MO`/`TR` (SAF-T `TB` is rejected). Document AT (check 06) stayed off (`TOCONLINE_SPIKE_SEND_AT` unset). Live `ELEVA` unused.
  Superseded: founder decided not to communicate TEST to AT.
  PR 07.1 stays blocked on D-09.
- Reference: [`spikes/07-toconline.md`](./spikes/07-toconline.md), D-09,
  [`execution-plan/phases/07-invoicing-toconline.md`](./execution-plan/phases/07-invoicing-toconline.md)

### 2026-09-13: Phase 07.0 TOConline spike is TEST series only; 07.1 still gated on D-09

- Owner: engineering (spike) + accountant (IVA / D-09) + operator (Dados API secret)
- Status: superseded by the 2026-09-14 entry (secret is in local env; new
  blocker is TEST series AT communication)
- Review date: with D-09 (2026-09-21 while D-09 is `proposed`)
- Summary: The founder created series prefix **TEST**. The throwaway runner
  accepts exact `TEST` or `TEST-…` and refuses live `ELEVA`. Official `/auth`
  302 + code is proven against env hosts. `/token` returns 403 `access_denied`
  because local `TOCONLINE_CLIENT_SECRET` is a placeholder copy of the client
  id. No TEST invoice, PDF, AT, or credit note was issued. Do not invent D-09
  commercial terms. PR 07.1 stays blocked until D-09 is signed and a TEST
  series run with a real secret fills `docs/eleva-v3/spikes/07-toconline.md`.
- Reference: [`spikes/07-toconline.md`](./spikes/07-toconline.md), D-09,
  [`execution-plan/phases/07-invoicing-toconline.md`](./execution-plan/phases/07-invoicing-toconline.md)

### 2026-09-13: Phase 06.3 is Playwright closeout, not a new commercial gate

- Owner: engineering
- Status: active
- Summary: The original Phase 06 plan listed 06.0 / 06.1 / 06.2 only. After 06.2
  merged, closeout is a dedicated `phase-06.3/e2e-payouts` PR: Playwright
  coverage of payout/refund OpenAPI paths, anonymous 401s, unsigned Stripe
  webhooks, and payout-workflow drain-secret rejection. This does not invent
  D-gates. D-03–D-06 remain founder working pre-launch. Phase 06 closes when
  06.3 merges. There is no 06.4.
- Reference:
  [`execution-plan/phases/06-payments-payouts.md`](./execution-plan/phases/06-payments-payouts.md)

### 2026-09-11: Phase 06.0 Stripe funds-flow spike evidence

- Owner: engineering
- Status: active
- Review date: 2026-09-21 (finance/legal re-sign D-03 / D-04 / D-05 before
  go-live)
- Summary: Test-mode spike committed. PT Custom receives transfers with
  `transfers` only (`card_payments` absent). US Custom rejects that pair.
  PT Express create without `card_payments` is accepted, but capability
  state after hosted onboarding is unproven. Platform PaymentIntent + delayed
  `source_transaction` transfer + the tested pre-payout refund/reversal
  flow + cumulative partials + dispute-on-transfer are proven.
  Connected-account reversal after payout remains unproven because the
  platform test balance was insufficient; defer validation to Phase 06.1/06.2.
  The 2026-04-22 "single `/webhooks/stripe` endpoint" clause is superseded:
  06.1/06.2 must register `/webhooks/stripe` (platform,
  `STRIPE_WEBHOOK_SECRET`) and `/webhooks/stripe/connect` (`connect: true`,
  `STRIPE_CONNECT_WEBHOOK_SECRET`). Same dispatcher and
  `stripe_webhook_events` table. ADR-005 is amended to match. D-03, D-04,
  D-05 are working pre-launch (founder) as of 2026-09-12. D-06 is
  working pre-launch (founder) as of 2026-09-12. The Connect
  endpoint lands in PR 06.1.
- Reference: [`spikes/06-stripe-funds-flow.md`](./spikes/06-stripe-funds-flow.md)

### 2026-09-10: Private-link credential after reserve is reservationToken

- Owner: engineering
- Status: accepted
- Summary: Records the shipped Phase 04.2 contract (does not change an
  ADR). `GET /public/booking-links/{token}` and `POST /bookings/reserve`
  take plaintext `linkToken` and validate hash, expiry, revocation,
  `max_uses`, and recipient (same `404` on any failure). After reserve,
  `reservationToken` is the sole client credential: `POST /payments/intent`
  and `POST /bookings/confirm` do not accept `linkToken` again. They
  re-read `revoked_at` on the reservation's stored `booking_link_id` and
  return `404` if revoked. Compatibility: clients must stop sending
  `linkToken` after reserve; OpenAPI and `@eleva/api-client` already
  match. No ADR is reopened.
- Reference: [`scheduling-booking-spec.md`](./scheduling-booking-spec.md),
  [`api-contract-spec.md`](./api-contract-spec.md)

### 2026-09-10: Phase 04.2 leftover status after marketing pages

- Owner: engineering
- Status: active
- Review date: 2026-09-17
- Summary: 04.1 and 04.2 leftover PRs `#43`–`#50` are on `main`. Entry-gate
  records D-01, D-02, D-10, D-13, D-14 exist below and stay working
  pre-launch (not DPO/finance production sign-off). Gated: contact POST
  API (DPO), Lighthouse ≥90 on profile (staging), cancel/reschedule
  execution (Phase 6). Phase 5 may start against the D-12 working
  pre-launch default recorded below; DPO/legal still re-sign D-12
  before go-live. Switching booking-scope consents to erasure is a new
  decision, not that sign-off.
- Reference:
  [`execution-plan/phases/04-public-marketplace-booking.md`](./execution-plan/phases/04-public-marketplace-booking.md)

### 2026-09-10: Staging booking funnel synthetic probes

- Owner: engineering
- Status: active
- Review date: 2026-09-17 (reassess probe coverage, on-call, Lighthouse, and the contact DPO gate)
- Summary: Phase 04.2 leftover item 8 adds `GET /cron/booking-probes`
  (Vercel Cron daily 06:15 UTC, `CRON_SECRET`; Hobby runs once per
  day sometime in 06:00–06:59 UTC). It HTTP-probes seeded
  `fisiomota/first-visit` slots and test-mode `POST /payments/intent`
  with a fake reservation (404/422 healthy; no PaymentIntent). Failures
  call `@eleva/observability` `reportProbeFailure` (Sentry → on-call).
  Success heartbeats `booking-probes`. Lighthouse ≥90 on the profile page
  and the contact POST API stay gated (staging evidence / DPO).
- Reference:
  [`execution-plan/phases/04-public-marketplace-booking.md`](./execution-plan/phases/04-public-marketplace-booking.md)

### 2026-09-09: Domain-events outbox for booking guest activation

- Owner: engineering
- Status: superseded — magic-link on activation was replaced by the
  2026-10-08 "Guest confirm sends one booking mail; magic-link only on
  sign-in" entry. Outbox + `booking.guest_activation_required` still
  stand; the mail is confirmation + durable `/signup` CTA, not Better Auth
  "Sign in".
- Summary: Phase 04.2d adds `domain_events_outbox` + `domain_event_deliveries`
  (service-only, org-scoped writes plus `eleva.platform_admin` /
  `eleva.service = 'domain_events_publisher'`). Confirm and the Stripe
  `payment_intent.succeeded` webhook flip `pending_payment` → `confirmed`
  and enqueue `booking.guest_activation_required`. The publisher claims
  deliveries (`processing` + stale reclaim), runs subscribers outside the
  claim transaction, and never stores guest email/name in the durable
  payload. Guest activation reads contact fields from `bookings` under
  `withOrgContext`. It used to send a Better Auth magic link once
  (`guest_activation_sent_at`); that send is gone — see 2026-10-08.
  Cancel/reschedule and refund execution stay out of this slice.
- Reference: [`execution-plan/phases/04-public-marketplace-booking.md`](./execution-plan/phases/04-public-marketplace-booking.md),
  [`schema-and-migration-rules.md`](./schema-and-migration-rules.md)

### 2026-09-09: Remove internal `apps/poc` playground

- Owner: engineering
- Status: active
- Summary: Deleted `@eleva/poc` (`apps/poc`) and companion specs in
  `_context/PoCs`. Wizard/map UI lived only inside that app (not shared
  packages). Dropped cataloged Leaflet deps (`leaflet`, `react-leaflet`,
  `@types/leaflet`) and CI exclusions (`turbo --filter=!@eleva/poc`,
  lint-staged / CodeRabbit / i18n-parity / proxy-test skips).
  `_context/mobbin/` stays as design screenshot references.
- Reference: [`contribution-workflow.md`](./contribution-workflow.md)

### 2026-09-08: Local Better Auth e2e capture stays out of production Redis

- Owner: engineering
- Status: active
- Summary: Playwright auth (`pnpm e2e:auth`) reads verify/reset/magic URLs
  from Upstash only when `E2E_AUTH_CAPTURE=1` **and** the runtime is not
  production (`VERCEL_ENV` / `NODE_ENV`). Keys are `e2e:auth-url:{kind}:{sha256(email)}`
  with a 5-minute TTL so KV never stores a raw address or a production
  one-time link. Direct Neon `email_verified` writes stay behind
  `E2E_ALLOW_DB_WRITES=1` and are unused when capture works. Auth rate
  limiting stays on for Vercel production and preview even if the capture
  flag is set. Operators set `E2E_AUTH_CAPTURE=1` in local `.env.local`
  only; never on the production Vercel project.
- Reference: [`environment-matrix.md`](./environment-matrix.md),
  [`../../e2e/AUTH-USER-TESTING.md`](../../e2e/AUTH-USER-TESTING.md)

### 2026-05-21: v3 icon SSOT / import boundary policy

- Owner: design/platform
- Status: active
- Summary: Product iconography uses **`@eleva/icons`** as the single source of truth ([Phosphor Icons](https://phosphoricons.com)). Apps import SSR-safe icons from `@eleva/icons`; client wrappers (`NavIcon`, `ElevaIcon`, `getNavIcon`) from `@eleva/icons/client`. **Never** import `lucide-react` or `@phosphor-icons/react` outside `packages/icons`. Server layouts pass `NavIconName` string literals (not icon components) across the RSC boundary. **Weights:** `light` for idle sidebar nav, `duotone` for active nav and illustrations ≥ 32px, `regular` for UI chrome. **`expert-verified-icon.svg`** is a trust/marketing asset, not part of the icon registry.
- Reference: [brand book §Iconography](./brand-book/README.md#iconography), `.cursor/rules/eleva-icons.mdc`, `packages/icons/`

### 2026-05-19: Stripe Phase 1+2 cutover — PRODUCTION READY (audit complete)

- Owner: platform/billing
- Status: active
- Summary: 8-phase production-readiness audit completed evening of 2026-05-19, grounded in current Stripe + WorkOS docs via Context7. All 11 original done-criteria remain PASS. New evidence: real-customer happy path verified end-to-end (first non-fixture event in lifetime hit dispatcher as `processed`, mirror + audit + ordering protection all healthy); 5/5 adversarial webhook security tests passed (missing/wrong/stale/tampered signatures all 400); subscription lifecycle full coverage (create/upgrade/cancel-AP/cancel-now); F3 ordering protection refuses stale replays correctly; idempotency under 5-replay storm produced 0 duplicate audit rows; audit pipeline coherence (outbox shipped count == audit_events count exactly); webhook p95 = 1999ms (within Stripe-recommended ack budget). Bonus: a real user provisioned a real org during the audit window with full pipeline working end-to-end with no agent intervention. Two non-blocking findings flagged for backlog: **N7** Stripe Entitlements API returns empty in Sandbox (re-test on live to confirm WorkOS Add-on JWT-claim path); **N8** webhook handler error column lacks PG diagnostic detail (one-line fix). ADR-016 can flip from `Accepted` to `Active` immediately.
- Reference: [`operator-tasks/stripe-phase-1-2-cutover.md`](./operator-tasks/stripe-phase-1-2-cutover.md), [`adrs/ADR-016-subscription-ux-direction.md`](./adrs/ADR-016-subscription-ux-direction.md)
- Next review: only triggered by a P1+ incident or major Stripe API version migration

### 2026-04-22: Start with one authenticated product app

- Owner: architecture/product
- Status: active
- Summary: Eleva v3 will begin with one authenticated `apps/app` using route groups and RBAC rather than splitting into separate expert/patient/admin apps on day one.
- Reference: [`adrs/ADR-001-app-topology.md`](./adrs/ADR-001-app-topology.md)

### 2026-04-22: Bring `Eleva Diary` into the same monorepo later

- Owner: architecture/product
- Status: active
- Summary: The Expo mobile app should join the Eleva monorepo after shared auth/API/domain contracts are stable.
- Reference: [`mobile-integration-spec.md`](./mobile-integration-spec.md)

### 2026-04-22: Multi-zone routing is progressive, not day-one

- Owner: architecture/platform
- Status: active
- Summary: Keep multi-zone as a future optimization once routing/SEO/team needs justify it.
- Reference: [`master-architecture.md`](./master-architecture.md)

### 2026-04-22: Package manager — pnpm installer, bun as task runner (bun install banned)

- Owner: platform
- Status: active
- Summary: `pnpm` + Turborepo is the only installer and lockfile source of truth. Pin `"packageManager": "pnpm@<version>"`. Bun is allowed for `bun run` and `bun test`, never for install, to prevent lockfile drift between local and Vercel. Migration from current `bun.lock` + shadcn template is the first Phase 1 task.
- Reference: [`monorepo-structure.md`](./monorepo-structure.md), ADR-002

### 2026-04-22: Web analytics split — GA4 on apps/web, PostHog on apps/app

- Owner: product/platform
- Status: active
- Summary: Google Analytics 4 instruments the marketing website only. PostHog instruments the authenticated product only. No overlap. Consent banner gates both.
- Reference: [`vendor-decision-matrix.md`](./vendor-decision-matrix.md)

### 2026-04-22: Feature flags — Vercel Flags SDK + Edge Config

- Owner: platform
- Status: active
- Summary: Vercel Flags SDK is the API/adapter surface. Vercel Edge Config is the default backend provider. PostHog adapter reserved for experimentation flags. All flag reads go through `packages/flags`. Drops WorkOS as flag provider.
- Reference: [`feature-flag-rollout-plan.md`](./feature-flag-rollout-plan.md), ADR-008

### 2026-04-22: Notifications — two-lane architecture, Novu retired

- Owner: platform
- Status: active
- Summary: Lane 1 (transactional, PHI-aware) = Vercel Workflows → Resend + Twilio EU + Neon inbox + Expo push, owned by `packages/notifications` with `sendNotification` entrypoint. Lane 2 (marketing, PHI-free) = Resend Automations triggered via `triggerAutomation` with consent-gated Neon→Resend contact sync. No direct `resend`/`twilio` imports outside `packages/notifications`. Novu is retired.
- Reference: [`notifications-spec.md`](./notifications-spec.md), ADR-006

### 2026-04-22: SMS provider — Twilio EU subaccount

- Owner: platform
- Status: active
- Summary: Twilio EU subaccount is the SMS provider for Lane 1 high-urgency transactional notifications (booking confirmation, 24h reminder, day-of prompt, cancellation). Per-user preferences and quiet hours enforced in `packages/notifications`.
- Reference: [`notifications-spec.md`](./notifications-spec.md)

### 2026-04-22: Durable workflow orchestration — Vercel Workflows DevKit

- Owner: platform
- Status: active
- Summary: Vercel Workflows DevKit handles every durable flow (booking confirmation, reminders, payment→entitlement, payout, transcript→AI→review, invoice issuance, DSAR, crypto-shredding). Upstash QStash is scoped to periodic cron only (drift checks, nightly digests, monthly reconciliation). Upstash Redis handles slot reservation and rate-limit locks.
- Reference: [`workflow-orchestration-spec.md`](./workflow-orchestration-spec.md), ADR-007

### 2026-04-22: Stripe — Connect Express + Dynamic Payment Methods + Embedded Components + single webhook

- Owner: payments
- Status: active
- Summary: Stripe API pinned ≥ 2023-08-16. `payment_method_types` never hardcoded for booking checkout — Dynamic Payment Methods auto-show the right set per country (PT = card + MB WAY + wallets; EU = SEPA/iDEAL/Bancontact per country). Subscription Checkout limited to `card + sepa_debit` per ADR-016 (MB WAY/Multibanco are one-time-only). Enabled methods managed in Stripe Dashboard per environment. Two accounts (staging + production). Single `/webhooks/stripe` endpoint per env handles all event types (Payment + Subscriptions + Connect + Identity) with idempotency via `stripe_webhook_events`. UX uses Embedded Checkout for SaaS purchase + Customer Portal for management per ADR-016, plus Connect/Identity Embedded Components, Payment Element for booking checkout. `appearance` API themed to Eleva tokens. CSP allows Stripe domains.
- Superseded in part (2026-09-07): the booking-checkout method set is now fixed by D-14 (Payment Method Configuration `STRIPE_PMC_BOOKING`: `card` incl. wallets, `link`, `mb_way` only; Multibanco, SEPA Direct Debit, Klarna and every delayed-notification method off) and the launch currency by D-02 (EUR only). The "never hardcode `payment_method_types`" rule stands — the configuration decides, not a list in code.
- Superseded in part (2026-09-11): the "single `/webhooks/stripe` endpoint" clause is replaced by the two-endpoint contract in the Phase 06.0 entry (platform + `connect: true`). One dispatcher and one idempotency table remain.
- Reference: [`payments-payouts-spec.md`](./payments-payouts-spec.md), ADR-005, ADR-016

### 2026-04-22: Multibanco reference vouchers — excluded

- Owner: payments
- Status: active
- Summary: Multibanco voucher payments (7-day settlement + D3/D6/expiry reminder workflow) are out of scope for v3. MB WAY wallet (instant, Stripe-native) covers PT market. Revisiting requires a new ADR.
- Reference: [`payments-payouts-spec.md`](./payments-payouts-spec.md), ADR-005

### 2026-04-22: Marketplace monetization — hybrid (solo=commission, clinic=SaaS)

- Owner: product/commercial
- Status: active
- Summary: Segment-differentiated hybrid model grounded in Doctolib's EU health-marketplace precedent (€139/user/mo, 85% subscription revenue). Solo experts pay 15% commission per booking (reduced to 8% on Top Expert tier via Stripe Entitlements). Clinics/Orgs pay per-seat SaaS (Starter €99 + €39/seat; Growth €199 + €29/seat; Enterprise custom) with **zero commission** on member bookings (clinic Connect account receives 100% of booking, internal distribution is clinic's bookkeeping). Three-party revenue (clinic + Eleva + expert commission split) demoted to phase-2 opt-in behind `ff.three_party_revenue`.
- Reference: [`organization-and-clinic-model.md`](./organization-and-clinic-model.md), [`payments-payouts-spec.md`](./payments-payouts-spec.md), ADR-005

### 2026-04-22: Accounting — two-tier invoicing, TOConline + adapter registry

- Owner: payments/compliance
- Status: active
- Summary: Tier 1 (Eleva→Expert/Clinic) uses TOConline OAuth — series `ELEVA-FEE-{YYYY}` for per-booking solo commission invoices, series `ELEVA-SAAS-{YYYY}` for monthly clinic SaaS invoices, idempotency via Neon. Tier 2 (Expert→Patient) uses a cal.com-style adapter registry in `packages/accounting/expert-apps/` with adapters for TOConline, Moloni, InvoiceXpress, Vendus, Primavera, Manual/SAF-T (P1 seed = TOConline + Moloni + Manual). Expert onboarding forces a choice (auto or manual). Clinic→Expert third-leg invoicing = clinic's own bookkeeping, out of scope. IVA matrix in this 2026-04-22 entry is **superseded in part** by the accountant 2026-09-15 written reply (Aprovado com condições): do not treat PT=23% / EU-VIES=reverse-charge / EU-nonVIES=23% / non-EU=zero-rated as a fully signed automatic table. See D-03, D-09, and [`accountant-approval-2026-09-15.md`](./accountant-approval-2026-09-15.md).
- Reference: [`payments-payouts-spec.md`](./payments-payouts-spec.md), ADR-013

### 2026-04-22: Tenancy isolation — Neon RLS with `withOrgContext()`

- Owner: platform/security
- Status: active
- Summary: Neon Postgres with RLS enabled on every tenant-scoped table, enforced via `withOrgContext()` in `packages/db`. Two Neon projects: `eleva_v3_main` (application) and `eleva_v3_audit` (immutable audit stream). All queries set `org_id` via `SET LOCAL` inside the helper; RLS policies verify per-role access.
- Reference: [`compliance-data-governance.md`](./compliance-data-governance.md), ADR-003

### 2026-04-22: Video — Daily.co EU region

- Owner: platform
- Status: active
- Summary: Daily.co EU region for video sessions and transcripts. Transcripts are Eleva-owned records encrypted at rest (originally via WorkOS Vault references; **superseded in part 2026-09-07** — now `@eleva/encryption` envelope encryption per ADR-020). Transcript content never leaks into notifications, analytics, or AI-gateway logs.
- Reference: [`vendor-decision-matrix.md`](./vendor-decision-matrix.md), ADR-009

### 2026-04-22: Calendar OAuth ownership — Eleva, not WorkOS Pipes (reaffirmed)

- Owner: platform
- Status: superseded (see [2026-05-06: Calendar OAuth — WorkOS Pipes for credential management](#2026-05-06-calendar-oauth--workos-pipes-for-credential-management-supersedes-2026-04-22))
- Summary: `packages/calendar` owns Google + Microsoft OAuth, token refresh, event read/write, and webhook subscription. Tokens stored in WorkOS Vault. WorkOS Pipes is explicitly not used for calendar sync. Re-evaluated: keeping Eleva-owned protects booking-critical flows that need idempotent event creation with client-supplied IDs, multi-calendar busy/destination modeling, real-time freebusy, explicit token-expiry surfacing, and Pub/Sub cache invalidation — none of which Pipes exposes with the fidelity we need. WorkOS Pipes remains valid for identity-side integrations (SCIM, directory sync, SSO federation).
- Reference: [`vendor-decision-matrix.md`](./vendor-decision-matrix.md), ADR-004

### 2026-04-22 (revision): Public surface — app at root + API on subdomain + docs at `/docs`

- Owner: platform
- Status: active (supersedes the earlier 2026-04-22 multi-zone entry below)
- Summary: Revised the multi-zone model to match vercel.com / resend.com / linear.app conventions. Authenticated routes live at the `eleva.care` **root** (`/patient`, `/expert`, `/org`, `/admin`, `/settings`, `/callback`, `/logout`) — rewritten individually from the gateway to `apps/app`, which runs without a `basePath`. APIs (external webhooks, OAuth callbacks, session-aware endpoints like Stripe AccountSession) live on the dedicated **`api.eleva.care`** subdomain — separation of concerns, no `/api` path collisions with the product. Docs stay at `eleva.care/docs/*` for SEO authority (zone rewrite to `apps/docs`, `basePath: '/docs'`). Context-sensitive root: `/` with session 302-redirects to role home; `/` without session serves marketing; `/home` is the always-marketing escape hatch. Cookies scoped to `.eleva.care` keep gateway/app same-origin; CORS + credentials handle cross-origin calls to `api.eleva.care`. Reserved-paths list expanded (add `patient`/`expert`/`org`/`admin`/`settings`/`callback`/`logout`/`home`); `app` and `api` removed from the reserved list. ADR-014 revised in place.
- Reference: [`adrs/ADR-014-multi-zone-rewrites.md`](./adrs/ADR-014-multi-zone-rewrites.md), [`environment-matrix.md`](./environment-matrix.md), [`monorepo-structure.md`](./monorepo-structure.md), [`identity-rbac-spec.md`](./identity-rbac-spec.md), [`_context/blueprints/multi-zone-monorepo.md`](../../_context/blueprints/multi-zone-monorepo.md)

### 2026-04-22 (superseded): Public surface architecture — multi-zone rewrites, single canonical domain

- Owner: platform
- Status: superseded (see revision above, same day)
- Summary: Original multi-zone entry proposed `/app/*`, `/api/*`, `/docs/*` all as zone-rewrite prefixes under `eleva.care`. Revised on the same day to move APIs to `api.eleva.care` subdomain and drop the `/app` prefix so authenticated routes live at the root. Original text preserved below for historical reference.
- Original text: `eleva.care` is the only public domain. Gateway app `apps/web` owns the root and rewrites `/app/*`, `/api/*`, `/docs/*` to sibling Vercel projects via multi-zone. Sub-apps declare matching `basePath`. Internal Vercel project URLs (`elevacare-app.vercel.app`, etc.) serve `noindex` + `robots.txt` disallow OR 301 to canonical. Third-party-hosted surfaces (`status.eleva.care` BetterStack, `sessions.eleva.care` Daily) stay as subdomains. Single-domain cookies on `.eleva.care` eliminate CORS and cross-subdomain auth friction.

### 2026-04-22: Short URLs — cal.com style, username-first, `as-needed` locale

- Owner: product/platform
- Status: active
- Summary: Public profile URLs at `eleva.care/[username]` (experts and clinics share the root namespace), booking URLs at `eleva.care/[username]/[event-slug]`. Locale prefix `as-needed`: EN at root, PT/ES prefixed. Drop the `/e/` segment. Reserved-paths list in `@eleva/config/reserved-usernames.ts` (Sprint 1) enforced at signup, DB CHECK constraint, and admin tooling. Username format: 3-30 chars, lowercase `[a-z0-9-]`, no leading/trailing/consecutive hyphens. Event slugs case-insensitive unique per expert. Collision prevention across expert/clinic namespaces via shared unique constraint and reserved list.
- Reference: [`identity-rbac-spec.md`](./identity-rbac-spec.md), [`scheduling-booking-spec.md`](./scheduling-booking-spec.md), [`search-and-discovery-spec.md`](./search-and-discovery-spec.md)

### 2026-04-22: PR review gate — CodeRabbit AI required before merge

- Owner: platform
- Status: active
- Summary: `.coderabbit.yaml` at repo root drives default review config. GitHub branch protection on `main` requires the `coderabbit` status check in addition to lint/typecheck/Vitest/Playwright smoke/boundary lint/i18n parity/RLS isolation test. PR author must acknowledge or address every CodeRabbit comment (reply or fix) before merge. Documented in [`contribution-workflow.md`](./contribution-workflow.md).
- Reference: [`implementation-sprints.md`](./implementation-sprints.md) Global Rules + Sprint 0

### 2026-04-22: Audit write pipeline — transactional outbox between Neon main and audit projects

- Owner: platform/security
- Status: active
- Summary: Two Neon projects stay (`eleva_v3_main` + `eleva_v3_audit`). `withAudit(action, entity, fn)` writes domain rows **and** `main.audit_outbox` row in the same main-DB transaction — atomic commit preserves transactional integrity across the physically separated audit store. `auditOutboxDrainer` Vercel Workflow (ADR-007) copies outbox rows to `eleva_v3_audit.audit_events` with at-least-once delivery (idempotent on pre-generated `audit_id` UUID); marks outbox row `shipped`. Shipped rows purged after 90 days. Audit DB RLS: INSERT via drainer credentials only; SELECT filtered by `org_id` OR `audit:view_all` capability; UPDATE/DELETE revoked. Hash-chain option (prev_hash + row_hash) additive in Sprint 7 for ISO 27001 / SOC 2 integrity evidence. Compliance-control mapping (GDPR Art. 30/17, ISO 27001 A.12.4, SOC 2 CC7.3) recorded in compliance spec.
- Reference: [`adrs/ADR-003-tenancy-and-rls.md`](./adrs/ADR-003-tenancy-and-rls.md), [`compliance-data-governance.md`](./compliance-data-governance.md)

### 2026-04-22: DNS management — Vercel Domains for `eleva.care`

- Owner: platform
- Status: active
- Summary: Vercel manages the entire DNS for `eleva.care` (A/AAAA/CNAME/MX/TXT including SPF/DKIM/DMARC/BIMI). Locked subdomain split: `eleva.care` → `apps/web`, `app.eleva.care` → `apps/app`, `api.eleva.care` → `apps/api` (all webhooks + server callbacks), `docs.eleva.care` → `apps/docs`, `status.eleva.care` → BetterStack, `sessions.eleva.care` → Daily.co branded CNAME, `*.preview.eleva.care` wildcard for PR previews. Staging mirrors this with `staging-` prefix. Wildcard SSL on `*.eleva.care`.
- Reference: [`environment-matrix.md`](./environment-matrix.md), [`monorepo-structure.md`](./monorepo-structure.md)

### 2026-04-22: RBAC backbone — WorkOS `admin`/`member` defaults + capability bundles

- Owner: platform
- Status: superseded in part (2026-09-07, ADR-021): the `admin`/`member` seniority model and `(org_type, role)` label derivation stay; WorkOS as the role store and `infra/workos/rbac-config.json` are replaced by Better Auth `organization` roles + `packages/auth/src/permissions.ts`
- Summary: Eleva uses WorkOS's default `admin` and `member` roles as **org-seniority** (not product labels). Product labels are derived from `(org_type, workos_role)` plus capability bundles loaded from `infra/workos/rbac-config.json`. Patient = `admin` of personal org; solo expert = `admin` of solo org; clinic admin = `admin` of clinic org; expert-in-clinic = `member` of clinic org; Eleva staff = `admin` of a single internal `eleva-operator` org with cross-org capability grants.
- Reference: [`identity-rbac-spec.md`](./identity-rbac-spec.md), ADR-003

### 2026-04-22: Launch market — Portugal-first

- Owner: product/compliance
- Status: active
- Summary: v3 launches Portugal-first. Launch requirements: PT/EN/ES locales, MB WAY + Stripe Tax PT, NIF collection, TOConline Tier 1 invoicing with pilot expert green, consent banner, ERS PT compliance docs published at `apps/docs/compliance/portugal/`, Daily/Neon/Resend/WorkOS EU regions confirmed, DSAR workflow tested, Vault crypto-shredding test passing, Tier 2 invoicing registry with ≥2 adapters (TOConline expert-side + Moloni) production-tested, Become-Partner admin verification enforcing invoicing choice.
- Reference: [`compliance-data-governance.md`](./compliance-data-governance.md), [`roadmap-and-milestones.md`](./roadmap-and-milestones.md), ADR-012

### 2026-05-05: Onboarding, admin verification, and expert finance platform

- Owner: platform/product
- Status: active
- Summary: Expert onboarding is a multi-step wizard (Profile, Stripe Connect, Identity Verification, Invoicing Setup, First Event Type). Admin Become-Partner flow provisions org + expert profile + Stripe Connect account on approval. Finance surface exposes invoicing status and Stripe payout/balance dashboards. API layer (`apps/api`) handles OAuth callbacks, adapter status, and Stripe Identity session creation with CORS, RLS, and capability checks. Invoicing choice is enforced at onboarding via the Tier 2 adapter registry (`packages/accounting`). Multi-step wizard is the sole onboarding entry point; admin approval is required before an expert can onboard; API surface requires CORS for cross-origin `app.eleva.care` to `api.eleva.care` calls.
- Reference: [`adrs/ADR-005-payments-and-monetization.md`](./adrs/ADR-005-payments-and-monetization.md), [`adrs/ADR-013-accounting-integration.md`](./adrs/ADR-013-accounting-integration.md), [`payments-payouts-spec.md`](./payments-payouts-spec.md)

### 2026-05-06: Calendar OAuth — WorkOS Pipes for credential management (supersedes 2026-04-22)

- Owner: platform
- Status: superseded in part (2026-09-07, ADR-017): credential management moves from WorkOS Pipes to Better Auth `account` rows (`getProviderAccessToken` in `@eleva/auth`); `packages/calendar` still owns the Google/Microsoft API surface
- Supersedes: [2026-04-22: Calendar OAuth ownership — Eleva, not WorkOS Pipes](#2026-04-22-calendar-oauth-ownership--eleva-not-workos-pipes-reaffirmed)
- Summary: Calendar OAuth credential management (token storage, refresh, revocation) is delegated to WorkOS Pipes. `packages/calendar` retains ownership of the Google/Microsoft API surface (event create/read/delete, freebusy, webhook subscriptions) but no longer manages raw tokens directly — instead it requests access tokens from WorkOS Pipes via the user's `workosUserId` and provider slug. This aligns with the ADR-004 amendment (2026-05) and the scheduling-booking-spec §Calendar Integration. The April decision's rationale about needing fidelity for booking-critical flows remains valid for the API layer; the change is purely about who stores/refreshes the OAuth credentials, not who calls the calendar APIs.
- Reference: [`adrs/ADR-004-scheduling-and-calendar-oauth.md`](./adrs/ADR-004-scheduling-and-calendar-oauth.md) (amended 2026-05), [`scheduling-booking-spec.md`](./scheduling-booking-spec.md)

### 2026-05-06: Tech-debt backlog governance — PR #7 code review triage

- Owner: platform
- Status: active
- Summary: Triaged 20+ findings from the PR #7 code review against [`tech-debt-backlog.md`](./tech-debt-backlog.md). Fixed 11 still-valid issues (auth proxy SDK primitives, slot-picker race conditions and missing deps, timezone input validation, calendar busy-source whitelist, email JSON-LD rendering, booking-context email guard, accounting error logging, reserve-slot error fallback). Deferred 5 items requiring infrastructure or schema migrations: (1) accounting callback PKCE server-side opaque state (Sprint 7+), (2) persist `expertIntegrationId`/`externalCalendarId` in sessions table (Sprint 7), (3) composite FK on `expert_integrations` child tables (Sprint 7), (4) ICS VTIMEZONE generation (Sprint 7+), (5) external busy-time cache for public booking funnel (Sprint 5+). Skipped 4 items already tracked or assessed: `scheduleId` composite FK (Item #5), WorkOS disconnect lifecycle (Item #12), `findPart` throw-vs-fallback (verify step catches mismatches), duplicate outside-diff comments. RLS policy updates (Items #2–4) and composite-FK changes (Items #5, #15–17) are planned for batched migrations per the schema-and-migration-rules policy.
- Reference: [`tech-debt-backlog.md`](./tech-debt-backlog.md), [`schema-and-migration-rules.md`](./schema-and-migration-rules.md)

### 2026-05-18: Subscription UX — Embedded Checkout + Customer Portal (supersedes ADR-005 UX)

- Owner: payments
- Status: active
- Supersedes: 2026-04-22 Stripe UX subsection of ADR-005 ("Custom Eleva UI + Payment Element + no Customer Portal redirect").
- Summary: Subscription purchase flow uses Stripe **Embedded Checkout** + **Customer Portal** for management instead of a custom Eleva UI + Payment Element. Multi-admin attribution closed via `withAudit({ entity: "billing_portal", action: "session_minted" })` correlated with webhook events. Subscription `payment_method_types` pinned to `["card", "sepa_debit"]` (MB WAY/Multibanco are one-time-only). Booking checkout, Connect Embedded Components, Identity, and the Appearance API mapping remain unchanged from ADR-005.
- Reference: [`adrs/ADR-016-subscription-ux-direction.md`](./adrs/ADR-016-subscription-ux-direction.md), [`adrs/ADR-005-payments-and-monetization.md`](./adrs/ADR-005-payments-and-monetization.md)

### 2026-05-18: API-First, Agentic-First, and Secure Architecture

- Owner: engineering
- Status: active
- Summary: Adopted an API-first, agentic-first, and secure-by-default architecture. All mutating business logic is callable via HTTP endpoints in `apps/api`, every endpoint supports dual auth (session + Bearer) with deterministic JSON error codes, and every route explicitly declares its auth model with rate limiting and Zod validation required. BotID is enforced on public-facing mutations.
- Core principles: API-first, Agentic-first, Secure-by-default
- Key consequences: migration of inline DB writes from Server Actions to domain package functions or API calls; standardized error envelope; OpenAPI spec as source of truth.
- Reference: [`api-first-architecture.md`](./api-first-architecture.md)
- Primary affected artifacts: `apps/api/src/lib/auth.ts` (requireApiAuth), `apps/api/src/lib/rate-limit.ts`, `apps/api/src/lib/bot-protection.ts`, `apps/api/src/lib/openapi.ts`, `packages/api-client` schemas

### 2026-09-07: Execution plan supersedes roadmap and sprint plan for sequencing

- Owner: engineering
- Status: active
- Supersedes: `roadmap-and-milestones.md` and `implementation-sprints.md` as the sequencing source of truth (both kept for history).
- Summary: `docs/eleva-v3/execution-plan/` is the authoritative build plan: phases 0-16, one branch (`phase-NN/<slug>`) = one PR = one CodeRabbit loop (CLI before the PR via `pnpm review` / `pnpm review:branch`, GitHub App on the PR) per phase, and a self-contained copy-paste prompt per phase. `index.html` is generated from the Markdown (`pnpm docs:execution-plan:html`). commitlint gains scopes `plan`, `p0`-`p16`, `p16.1`-`p16.16`.
- Reference: [`execution-plan/README.md`](./execution-plan/README.md), [`contribution-workflow.md`](./contribution-workflow.md)

### 2026-09-08: Better Auth spike 02.0 pins 1.7.3 and disables implicit Google linking

- Owner: engineering
- Status: active
- Summary: PR 02.0 proved Better Auth **1.7.3** on Neon branch
  `spike-02-better-auth` / database `auth_spike`. Catalog pins for 02.1:
  `better-auth`, `@better-auth/passkey`, `@better-auth/api-key`,
  `@better-auth/drizzle-adapter` at 1.7.3. `accountLinking.disableImplicitLinking`
  is required (ADR-017) — the Phase 2 prompt now includes it. Default JWT alg is
  EdDSA; JWTs from `/auth/token` are short-lived (`15m`) and
  **non-revocable** (JWKS only — no session-table check after verify);
  `GET /auth/ok` is not a vendor route; `adminRoles: ["platform_admin"]`
  requires `roles.platform_admin`; `@better-auth/cli` 1.4.22 must not generate
  1.7 schema. The throwaway `packages/auth/spikes/` instance is exempt from
  `withAudit` (isolated `auth_spike` has no `audit_outbox`); 02.1 deletes the
  folder and wraps the real hook. Passkey attestation is 02.2, not a 02.0
  gate.
- Reference: [`spikes/02-better-auth.md`](./spikes/02-better-auth.md),
  [`execution-plan/phases/02-better-auth-foundation.md`](./execution-plan/phases/02-better-auth-foundation.md)

### 2026-09-08: Better Auth clients and account UI (Phase 02.2)

- Owner: engineering
- Status: active
- Summary: Frontends use `@eleva/auth/client` (`createAuthClient` against
  `${NEXT_PUBLIC_API_URL}/auth`) and `getSession()` via
  `@eleva/api-client` `GET /auth/get-session`. Proxy optimistic auth uses
  `getSessionCookie` (no DB). Account hosts `/login`, `/signup`,
  `/verify-email`, `/reset-password`, `/two-factor`, `/logout`. Org switch
  calls `POST /organizations/active`. WorkOS Widgets CSS/config is removed
  from `@eleva/dashboard`. Residual WorkOS provisioning helpers stay until
  Phase 3.
- Reference:
  [`execution-plan/phases/02-better-auth-foundation.md`](./execution-plan/phases/02-better-auth-foundation.md)

### 2026-09-08: Phase 1.2 CI merge gates

- Owner: engineering
- Status: active
- Summary: required checks on `main` now include `lockfile-guard`, `lint`,
  `typecheck`, `build`, `test`, `i18n-parity`, `gitleaks`, `e2e-smoke`, and
  `neon-branch-migrate-and-rls` (plus `coderabbit`). Same-repo PRs fail the
  Neon job when `NEON_API_KEY` / `NEON_PROJECT_ID` are missing so tenant
  isolation cannot skip. Fork PRs skip the live branch (secrets unavailable).
- Reference: [`contribution-workflow.md`](./contribution-workflow.md),
  [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml),
  [`.github/workflows/e2e.yml`](../../.github/workflows/e2e.yml),
  [`.github/workflows/neon-branch.yml`](../../.github/workflows/neon-branch.yml)

### 2026-09-08: Phase 1.1 authored ADR-017..021 and ADR-023

- Owner: engineering
- Status: active
- Summary: Phase 1.1 (`phase-01.1/adrs-handbook`) writes the ADR documents that
  formalise the 2026-09-07 direction (this does not reopen those decisions),
  rewrites `identity-rbac-spec.md`, updates the handbook Current Canon, replaces
  WorkOS Cursor rules/skills with Better Auth / Daily / encryption, and adds the
  RLS taxonomy + localized-column contract + `security-traceability.md` skeleton.
  Canonical staging host is `dev.eleva.care` (API `api.dev.eleva.care`);
  `staging.eleva.care` is a historical alias to retire (callbacks, CORS,
  webhooks). The former `rbacDriftCheck` QStash job is not in the catalog
  (RBAC is code, ADR-021). Calendar workers persist Better Auth `account.id` and
  call `auth.api.getAccessToken({ body: { accountId, userId } })`
  (`calendar-integration-spec.md`). CI foundations (Playwright, Neon branch,
  gitleaks, i18n parity, audit migrations) are Phase 1.2.
- Reference: [`adrs/ADR-017-better-auth-identity.md`](./adrs/ADR-017-better-auth-identity.md)
  through [`ADR-023-plate-rich-text-editor.md`](./adrs/ADR-023-plate-rich-text-editor.md),
  [`execution-plan/phases/01-rebaseline-adrs-ci.md`](./execution-plan/phases/01-rebaseline-adrs-ci.md)

### 2026-09-07: Identity, video, encryption, RBAC and migration direction for v3 (ADR-017..021 authored in Phase 1)

- Owner: engineering
- Status: **accepted** — decided 2026-09-07 and locked for the execution plan; Phase 1 only writes the ADR documents (ADR-017..021) that formalise it, it does not reopen the decision. Earlier entries that assume WorkOS are superseded in part **as of this entry**, not once the ADRs land: [2026-04-22 Video — Daily.co EU region](#2026-04-22-video--dailyco-eu-region) (transcripts encrypted with `@eleva/encryption` envelope encryption, not WorkOS Vault; ADR-009 references to WorkOS Vault read as ADR-020), [2026-04-22 RBAC backbone](#2026-04-22-rbac-backbone--workos-adminmember-defaults--capability-bundles) (roles/capabilities come from Better Auth `organization` + `packages/auth/src/permissions.ts`, not `infra/workos/rbac-config.json`), and [2026-05-06 Calendar OAuth — WorkOS Pipes](#2026-05-06-calendar-oauth--workos-pipes-for-credential-management-supersedes-2026-04-22) (tokens now managed by Better Auth `account` rows).
- Supersedes **in part**: ADR-004 — only its WorkOS Pipes credential transport and its Google Meet link assumption; the Eleva-owned Google/Microsoft calendar OAuth and the cal.com-inspired scheduling model stay and Phase 4 builds on them; ADR-015 — only the "single WorkOS Application" assumption; the role-focused multi-app split stays; plus the WorkOS Vault/Pipes assumptions in `compliance-data-governance.md` and `calendar-integration-spec.md`. Phase 1 adds "Superseded in part by ADR-017/018/020" banners to ADR-004 and ADR-015 rather than retiring them.
- Summary:
  - **ADR-017 Identity**: self-hosted Better Auth in `apps/api` (`api.eleva.care/auth/*`), Drizzle adapter, `auth` schema on the main Neon project, plugins `organization`, `admin`, `twoFactor`, `passkey`, `magicLink`, `bearer`, `jwt`, `apiKey`, `openAPI`, `nextCookies`; session cookie on `.eleva.care`; frontend apps never instantiate the auth server. Neon managed Better Auth rejected (Beta, partial organization plugin, no MFA/hooks).
  - **ADR-018 Video**: Daily.co only (standard Daily domain; branded `sessions.eleva.care` deferred); Google/Microsoft calendars remain for busy-time and destination sync.
  - **ADR-019 Migration**: import MVP data (users, orgs, experts, bookings, payout ledger, records) into v3 with a DNS cutover; same Stripe platform account.
  - **ADR-020 Encryption**: envelope encryption in `@eleva/encryption` (AES-256-GCM, per-org DEK wrapped by a versioned KEK from env, `org_data_keys`, crypto-shred = delete DEK); OAuth tokens encrypted by Better Auth.
  - **ADR-021 RBAC**: single source of truth in code (`packages/auth/src/permissions.ts`); product label derived from `(organization.type, member.role)`.
  - **Staff-only locale exception**: `apps/admin` ships `en` + `pt` only (Eleva staff surface); all member/expert/clinic-facing surfaces keep `pt`/`en`/`es`. Enforcement lives in `packages/config/src/i18n-locales.ts` (`REQUIRED_LOCALES_BY_APP`), which `scripts/check-i18n-parity.mjs` (Phase 1) reads instead of assuming `pt`/`en`/`es`; the universal prompt hard constraint in `execution-plan/README.md` section 7 names this exception.
- Reference: [`execution-plan/README.md`](./execution-plan/README.md) section 2, [`execution-plan/phases/01-rebaseline-adrs-ci.md`](./execution-plan/phases/01-rebaseline-adrs-ci.md), [`execution-plan/phases/02-better-auth-foundation.md`](./execution-plan/phases/02-better-auth-foundation.md)

### 2026-09-07: `@eleva/ui` primitives move from Radix UI to React Aria Components (ADR-022)

- Owner: engineering
- Status: active
- Summary: `@eleva/ui` regenerated from the shadcn `aria-luma` style on `react-aria-components`; `radix-ui`, `cmdk`, `react-hook-form` dropped; `navigation-menu`/`form` deleted, `field` + `checkbox-field` added. `@eleva/dashboard` mounts `AppRouterProvider` (relative hrefs → `router.push`, absolute → hard navigation for cross-zone). Consumers in `apps/web`, `apps/account`, `apps/expert` migrated to React Aria props (`isDisabled`, `onPress`, `isOpen`, `selectedKey`). Done before Phase 2 so all new v3 UI is written once against the final primitive layer.
- Reference: [`adrs/ADR-022-react-aria-ui-primitives.md`](./adrs/ADR-022-react-aria-ui-primitives.md), [`design-system-spec.md`](./design-system-spec.md)

### 2026-09-07: Rich text = Plate in a single `@eleva/editor` package (ADR-023, authored in Phase 1)

- Owner: engineering + product
- Status: accepted
- Summary: every rich-text surface (expert bios, event-type descriptions, location instructions, clinical notes, reports, the template library, clinic pages) uses Plate through `packages/editor`; Plate JSON stored in `jsonb` with server-derived sanitized HTML and plain text; `platejs`/`@platejs/*`/`slate*` are importable only inside `packages/editor`, and `@radix-ui/*` is allowed there as an ADR-022 exception (the other ADR-022 exception, `@radix-ui/themes` as the WorkOS Widgets peer, is transitional and ends in Phase 3). AI writing help (improve, shorten, fix grammar, translate) runs through `@eleva/ai` over the Vercel AI Gateway with the `approved-models` allow-list; the clinical context is enabled only in Phase 10 with zero-retention models. Tiptap (Pro licensing for AI/comments), Lexical (thinner ecosystem) and per-app Markdown textareas were rejected.
- Reference: [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md), [`execution-plan/phases/10-records-crm-ai.md`](./execution-plan/phases/10-records-crm-ai.md), [`monorepo-structure.md`](./monorepo-structure.md)

### 2026-09-07: Offer model — event type = service, delivery modes carry how/where/language/price/schedule

- Owner: product + engineering
- Status: accepted
- Summary: health licences are national while video consultations are not, and one practice mixes online, phone and several physical addresses with different calendars and prices. `event_types` keeps the service (kind `clinical|non_clinical`, defaults, policies, visibility); one or more `event_type_modes` carry `mode online|phone|in_person`, location, schedule, price/duration overrides, `country_scope` (worldwide or ISO list) and `languages`. Expert practice scope (`practice_country`, `service_countries`, `languages`, `worldwide_remote`, `accepting_bookings`) is the legal universe modes must fit; invariants live in `@eleva/scheduling` and are enforced on publish and at booking time (`assertModeBookable`). Busy time is shared across all modes of one expert. Private booking links (`booking_links`, hashed token, expiry, uses, schedule and price overrides) bypass a closed agenda but never the invariants. Experts own an Eleva calendar with a read-only ICS feed and may connect zero or many external calendars (per-calendar busy toggle; destination default overridable per event type and per mode). Supersedes the single `session_mode`/`worldwide_mode`/`languages` columns on `event_types` and the per-event-type `event_locations` table (folded into `expert_practice_locations`).
- Reference: [`scheduling-booking-spec.md`](./scheduling-booking-spec.md), [`execution-plan/phases/04-public-marketplace-booking.md`](./execution-plan/phases/04-public-marketplace-booking.md), [`execution-plan/phases/04b-expert-offer-builder.md`](./execution-plan/phases/04b-expert-offer-builder.md)

### 2026-09-07: CodeRabbit review loop cap and PR size targets

- Owner: engineering
- Status: accepted
- Summary: the CLI loop is bounded — `pnpm review` max 3 rounds, `pnpm review:branch` max 2, GitHub App max 2 fix-and-push rounds. Exit early on a clean round or when fewer than 3 Minor/Trivial findings remain; exit at the cap only with zero Critical/Major (a Critical/Major still open at the cap means the PR is too big: split and restart). Leftover Minor/Trivial go to the PR body "Deferred findings" table and, when real work, a Phase 16 row. PR size target <= 400 changed lines / <= 30 files; split above 800 / 60. Rationale: after 14 rounds on the plan PR each round kept surfacing 8-10 wording findings on freshly touched text; reviews are generative on large diffs and never reach a literal zero, while small PRs converge in 1-2 rounds. The design quality bar (rule 10) was recorded in the same change.
- Reference: [`execution-plan/README.md`](./execution-plan/README.md) section 4 rules 1, 4, 6, 10; [`contribution-workflow.md`](./contribution-workflow.md); `.cursor/skills/coderabbit-review/SKILL.md`

### 2026-09-07: Execution-plan contract tightenings from the Phase 0 review loop

- Owner: engineering
- Status: accepted
- Summary: the Phase 0 CodeRabbit loop locked several cross-phase contracts that previous documents left ambiguous. (1) Payout states: `payout_states.status` = `pending|scheduled|approval_required|transferred|paid_out|failed|held|reversal_pending|reversed` is the SSOT (`reversal_pending` added by the 2026-09-07 amendment: refund succeeded, transfer reversal not yet confirmed) (Phase 6 and `payments-payouts-spec.md` identical); a hold records `held_from_status` and a dispute won or a hold release restores it — there is no `released` state. (2) Notifications: one `sendNotification({ kind, recipient, orgId?, ctx, idempotencyKey, channelsOverride? })` contract; urgency belongs to `NOTIFICATION_KINDS[kind]`; e-mail is an idempotent provider submission (Resend `Idempotency-Key` = delivery row id, 24 h dedupe), SMS is at-least-once with Twilio status callback + per-delivery `Ref` body-fingerprint reconciliation; disputes and manual holds go to `held` (never `approval_required`) as a `hold_reasons` set, and the row returns to `held_from_status` only when every reason is cleared. (3) Tier 1 invoice retry policy is two-stage (5 fast attempts -> `failed` + alert; 10 sweep attempts -> `dead_lettered` + admin flag). (4) Daily: delegate removal ejects + bans at the provider; webhook transitions are ordered by event time (`sessions.last_event_at`, monotonic status); room creation reconciles lost responses from Eleva-owned intent (`room_create_attempt_at`, `room_attempt_seq`, `room_fingerprint_exp`) matched against the listed rooms' `nbf`/`exp` — room properties have no `meta`, so there is no provider-side handle (supersedes the earlier `room_request_id`-in-`meta` design, 2026-09-07 amendment) — and otherwise lands in `room_unresolved`. (5) Private booking links claim a use inside the durable reservation transaction, after the slot lock. (6) Migration deltas key on the MVP source snapshot (`migration_runs.source_watermark`), never the target completion time; Phase 15 production configuration is gated one mutation at a time (ADR-019). (7) CodeRabbit: the App's 100-file cap is the only file cap; the loop caps are 3 `pnpm review` rounds, 2 `pnpm review:branch` rounds and 2 GitHub App rounds, exiting only with zero open Critical/Major and every remaining Minor/Trivial recorded in the PR body "Deferred findings" table; the PR-size targets of `execution-plan/README.md` section 4 rule 1 (<= 30 files / 400 lines) apply to every prompt; hourly allowance recorded (Advanced trial 10/dev/h until 21 Sep 2026, then Team 8 or Essentials 5).
- Reference: execution-plan phases 4, 6, 7, 8, 9, 12, 14, 15; [`payments-payouts-spec.md`](./payments-payouts-spec.md) "Payout States"; [`notifications-spec.md`](./notifications-spec.md) entrypoint.

### 2026-09-07: Execution-plan amendment from the external engineering review (D-01..D-14)

- Owner: engineering (plan), named owners per decision below
- Status: active — accepted 2026-09-07 by Rodrigo Barona (founder); this entry records the
  amendment itself, the D-NN entries below carry their own sign-off
- Summary: an external engineering evaluation of the execution plan (kept verbatim at
  [`execution-plan/reviews/2026-09-07-external-engineering-review.md`](./execution-plan/reviews/2026-09-07-external-engineering-review.md),
  disposition per finding in
  [`execution-plan/reviews/2026-09-07-review-response.md`](./execution-plan/reviews/2026-09-07-review-response.md))
  was folded into the plan as one amendment PR. Structural changes: PR-level dependencies and
  approval gates (README section 4 rules 11-13, including environment mutation rules and the
  no-vendor-call-inside-a-transaction rule), spike PRs 02.0 / 06.0 / 07.0 / 09.0, the security
  baseline moved to the phases that create the risk (Phase 13 verifies, does not introduce),
  recording/transcription stripped from Phase 10 into Phase 16.8, refund + transfer-reversal
  contract corrected for separate charges and transfers, `computeSettlement` as the financial
  calculation contract, DB exclusion constraint as the booking consistency boundary,
  `consents` / `public_handles` / per-subscriber outbox deliveries created in Phase 4 PR 04.1,
  rollback narrowed to an acceptance point. The decisions below are the **approval gates**; each
  is `proposed` until its owner signs, and the phase file names the PR that cannot open before
  that. Sign-off is recorded by editing the status and adding the date and name in place.
- Reference: [`execution-plan/README.md`](./execution-plan/README.md) section 4 rule 12 (gate table)

### 2026-09-07: Phase 1 security baseline contracts (RLS policy classes, secret scanning, traceability, localized columns)

- Owner: engineering (security), DPO informed
- Status: accepted (documentation + CI contracts; the controls themselves are implemented by the phases named in `security-traceability.md`)
- Summary: Phase 1 fixes four contracts that later phases build on. (1) **RLS policy classes**: every tenant table declares one of the seven classes (`tenant-owned`, `dual-organization`, `owner-user-visible`, `participant-visible`, `staff-only`, `public-read`, `service-only`) documented in `schema-and-migration-rules.md`; `rls-classes.test.ts` (Phase 1.2) proves each class with a fixture and positive/negative assertions. (2) **Secret scanning**: `gitleaks` runs in CI with the repo `.gitleaks.toml`; a hit fails the job (Phase 1.2). (3) **Security traceability**: `docs/eleva-v3/security-traceability.md` maps every control to the phase that introduces it, the test that enforces it and the evidence link; Phase 13 CI fails when a control row has no enforcing check. (4) **Localized columns**: `LocalizedText` / `LocalizedRichText` (JSONB keyed by `Locale`, one row per entity, Zod-validated, sibling `_source_locale`) are the only storage shape — the duplicate `LocalizedString` type is deleted in PR 04.1.
- Reference: [`execution-plan/phases/01-rebaseline-adrs-ci.md`](./execution-plan/phases/01-rebaseline-adrs-ci.md), [`security-hardening-checklist.md`](./security-hardening-checklist.md)

### 2026-09-07: Admin dual-control kinds, distinct `analytics` consent, imported-consent semantics, rollback acceptance point

- Owner: engineering (Phase 12/13/14 contracts); finance for the refund threshold (D-06); DPO for consent semantics (informed)
- Status: accepted (plan contracts — implementation is verified by the phase tests named below)
- Review date: 2026-09-21 for the dual-control threshold default (`ADMIN_DUAL_CONTROL_REFUND_CENTS = 20000`) and the analytics-consent default (denied); the rest is structural
- Summary: (1) **Dual control (Phase 12)** is required for exactly six admin action kinds, mapped route-by-route in `packages/auth/src/admin-actions.ts`: `payment.refund_large` (above the threshold), `payout.release` (from `held`), `expert.commission_override`, `partner.approve_clinical` (clinical specialties), `expert.ban_with_future_bookings` (suspend/ban with confirmed future bookings), `record.break_glass_decrypt`; every other admin mutation is single-actor with a mandatory reason. Adding a kind = map row + table-driven test + audit-union entry. (2) **`analytics` is a distinct consent kind** (Phase 13), separate from `marketing`: PostHog/GA4 stay off until it is granted; it is never inferred from marketing or from a legacy field. (3) **Imported consents (Phase 14)** keep their MVP acceptance timestamp, `source = import`, document version tagged `legacy`; `analytics`, `ai_processing` and `session_recording` are never imported; the mapper (`infra/migration/src/map/consents.ts`) is deny-by-default and fails the run on an unmapped legacy field. (4) **Rollback boundary (Phase 14/15)**: `CUTOVER_ACCEPTANCE_TS = min(CUTOVER_TS + 48 h, first executed payout)`; before it, rollback to the MVP is a rehearsed runbook; after it, issues are fixed forward — no rollback path exists once money has moved.
- Reference: [`execution-plan/phases/12-admin-console.md`](./execution-plan/phases/12-admin-console.md), [`execution-plan/phases/13-hardening-observability.md`](./execution-plan/phases/13-hardening-observability.md), [`execution-plan/phases/14-mvp-migration.md`](./execution-plan/phases/14-mvp-migration.md), [`execution-plan/phases/15-launch-cutover.md`](./execution-plan/phases/15-launch-cutover.md)

### D-01 (2026-09-07): `pt-BR` retired as a locale; alias to `pt`; no `fr` now

- Owner: product (founder)
- Status: active — decided 2026-09-07 by Rodrigo Barona (founder, product owner) during the
  review of the external evaluation; recorded by engineering
- Summary: the `Locale` union in `@eleva/config` is `pt | en | es`; `apps/web/src/proxy.ts`
  answers `/pt-BR/*` with a 301 to `/pt/*` (query preserved) so indexed MVP URLs keep working;
  hreflang `pt/en/es` + `x-default`; no `pt-BR` message files anywhere (the i18n parity checker
  fails on a stray one). `fr` is not added: no content, experts, legal pages or native reviewer;
  adding a locale later is message files plus a reviewer, not architecture. Brazil returns as a
  content + payments discovery item (Phase 16.2). Blocks: Phase 4 PR 04.2.
- Reference: [`execution-plan/phases/04-public-marketplace-booking.md`](./execution-plan/phases/04-public-marketplace-booking.md) (SEO), [`execution-plan/phases/01-rebaseline-adrs-ci.md`](./execution-plan/phases/01-rebaseline-adrs-ci.md) (parity checker)

### D-02 (2026-09-07): EUR-only launch

- Owner: founder + finance
- Status: active — working pre-launch decision recorded 2026-09-09 by Rodrigo
  Barona (founder, product owner). Not a production finance sign-off. Re-sign
  before go-live.
- Review date: 2026-09-21 (re-sign with finance before production)
- Summary: `CHECK (currency = 'EUR')` on `event_types` and `event_type_modes`; the Stripe call
  still reads `currency` from the reservation snapshot, so lifting the CHECK later is the whole
  multi-currency change on the payment path. Blocks: Phase 4 PR 04.2.
- Reference: [`execution-plan/phases/04-public-marketplace-booking.md`](./execution-plan/phases/04-public-marketplace-booking.md), [`payments-payouts-spec.md`](./payments-payouts-spec.md) settlement matrix

### D-03 (2026-09-07): Commission is VAT-inclusive — the expert nets the headline

- Owner: accountant (`Manolo (MB)`) for the
  2026-09-15 written reply; founder recorded the working pre-launch payout
  default on 2026-09-12
- Status: active — **Aprovado** (commission / issuance-timing model),
  2026-09-15, `Manolo (MB)`, with the
  commercial-terms condition below. Founder working pre-launch (2026-09-12)
  still unblocks PR 06.1. This **is** the accountant reply for the commission
  example and issuance-not-tied-to-payout rule; it is **not** a founder
  D-03–D-06 substitute for remaining fiscal-parameter confirmation. IVA
  matrix and automatic issuance: **Aprovado com condições** (see the
  2026-09-15 accountant entry). Does **not** unlock PR 07.1 automatic
  production issuance. Founder 2026-09-17 unblocks 07.1 **engineering**
  of the IVA matrix in code.
- Review date: ELEVA series communication + remaining Manolo confirmation
  of live tax codes/rates/legal mentions before 07.1 production issuance.
  D-04 / D-05 / D-06 stay founder working pre-launch until finance/legal
  re-sign.
- Summary: the advertised commission (15% / 8% / 0%) is the gross amount
  deducted from the professional, including IVA when due. Accountant
  2026-09-15 example, with no other deductions: 100,00 € booking, 15,00 €
  total commission, professional receives 85,00 €; with 23% IVA the
  commission is 12,20 € taxable base + 2,80 € IVA; in reverse charge
  (autoliquidação) it is 15,00 € taxable base, with no IVA charged by Eleva.
  This model must appear clearly in the commercial terms. Issuance does not
  depend on payout (repasse) to the professional; issuance at collection must
  respect when the commission becomes due, treatment of any advances, and
  legal deadlines. IVA matrix **Aprovado com condições**: Portugal applies
  the legally due rate considering applicable territorial rules; other EU
  Member States, B2B under the general rule — no Portuguese IVA charged and
  reverse charge by the acquirer when legal requirements are met; EU without
  a valid VIES NIF — analyse the professional's tax status and available
  evidence, **without** automatic classification as consumer; extra-EU —
  determine treatment from acquirer status and location rules, **without**
  indiscriminate “zero rate”. Eventual OSS use depends on service
  classification and the operations covered (pending accountant validation —
  not an implemented fact). VIES check at registration and before issuance,
  with evidence retained; 24-hour reuse and downtime procedure need specific
  validation before activating intra-EU flows. Tax codes, rates and legal
  mentions must be confirmed before production. Implemented once in
  `computeSettlement` for payouts; do not treat the old automatic table
  (EU-without-VIES = 23% consumer / extra-EU = zero-rated) as fully signed.
- Reference: [`payments-payouts-spec.md`](./payments-payouts-spec.md)
  "Settlement matrix",
  [`accountant-approval-2026-09-15.md`](./accountant-approval-2026-09-15.md),
  [`execution-plan/phases/06-payments-payouts.md`](./execution-plan/phases/06-payments-payouts.md)

### D-04 (2026-09-07): Processing-fee bearer

- Owner: finance for production re-sign; founder acting as product owner
  (working pre-launch)
- Status: active — working pre-launch decision recorded 2026-09-12 by Rodrigo
  Barona (founder). Unblocks PR 06.1. Not a production finance sign-off.
- Review date: 2026-09-21 (finance re-sign before production)
- Summary: marketplace bookings — Eleva absorbs Stripe's processing fee out of its commission
  (`expertTransfer = gross − platformFeeGross`); clinic-attributed 0% bookings — the clinic bears
  the processing fee (`expertTransfer = gross − processingFeeCents`). `processing_fee_cents` is
  stored on `booking_payments` from `balance_transaction.fee`. Working pre-launch
  decision that unblocks PR 06.1; finance re-sign still required before production.
- Reference: [`payments-payouts-spec.md`](./payments-payouts-spec.md) "Settlement matrix"

### D-05 (2026-09-07): Connect capability model — `transfers` only, Identity behind a flag

- Owner: finance + legal for production re-sign; founder acting as product
  owner (working pre-launch)
- Status: active — working pre-launch decision recorded 2026-09-12 by Rodrigo
  Barona (founder). Unblocks PR 06.1. Not a finance/legal production sign-off.
- Review date: 2026-09-21 (finance + legal re-sign before production)
- Summary: working default is `transfers` only (no `card_payments`) for
  **PT Custom**, because the connected account only receives transfers;
  `charges_enabled` never gates anything. 06.0 evidence: PT Custom matches
  that default; US Custom requires `card_payments`; PT Express create
  without `card_payments` is accepted but capability state after hosted
  onboarding is unproven. Keep `card_payments` on Express and on unsupported
  country/account-type combinations until hosted onboarding proves
  transfers-only is receivable. Connect's own KYC is the identity check.
  Publish gate = `details_submitted && payouts_enabled &&
capabilities.transfers = active`. Stripe Identity stays implemented behind
  `ff.expert_identity_verification` (default off) in case legal requires a
  second verification for clinical experts. Working pre-launch decision that
  unblocks PR 06.1; finance and legal re-sign still required before production.
  Phase 12 partner checklist reads the same fields.
- Reference: [`execution-plan/phases/06-payments-payouts.md`](./execution-plan/phases/06-payments-payouts.md), [`execution-plan/phases/12-admin-console.md`](./execution-plan/phases/12-admin-console.md)

### D-06 (2026-09-07): Refund, dispute and no-show policy

- Owner: finance + product for production re-sign; founder acting as product
  owner (working pre-launch)
- Status: active — working pre-launch decision recorded 2026-09-12 by Rodrigo
  Barona (founder). Unblocks PR 06.2. Not a finance/legal production sign-off.
- Review date: 2026-09-21 (finance + legal re-sign before production)
- Summary: cancellation-window refund rules (per-service presets, see the
  2026-09-26 entry "Per-service cancellation policies"), dispute handling (hold payout, reverse on loss) and
  the no-show policy (Phase 9 records attendance only; this decision says refund / keep / partial
  per attendance outcome). Refunds above `ADMIN_DUAL_CONTROL_REFUND_CENTS` (default 200 EUR) need
  dual control in the admin console. Working pre-launch decision that unblocks PR 06.2; finance
  and legal re-sign still required before production.
- Reference: [`payments-payouts-spec.md`](./payments-payouts-spec.md) "Refunds", [`execution-plan/phases/09-video-daily.md`](./execution-plan/phases/09-video-daily.md) (attendance)
- Update 2026-10-29 (founder, working pre-launch): balanced no-show and
  dispute policy chosen and published in the legal pages — see the
  2026-10-29 entry "Legal pages for the launch posture". The finance + legal
  re-sign is **still pending** (not waived).

### D-07 (2026-09-07): Daily plan tier, DPA and EU processing position

- Owner: founder + DPO
- Status: **dropped** (founder 2026-11-07; deferred 2026-10-07 before that)
- Summary: as first written, D-07 covered a special Daily plan tier and its agreement, the
  documented EU media-processing position (stated only as Daily documents it — no stronger claim
  on `/trust`), `sessions.eleva.care` verified, and recording confirmed off for the domain. The
  founder dropped it on 2026-11-07. Video runs on standard Daily with cloud recording off, which
  is the intended EU setup. No other Daily tier is planned for the EU launch. Production clinical
  video on Daily follows the gate in [`legal/dpia.md`](./legal/dpia.md) §2.6.
- Reference: [`spikes/09-daily-account.md`](./spikes/09-daily-account.md),
  [`execution-plan/phases/09-video-daily.md`](./execution-plan/phases/09-video-daily.md)

### D-08 (2026-09-07): Session-recording storage — S3 EU landing zone, private Blob system of record

- Owner: DPO + founder
- Status: proposed (decide before Phase 16.8 is promoted)
- Review date: 2026-09-21 (two weeks; re-review every two weeks while `proposed`, and the blocked PR cannot open without sign-off regardless of this date)
- Summary: Daily custom recording storage writes only to a customer-owned AWS S3 bucket via IAM
  role trust; Vercel Blob, Neon object storage and Cloudflare R2 are not accepted destinations. Design: a
  disposable EU S3 bucket (SSE-KMS, 72 h lifecycle) as a mailbox, a workflow that pulls, encrypts
  per org and stores through `@eleva/storage` in the private Blob store (EU region confirmed),
  then deletes the S3 object. Recording lives only in 16.8. Blocks: 16.8.
- Reference: [`execution-plan/phases/16-post-launch-backlog.md`](./execution-plan/phases/16-post-launch-backlog.md) "16.8 design note"

### D-09 (2026-09-07): Historical MVP invoices — `legacy` / `legacy_missing`, never reissued

- Owner: accountant (`Manolo (MB)`)
- Status: active — **Aprovado com condições**, 2026-09-15,
  `Manolo (MB)`. Approves the historical
  classification and its exclusion from v3 automatic issuance. Does **not**
  unlock PR 07.1 automatic production issuance (pending fiscal parameters —
  see the 2026-09-15 accountant entry and D-03). Founder 2026-09-17
  unblocks 07.1 **engineering** of `platform_fee_invoices` / D-09 statuses,
  not live FT issuance.
- Review date: ELEVA series communication + remaining Manolo confirmation
  of live tax codes/rates/legal mentions before activating 07.1 production
  issuance; `legacy_missing` regularization is a separate accountant-guided
  procedure (not a calendar substitute for either).
- Summary: migrated MVP paid bookings are imported as
  `platform_fee_invoices.status = legacy` (+ `legacy_document_ref`) or
  `legacy_missing`; v3 never issues a Tier 1 document for a booking paid
  before cutover (exclusion from v3 automatic issuance, to avoid
  duplications or incorrect documents). Accountant 2026-09-15: this
  exclusion does **not** waive Eleva's regularization duties. Cases
  without a document (`legacy_missing`) must be sent for analysis with
  the respective values, dates, and available documents. Regularization is a
  separate procedure under accountant guidance — not automatic v3 issuance
  and not a backfill invented by engineering. Phase 14 reports the
  `legacy_missing` count. Does **not** unlock PR 07.1 automatic production
  issuance.
- Reference:
  [`accountant-approval-2026-09-15.md`](./accountant-approval-2026-09-15.md),
  [`execution-plan/phases/07-invoicing-toconline.md`](./execution-plan/phases/07-invoicing-toconline.md),
  [`execution-plan/phases/14-mvp-migration.md`](./execution-plan/phases/14-mvp-migration.md)

### D-10 (2026-09-07): Public-site parity dispositions

- Owner: product (founder)
- Status: active — **consent set published 2026-10-24** (founder-approved),
  revised 2026-10-29. `CONSENT_DOCUMENT_VERSION` is `2026-10-29` (no `dev-`
  prefix). Legal/trust
  draft chrome removed; marketing landing drafts (`/become-expert`,
  `/for-clinics`, `/contact`) remain. Earlier working pre-launch record
  (2026-09-09, version `dev-2026-09-09`) is superseded for the publication
  switch; see decision-log entry 2026-10-24.
- Summary: every surface of the live MVP site has a disposition. Expert URLs
  via `public_handles`; `/pt-BR/*` 301 (D-01); versioned `/{locale}/legal/*`
  (`CONSENT_DOCUMENTS`). Contact POST and Phase 13 evidence-backed trust
  claims remain separate follow-ups.
- Reference: [`execution-plan/phases/04-public-marketplace-booking.md`](./execution-plan/phases/04-public-marketplace-booking.md) "Public-site parity",
  [`legal/fact-sheet.md`](./legal/fact-sheet.md) §6

### D-11 (2026-09-07): Clinical access model

- Owner: DPO + product
- Status: active — **working pre-launch** (founder 2026-10-12 opened Phase 10.1).
  Author-only writes now. Clinic-shared SELECT exists in 10.1 RLS but stays inactive
  (`clinic_shared_records` default false, no setter until Phase 11). Not a DPO production sign-off.
- Review date: DPO + product re-sign before production clinical records
- Summary: expert-authored records are readable by the authoring expert; by other experts of the
  same clinic organization only when the clinic admin enabled `clinic_shared_records` (default
  off, reason required, audited) and the member has not opted out (`record_access_optouts`);
  by Eleva staff never in plaintext (metadata only; break-glass decrypt is a Phase 12 dual-control
  action). Phase 10 enforces author-only INSERT/UPDATE/DELETE (`created_by = eleva.user_id`) and
  author/assigned-expert SELECT; clinic_shared_read is compiled but inactive. Phase 11 only adds
  the toggle. **2026-10-20 engineering:** member per-clinic opt-out API + Privacy UI (`/me/record-access-optouts`, PR #250); clinic admin `clinic_shared_records` toggle still Phase 11.
- Reference: [`execution-plan/phases/10-records-crm-ai.md`](./execution-plan/phases/10-records-crm-ai.md), [`execution-plan/phases/11-team-clinics.md`](./execution-plan/phases/11-team-clinics.md)

### D-12 (2026-09-07): Account deletion vs legal retention of clinical records

- Owner: DPO + legal for production re-sign; founder acting as product owner
  (working pre-launch)
- Status: active — working pre-launch decision recorded 2026-09-11 by Rodrigo
  Barona (founder). Unblocks Phase 5 schema and deletion-flow development.
  Not a DPO/legal production sign-off.
- Review date: 2026-09-25 (DPO + legal re-sign before production)
- Summary: Two consent scopes, stated the same way in this entry, the
  retention matrix, and the deletion sweep. **Account-scope consents**
  (`booking_id IS NULL`: marketing, later analytics, account terms/privacy)
  are **erased** on the sweep. **Booking-scope consents** are
  **pseudonymised** (`user_id` → NULL, `subject_pseudonym` = HMAC-SHA256 of
  the former user id under `RETENTION_PSEUDONYM_KEY`, `guest_email_hash` →
  NULL) and retained for the Portuguese clinical-record minimum (DPO fills
  the year in `data-retention-export-matrix.md` before go-live; this
  record does not invent a year). Expert-authored clinical records follow the
  same retain-then-Phase-10-crypto-shred rule. Product grace for
  `scheduled_for` is `ACCOUNT_DELETION_GRACE_DAYS = 14` (not the clinical
  period). Switching booking-scope consents to erasure is a **new
  decision**, not a sign-off. The member deletion UI says so in plain
  language. This working pre-launch record unblocks Phase 5; DPO and legal
  re-sign before go-live.
- Reference: [`execution-plan/phases/05-member-app.md`](./execution-plan/phases/05-member-app.md), [`data-retention-export-matrix.md`](./data-retention-export-matrix.md)

### D-13 (2026-09-07): Cookie, CSRF and subdomain threat model

- Owner: founder acting as security owner (working pre-launch); engineering lead
  re-signs before production
- Status: active — working pre-launch decision recorded 2026-09-09 by Rodrigo
  Barona (founder). CSRF/session model as written in Phase 2. Unblocks PR 04.2
  for development. Not a production security sign-off.
- Review date: 2026-09-21 (engineering-lead security owner re-sign before production)
- Summary: Product-app session cookies are `better-auth.session_token` or
  `__Secure-better-auth.session_token` with `Domain=.eleva.care`, `Secure`,
  `HttpOnly`, `SameSite=Lax`. Admin (Phase 12) uses a host-only `__Host-` cookie
  and rejects the shared cookie. Cookie-authenticated mutations require a trusted
  `Origin` or `Sec-Fetch-Site` of `same-origin`/`same-site`, and reject
  `cross-site` and missing provenance (`403 CSRF_ORIGIN_MISMATCH`). Duplicate
  session cookies are `401 SESSION_COOKIE_AMBIGUOUS` and both values are cleared
  on the parent domain and host. `__Secure-` does not stop cookie tossing.
  Bearer and API-key paths are exempt. Previews never mint `.eleva.care` cookies.
  `*.eleva.care` DNS inventory lives in `environment-matrix.md`. This working
  pre-launch record unblocks PR 04.2; the engineering-lead security owner
  re-signs before go-live.
- Reference:
  [`security/cookie-csrf-threat-model.md`](./security/cookie-csrf-threat-model.md),
  [`execution-plan/phases/02-better-auth-foundation.md`](./execution-plan/phases/02-better-auth-foundation.md)

### D-14 (2026-09-07): Launch payment-method set

- Owner: finance + product
- Status: active — working pre-launch decision recorded 2026-09-09 by Rodrigo
  Barona (founder, product owner). Launch set: card (incl. wallets), Link, MB WAY.
  Not a production finance sign-off. Re-sign before go-live.
- Review date: 2026-09-21 (finance re-sign before production)
- Summary: booking PaymentIntents use a Stripe Payment Method Configuration (`STRIPE_PMC_BOOKING`,
  owned by `infra/stripe/setup-payment-methods.ts`) with `card` (incl. Apple Pay / Google Pay),
  `link`, `mb_way`; Multibanco, SEPA Direct Debit, Klarna and every delayed-notification method are
  off for one-time bookings (a 5-minute hold cannot outlive a days-long settlement). MB WAY is
  `async_short`: hold extended to 10 min while `processing`. SEPA DD remains allowed for SaaS
  subscriptions (ADR-016 carve-out). Blocks: Phase 4 PR 04.2.
- Reference: [`payments-payouts-spec.md`](./payments-payouts-spec.md) "Dynamic Payment Methods", `packages/billing/src/server/payment-method-policy.ts`

### D-15 (2026-09-08): Phase 03.2 leftover-identity contract

- Owner: platform
- Status: active
- Summary: After the Phase 03.2 exit-gate grep, migration `0024_drop_legacy_identity`
  drops `main.users` / `organizations` / `memberships` / `roles` / `permissions`,
  leftover identity-provider columns, and the read-only write triggers. Locale
  SSOT is the `ELEVA_LOCALE` cookie (`getAuthenticatedLocale`); do not read a
  leftover IDP `user.locale`. Session fields are `user.id`, `orgId`, and
  `membershipRole: "admin" | "member"` (Better Auth `owner` maps to `admin`).
  Keep `apps/account/.../settings-widgets.tsx` — it is the live React Aria
  settings UI, not leftover widgets. Keep the `org_type` enum. Calendar tokens
  stay on Better Auth `account` rows. Vercel Hobby deploy checks are not a merge
  gate.
- Reference: [`execution-plan/phases/03-remove-workos.md`](./execution-plan/phases/03-remove-workos.md), ADR-017, ADR-020

### D-16 (2026-09-09): public_handles is a global namespace

- Owner: platform
- Status: active
- Summary: `public_handles` is the public `/[handle]` resolution table. It has no
  `org_id` because handles are a single citext namespace across experts and (later)
  clinics. ADR-003 still holds for tenant-scoped tables. This table is the documented
  split: SELECT is public-read (`USING true`); writes are staff-only
  (`eleva.platform_admin`). Phase 4B onboarding claims handles through audited domain
  code, not a tenant WITH CHECK.
- Reference: [`schema-and-migration-rules.md`](./schema-and-migration-rules.md),
  ADR-003, [`execution-plan/phases/04-public-marketplace-booking.md`](./execution-plan/phases/04-public-marketplace-booking.md)

### D-17 (2026-09-11): Phase 5 member contracts (working pre-launch)

- Owner: platform
- Status: active — working pre-launch record for Phase 5. Not a DPO/legal
  production sign-off.
- Review date: 2026-09-25 (revisit with D-12 before go-live)
- Summary: Member HTTP for cancel, reschedule, DSAR, and account deletion
  shipped in Phase 5 (`POST /me/bookings/{id}/cancel`,
  `POST /me/bookings/{id}/reschedule`, `/privacy/dsar*`,
  `/privacy/delete-account`). Phase 6 executes Stripe refunds for
  `refund_pending` payments; do not attribute cancel/reschedule HTTP to
  Phase 6. DSAR kickoff is `after()` + QStash with a localhost inline
  fallback, as locked in `execution-plan/phases/05-member-app.md`. ADR-007
  still assigns durable `dsarExport` to Vercel Workflows; that migration is
  deferred, not done in Phase 5. Member DSAR writes a private-Blob zip
  (`uploadPrivateBlob`), HMAC-signs a 24h download URL, marks `failed` on
  upload errors, and expires ready rows after the TTL. Notification
  preferences are the `(user_id, channel, category)` matrix (not the former
  per-kind schema); Phase 8 sending consumes it. `GET /me/bookings` reads
  under `withOrgContext(session.orgId)` plus `member_user_id`.
- Reference: [`api-contract-spec.md`](./api-contract-spec.md),
  [`compliance-data-governance.md`](./compliance-data-governance.md),
  [`notifications-spec.md`](./notifications-spec.md), ADR-007,
  [`execution-plan/phases/05-member-app.md`](./execution-plan/phases/05-member-app.md)

### D-18 (2026-09-12): Phase 06.2 payout crons stay on QStash

- Owner: engineering
- Status: active — working pre-launch exception to ADR-007 for this slice
- Review date: 2026-09-25 (revisit when payout orchestration moves to DevKit)
- Summary: Phase 06.2 registers `process-expert-transfers`,
  `process-pending-payouts`, and `check-upcoming-payouts` as QStash cron
  schedules that call domain functions through `runInternalWorkflow`, matching
  audit-outbox and stuck-event jobs. ADR-007 still assigns durable payout
  orchestration to Vercel Workflows DevKit. Wrapping these crons as DevKit
  step graphs is a follow-up, not a 06.2 merge gate. QStash remains the
  periodic trigger.
- Reference: ADR-007, [`execution-plan/phases/06-payments-payouts.md`](./execution-plan/phases/06-payments-payouts.md),
  [`workflow-orchestration-spec.md`](./workflow-orchestration-spec.md)

## Related Docs

- [`accountant-approval-2026-09-15.md`](./accountant-approval-2026-09-15.md)
- [`adrs/README.md`](./adrs/README.md)
- [`master-architecture.md`](./master-architecture.md)
- [`vendor-decision-matrix.md`](./vendor-decision-matrix.md)
- [`contribution-workflow.md`](./contribution-workflow.md)
