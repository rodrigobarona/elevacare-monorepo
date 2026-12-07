# Google OAuth + Calendar setup (operator)

Status: **operator-gated** (console checkboxes below). Repo SSOT for this
flow landed 2026-10-20: this guide, `pnpm check:google-oauth`, and corrected
callback URLs in [`environment-matrix.md`](../environment-matrix.md). Eleva
code already wires one Better Auth Google provider for social login and
calendar `linkSocial`. Run the console + env steps to close Phase **02**
(real Google OAuth + `trustedOrigins`) and exercise Phase **03–04B** Google
calendar connect / busy. Do **not** stamp 04B “proven” — founder waived
human evidence 2026-09-25; this only produces engineering proof.

SSOT for scopes: `@eleva/auth` `CALENDAR_OAUTH_SCOPES.google` in
[`packages/auth/src/client.ts`](../../../packages/auth/src/client.ts).
SSOT for trusted origins: [`packages/auth/src/trusted-origins.ts`](../../../packages/auth/src/trusted-origins.ts)
(not Google Cloud).

Print the exact URIs to paste into Google Cloud:

```bash
pnpm check:google-oauth
```

## Architecture (one client, one callback)

| Concern             | Value                                        |
| ------------------- | -------------------------------------------- |
| OAuth host          | `apps/api` Better Auth (`/auth/*`)           |
| Google redirect URI | `{BETTER_AUTH_URL}/callback/google`          |
| Social login        | `signIn.social({ provider: "google" })`      |
| Calendar connect    | `linkSocial` + calendar scopes               |
| Token storage       | Better Auth `account` (`encryptOAuthTokens`) |

Signing in asks Google for name, email and picture only, and Google shows
its consent screen the first time only. Connecting a calendar is the one
place that asks for the calendar scopes, for offline access and for the
consent screen each time (`CALENDAR_OAUTH_PARAMS` in `@eleva/auth`), because
Google returns a refresh token only then. So from 2026-12-02 a new refresh
token is stored only when an expert connects a calendar, not at each
sign-in. Tokens stored before that stay where they are, also for people who
never connected a calendar, until the account is disconnected or deleted:
the change removes none.

**Do not register** stale paths (removed from the environment matrix):

- `…/calendar/oauth/google/callback`
- `https://eleva.care/calendar/google/callback`

---

## Step 1 — Google Cloud project

