# Eleva's gold standard

Status: draft for founder review, 2026-12-07.

Eleva is small, in development and beta testing, and pays no outside firm for security or legal
review before launch (founder, 2026-12-07). This folder is the bar we hold ourselves to instead:
everything in it comes from free, public sources (OWASP, ENISA, the GDPR and EU law on EUR-Lex,
EDPB guidelines, the CNPD, the Portuguese Diário da República, the ERS) and can be checked with
free tools or by hand.

| File                                         | What it sets                                                                                                                                                                            | Items                  |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| [`security.md`](./security.md)               | How the apps, the API and the data are protected, built on OWASP ASVS 5.0, the API Security Top 10 2023 and the Top 10:2025, with a free self-test plan (CI, before launch, quarterly). | `SEC-*` (122 controls) |
| [`law-and-privacy.md`](./law-and-privacy.md) | What the law asks of Eleva: GDPR and Portugal's Lei 58/2019, cookies, the EU AI Act, the health sector in Portugal, consumer and platform law, payments and tax, accessibility, NIS2.   | `LAW-*` (about 60)     |

It does not replace the documents it builds on. It gives each of their rows an ID, a source and a
check: [`security-hardening-checklist.md`](../security-hardening-checklist.md),
[`security-traceability.md`](../security-traceability.md),
[`security/cookie-csrf-threat-model.md`](../security/cookie-csrf-threat-model.md),
[`compliance-data-governance.md`](../compliance-data-governance.md) and the drafts in
[`legal/`](../legal/README.md). Where they disagree with the code or the decision log, the code
and the decision log win, and the file here gets fixed.

This is not legal advice. Items marked **[Lawyer]** are open questions that a lawyer should
answer before they are relied on; items marked **[Unverified]** cite a source that could not be
read in full. Both lists are kept, not hidden.

## How it is used

1. **Build to it.** A slice that touches one of its areas names the IDs it meets in its pull
   request and in the decision log.
2. **Test against it, for free.** `security.md` section 3 lists what runs in CI on every pull
   request, what runs once before launch and what runs every quarter, with the tools (OWASP ZAP,
   Nuclei, Semgrep, CodeQL, gitleaks, OSV-Scanner, testssl.sh, MDN Observatory) and the commands.
   Active scans run against `dev.eleva.care` or a laptop, never production.
3. **Review it as a council** (below), before launch and then once a quarter.

## The council

A review panel, like the design judges, run by people on the team or by agents briefed with this
folder. No one is paid. Each seat reads its part of the standard, checks the evidence and scores.

| Seat                   | Reads                                      | Looks at                                                                             |
| ---------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------ |
| Security               | `security.md`                              | Self-test results, CI checks, RLS tests, the staff console                           |
| Privacy                | `law-and-privacy.md` §0–3, §4 (AI)         | Records of processing, DPIA, notices, consent, rights requests, transfers, retention |
| Health sector          | `law-and-privacy.md` §5                    | ERS duties, who may practise, teleconsultation, records experts keep                 |
| Consumer and platform  | `law-and-privacy.md` §6–7                  | Prices with VAT, the complaints book, reviews, terms for experts, payments           |
| Accessibility and copy | `law-and-privacy.md` §8, `AGENTS.md` voice | WCAG checks, plain words, no dark patterns                                           |

**Scoring.** For each item: **2** met with evidence, **1** partly met or met without evidence,
**0** not met. A seat's score is its points over the maximum, on a scale of 10. A seat passes at
**8.5 or more with no `Must` item at 0**, the same bar as the design judges in `AGENTS.md`.

**Evidence.** One short Markdown summary per review in
`docs/eleva-v3/audits/` (seat, date, version of this folder, scores, findings with an owner).
Raw scanner reports are not committed: this repository is public.

## What changes because of it

- **No paid penetration test before launch.** Phase 13 and Phase 15 gate on the free self-test
  against `security.md`, with high and critical findings closed or accepted by a named owner.
- **No paid DPO service.** `law-and-privacy.md` (LAW-GDPR-10, LAW-PT-04) finds that a DPO is
  likely required once Eleva processes health data as a core activity, and that it may be a
  person inside the company at no cost, but not the founder or anyone else who decides how the
  data is used (WP243). Founder, 2026-12-07: the DPO is Eleva's external accountant, who also
  handles its legal and financial matters, at no fee; `legal/dpo-appointment.md` sets the
  conflict guardrails (not judging their own accounting processing, not representing Eleva
  against data subjects or the CNPD).
- **Dates to watch** (verify before relying on them): EU AI Act transparency duties for
  AI-generated text (`LAW-AI-03`) apply before the AI session summary is switched on in
  production; it is off today (`ff.ai_reports_beta`).
