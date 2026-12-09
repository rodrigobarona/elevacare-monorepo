# Daily setup (operator)

Status: **standard domain, recording off.** This is the intended EU setup.
The `sessions.eleva.care` CNAME is deferred. This file is the operator
checklist for a working Daily account.

## Account

1. Create a **standard** Daily domain. Recording stays **off**.
2. Copy the domain hostname into `DAILY_DOMAIN` (`{subdomain}.daily.co`).
   Optional: `DAILY_DOMAIN_ID` (domain UUID for the meeting-token `d` claim)
   if GET `/v1` does not return it.
3. Create a Daily REST API key. Store as `DAILY_API_KEY`. Never log it.
4. Room names are deterministic: `eleva-{bookingId}` (ADR-018, standard
   domain). Do not rename rooms in the Daily dashboard.

## Webhook

Daily signs a `{ "test": "test" }` POST when creating a webhook. Our
handler returns 200 `ignored` / `endpoint_check` only after HMAC
verifies, so the secret must be on the deployed `elevacare-api` **before**
`POST https://api.daily.co/v1/webhooks`.

1. Generate a base64 HMAC secret (do not commit it). Store as
   `DAILY_WEBHOOK_SECRET` on Vercel `elevacare-api` (preview + production
   sensitive; development non-sensitive) and locally. **Done 2026-10-08.**
2. Redeploy `elevacare-api` so the deployed API has the secret. **Done** for
   `api.eleva.care` (verified 2026-10-30 with a signed `{ "test": "test" }`).
3. Create the webhook with that same `hmac`, `"retryType": "exponential"`
   and event types `meeting.started`, `meeting.ended`,
   `participant.joined`, `participant.left`. **Done 2026-10-30** for
   production, with Daily's default retry type (step 4 changes it). Check
   it stays `ACTIVE` with `GET https://api.daily.co/v1/webhooks`. URL:

| Environment | URL                                         |
| ----------- | ------------------------------------------- |
| Staging     | `https://api.dev.eleva.care/webhooks/daily` |
| Production  | `https://api.eleva.care/webhooks/daily`     |

4. **Done 2026-12-09: the existing webhook uses the retrying type.** Daily's
   default, `circuit-breaker`, stops sending for good after three failed
   deliveries: the webhook goes to `FAILED` and stays there until someone
   re-activates it. Our endpoint answers 503 while its rate-limit store is
   down or slow (decision log 2026-11-22, slice 13.3), so three events in a
   bad minute would switch the session events off. With `exponential`,
   Daily never switches off: it retries each event up to five times over
   about 13 minutes. For the webhook's `uuid` from the `GET` above:

   ```bash
   curl -sS -X POST "https://api.daily.co/v1/webhooks/$WEBHOOK_UUID" \
     -H "Authorization: Bearer $DAILY_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"url":"https://api.eleva.care/webhooks/daily","retryType":"exponential","eventTypes":["meeting.started","meeting.ended","participant.joined","participant.left"]}'
   ```

   Daily refuses an update without `url` (`"url" is required`), so send the
   whole webhook. **Done 2026-12-09** for production. The same `POST`
   re-activates a webhook that is
   `FAILED`: Daily sends a signed test message and turns it back on when
   the endpoint answers 200. Source:
   <https://docs.daily.co/reference/rest-api/webhooks>, read 2026-11-22.

Signature failure returns 401. Phase 15 repeats production after staging
evidence.

## Exit-gate leftover (Eleva join pages)

The 09.0 probe used Daily Prebuilt (`elevacare.daily.co/…?t=`). The
product proof is two browsers on Eleva pages: signed-in expert
`/expert/sessions/{bookingId}/join` and the public member grant URL from
email/ICS (`/join/{bookingId}?g=`). Never Daily `?t=`.

## Join URLs

Confirmation and 1h-reminder emails (and ICS `URL`/`LOCATION`) deep-link to
`/join/{bookingId}?g=` with a signed Eleva grant. Guests without an
account join Daily as `guest:{bookingId}`. In-app CTAs stay
session-based at `/{orgSlug}/sessions/{bookingId}/join`. Never paste a
raw Daily room URL or meeting token into member or expert copy.

## Recording and transcripts

Recording stays off. Transcripts and Notes/History are Phase 10 / 16.8 —
not Phase 09.

## Related

- [`environment-matrix.md`](../environment-matrix.md)
- [`integration-runbooks.md`](../integration-runbooks.md) (Daily outage)
- ADR-018, decision-log D-07 (dropped)