- [ ] Open [Google Cloud Console](https://console.cloud.google.com/)
- [ ] Select v3's own project, `eleva-care-better-auth`. That one project
      holds the local, staging and production redirect URIs.

Not the MVP's project (`eleva-care`). It belongs to the MVP's Clerk sign-in
and stays as it is until the MVP retires. The two are kept apart on purpose:
see [Verification](#verification-googles-review).

## Step 2 — Enable APIs

**APIs & Services → Library**

- [ ] Enable **Google Calendar API** (list / freeBusy / events)

OAuth does not require a separate “Google+” API. Wait until Calendar shows
as Enabled.

## Step 3 — OAuth consent screen

**APIs & Services → OAuth consent screen**

- [ ] User type: **External**
- [ ] App name: `Eleva` (or `Eleva Care`)
- [ ] Support email + developer contact: founder/ops
- [ ] Homepage: `https://dev.eleva.care`, and privacy policy:
      `https://dev.eleva.care/legal/privacy`, until the cutover (founder,
      2026-11-16: the apex still serves the MVP). Both move to the apex at
      the cutover.
- [ ] Scopes (**Data access**): exactly what the code asks for.
      `pnpm check:google-oauth` prints this list from the code.
  - Every Google sign-in: `openid`, `email`, `profile`
  - Only when an expert connects a calendar:
    - `https://www.googleapis.com/auth/calendar.calendarlist.readonly`
      (the list of calendars)
    - `https://www.googleapis.com/auth/calendar.events.freebusy`
      (busy times, never what is inside an event)
    - `https://www.googleapis.com/auth/calendar.events.owned`
      (session events on calendars the expert owns; the one Google reviews)
  - No others. v3 stopped asking for `calendar.readonly` and
    `calendar.events` on 2026-11-16 (decision log, design slice D5.6), and
    never asked for the full `calendar` scope. Google reviews the declared
    list against what the app asks for and what the demo video shows, so
    the two must match.
- [ ] **Publishing**
  - **Testing** (local/staging proof): add every Google account that will
    complete OAuth (founder, demo experts). In Testing mode Google expires
    refresh tokens after **7 days** when calendar scopes are granted, so
    expect to reconnect calendars weekly; a first successful connection is
    not proof of a durable calendar integration.
  - **In production** (public experts/members): Google reviews the
    calendar scopes before its warning screen goes away. What it asks for
    and where the review stands:
    [Verification](#verification-googles-review).

## Step 4 — OAuth Web client

**APIs & Services → Credentials → Create credentials → OAuth client ID →
Web application**

Name: e.g. `Eleva Better Auth`.

### Authorized JavaScript origins

| Env        | Origins                                                                                                     |
| ---------- | ----------------------------------------------------------------------------------------------------------- |
| Local      | `http://localhost:3000` … `http://localhost:3009` (safe set; at least account/app/api/expert ports you use) |
| Staging    | `https://dev.eleva.care`, `https://api.dev.eleva.care`                                                      |
| Production | `https://eleva.care`, `https://www.eleva.care`, `https://api.eleva.care`                                    |

### Authorized redirect URIs (exact)

| Env        | Redirect URI                                      |
| ---------- | ------------------------------------------------- |
| Local      | `http://localhost:3002/auth/callback/google`      |
| Staging    | `https://api.dev.eleva.care/auth/callback/google` |
| Production | `https://api.eleva.care/auth/callback/google`     |

- [ ] Create client → copy **Client ID** and **Client secret**

## Step 5 — Eleva env vars

Set on **`elevacare-api`** (and local `.env.local` via approved pull/copy).
Both ID and secret must be present or the Google button stays hidden.

| Variable                     | Local                        | Staging                                   | Production                    |
| ---------------------------- | ---------------------------- | ----------------------------------------- | ----------------------------- |
| `GOOGLE_OAUTH_CLIENT_ID`     | from Console                 | same client or staging client             | same                          |
| `GOOGLE_OAUTH_CLIENT_SECRET` | from Console                 | same                                      | same                          |
| `BETTER_AUTH_URL`            | `http://localhost:3002/auth` | `https://api.dev.eleva.care/auth`         | `https://api.eleva.care/auth` |
| `ELEVA_COOKIE_DOMAIN`        | usually unset locally        | `.dev.eleva.care` (or unset → inferred)   | `.eleva.care`                 |
| `ELEVA_TRUSTED_ORIGINS`      | empty unless extra origin    | empty unless extra `https://*.eleva.care` | same                          |

- [ ] Local `.env.local` has ID + secret
- [ ] Vercel `elevacare-api` preview + production have ID + secret
- [ ] Redeploy API after setting secrets
- [ ] `pnpm check:google-oauth` exits 0

There is no live `GOOGLE_OAUTH_REDIRECT` env — Better Auth builds the
callback from `BETTER_AUTH_URL`.

`trustedOrigins` defaults already include prod, `dev.eleva.care`, admin
hosts, and local `3000–3009`. Only set `ELEVA_TRUSTED_ORIGINS` for an
extra approved HTTPS Eleva origin.

## Step 6 — Prove Phase 02 (AUD-049 real Google path)

Loopback passkey + `/login?error=account_not_linked` UI mapping are done.
Stamp only after a **live** Google round-trip. Implicit Google linking is **on**
(ADR-017 amendment 2026-10-23).

- [ ] Open account login (local gateway or `https://dev.eleva.care` / prod)
- [ ] Network: `accounts.google.com` → `…/auth/callback/google`
- [ ] Happy path (new Google e-mail): signup → session cookie lands
- [ ] Sign out and sign in again with the same Google account: Google goes
      straight back to Eleva (at most its account chooser), with no consent
      screen and no calendar permission asked
- [ ] Same-email link: Eleva user with password/magic-link/passkey and **no**
      Google `account` row → Continue with Google (same verified e-mail) →
      Google account linked + session (not `account_not_linked`)
- [ ] Optional regression: `/login?error=account_not_linked` still shows guidance
      copy (edge / non-trusted provider); not the same-email Google happy path
- [ ] No CSRF / origin reject in API logs

## Step 7 — Prove Phase 03–04B Google calendar (unproven stamp)

Keep docs as **waived / unproven**. This is engineering evidence only.

- [ ] Expert practice → `/{orgSlug}/calendars`
- [ ] **Connect Google** → consent shows calendar scopes → return to page
- [ ] Integration syncs (`google-calendar`); refresh token present
      (the connect call sends `prompt=consent` + `access_type=offline`)
- [ ] The expert signs out and in again with that Google account, waits an
      hour, and busy times still load (the refresh token survived a
      sign-in that brought none)
- [ ] Toggle `use_for_busy` + set destination calendar
- [ ] Busy block on that Google calendar shrinks public slots (freeBusy)
- [ ] Optional: second Google account; only enabled busy sources affect slots
- [ ] Publish offer → public booking → confirm destination write or ICS
      fallback per ADR-004

Microsoft uses a separate Azure app (`MICROSOFT_OAUTH_*`) — out of scope
here.

## Verification (Google's review)

### Two projects, kept apart

State on 2026-12-02. The founder confirmed both projects and that v3's
review is open; the MVP's details were read in its console that day.

- **`eleva-care-better-auth`: v3, Better Auth (this guide).** Branding is
  verified. The review of the calendar scopes was submitted on 2026-11-16
  and is with Google.
- **`eleva-care`: the MVP at `eleva.care`, Clerk sign-in.** In production,
  external, not verified, branding not shown. One client, "Eleva Care
  (Clerk)". It declares the broad `calendar` and `calendar.events` scopes.
  16 of the 100 users an unverified app may have are used. It stays
  untouched until the MVP retires.

Why v3 has its own project and does not share the MVP's:

- Google reviews one list of scopes per project. The MVP's project declares
  the broad calendar scopes. v3 does not need them and could not justify
  them, and taking them off would break the MVP's calendar while it runs.
- A permission given to one client counts for every client in the same
  project (Google's cross-client identity). In a shared project v3 would
  receive what people granted the MVP, which is more than v3 asks for.
- The cap of 100 users for an unverified app is counted over the life of a
  project and cannot be reset. The MVP's project has used 16.
- The MVP is kept to small fixes. Nothing done for v3 can touch its sign-in.

### What Google asks for

- **A verified domain.** `eleva.care`, verified in Search Console by an
  owner or editor of the project. It covers `dev.eleva.care`.
- **A public homepage** that says what the app does, not only a sign-in
  page. Until the cutover that is `https://dev.eleva.care` (founder,
  2026-11-16: the apex still serves the MVP).
- **A privacy policy on the same domain**, linked from the homepage and
  from the consent screen: `https://dev.eleva.care/legal/privacy`. It
  carries Google's Limited Use statement ("Data from Google").
- **Brand verification first**: the name, logo and links shown on the
  consent screen. The scope review cannot start without it.
- **A written reason for each sensitive scope**, and why a narrower scope
  would not do. The console's Data access page shows the class of each
  scope when it is added. For v3, `calendar.events.owned` is the sensitive
  one; the other two calendar scopes are listed as non-sensitive.
- **A demo video**, unlisted on YouTube and in English: the whole flow, the
  consent screen with the scopes, the OAuth client id in the browser's
  address bar, and what the app does with each scope. For v3 it is the
  expert connecting a calendar and a session appearing on it.

How long: Google's pages give 2 to 3 business days for a manual brand check,
"up to 10 days" for sensitive scopes on one page and "several months" on
another. Plan for weeks, and answer the reviewer quickly.

### Until Google approves

- Signing in with Google works for everyone, with no warning: it asks for
  name, email and picture only.
- An expert who connects a Google calendar sees Google's "unverified app"
  screen before the consent screen, and counts towards the project's 100
  users.

### While the review is open

- [ ] The project's **Data access** page declares exactly the scopes of
      Step 3 (`pnpm check:google-oauth` prints them). Until 2026-12-02 this
      guide and that command listed two older scopes. If the submission was
      made from that list, correct it and say so to the reviewer in the
      same thread.
- [ ] The production redirect URI and origins of Step 4 are already on the
      client. Google says a change to the client or its redirect URIs after
      approval can mean another review, so add them now, not at the cutover.
- [ ] The project owner's inbox is watched: an unanswered question from the
      reviewer stops the review.
- [ ] When Google answers, record the date and the outcome in
      `decision-log.md`.

### At the cutover

- [ ] Move the consent screen's homepage and privacy links to the apex
      (`https://eleva.care`, `https://eleva.care/legal/privacy`). Expect a
      short brand re-check (founder, 2026-11-16).

### When the MVP retires

- [ ] Delete the "Eleva Care (Clerk)" client, then the `eleva-care` project
      once nothing uses it. Its broad calendar scopes and the permissions
      people gave the MVP end with it. Nothing is carried into v3: someone
      who signed in to the MVP with Google confirms once the first time
      they sign in to v3, and experts connect their calendar again.

Google's pages, read on 2026-12-02:
[sensitive scope verification](https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification),
[brand verification](https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification),
[unverified apps](https://support.google.com/cloud/answer/7454865),
[user cap and test users](https://support.google.com/cloud/answer/15549945),
[cross-client identity](https://developers.google.com/identity/protocols/oauth2/cross-client-identity),
[Workspace API user data policy](https://developers.google.com/workspace/workspace-api-user-data-developer-policy).

## Common failures

| Symptom                             | Likely cause                                                                                                                                                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `redirect_uri_mismatch`             | Stale `/calendar/...` URI or `BETTER_AUTH_URL` ≠ registered host                                                                                                                                                    |
| No Google button                    | Missing ID or secret on API process                                                                                                                                                                                 |
| `access_denied` / not verified      | Testing mode; user not a test user                                                                                                                                                                                  |
| "Google hasn't verified this app"   | Calendar connect before the review is done, or a scope the project does not declare (see Verification)                                                                                                              |
| Connect OK, no busy                 | Calendar API off, missing scopes, or `use_for_busy` off                                                                                                                                                             |
| Works local, fails staging          | Missing staging redirect / JS origin / Vercel env; redeploy                                                                                                                                                         |
| CSRF after redirect                 | Frontend origin not in `trustedOrigins()`                                                                                                                                                                           |
| `account_not_linked`                | Pre-2026-10-23: implicit link off / local email unverified. Redeploy API with `requireLocalEmailVerified: false`                                                                                                    |
| `state_not_found` / State not found | Callback hit without Google `state`/`code` (bot, bookmark, stripped query), or staging cookie domain was `.eleva.care` colliding with prod — use `.dev.eleva.care`                                                  |
| `429` on `/auth/sign-in/social`     | Better Auth Redis rate-limit key stuck (TTL not applied on `increment`). Clear with `pnpm clear:better-auth-rate-limits` after pulling prod `KV_REST_API_*`; deploy the TTL + Vercel IP-header fix in `@eleva/auth` |

## Related

- [`environment-matrix.md`](../environment-matrix.md)
- [`adrs/ADR-004-scheduling-and-calendar-oauth.md`](../adrs/ADR-004-scheduling-and-calendar-oauth.md)
- [`adrs/ADR-017-better-auth-identity.md`](../adrs/ADR-017-better-auth-identity.md)
- [`audits/2026-10-phases-01-10-audit.md`](../audits/2026-10-phases-01-10-audit.md) (AUD-049)
- [`daily-setup.md`](./daily-setup.md)
