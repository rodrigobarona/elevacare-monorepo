# Eleva.care — Law and privacy gold standard (EU and Portugal)

**What this is.** A checklist of legal duties that apply, or may apply, to Eleva.care. It is built only
from free public sources. It is for self-assessment first and for a review panel later.

**What this is not.** It is not legal advice. Where a point needs a lawyer, it says so and lists it in
[Open legal questions](#open-legal-questions-for-a-lawyer-later).

- Controller: Búzios e Tartarugas, Lda (Portugal). Product: Eleva.care.
- Scope: EU and Portugal only.
- Prepared: 2026-12-07.
- Companion pack (internal drafts, read-only for this standard): `docs/eleva-v3/legal/`
  (README, fact-sheet, ropa, dpia, dpo-appointment, breach-response, retention-schedule,
  ers-position, payment-services-position, experts-dpa-checklist, positions-d06-d11-d12), plus
  `docs/eleva-v3/compliance-data-governance.md` and `docs/eleva-v3/data-retention-export-matrix.md`.
  This standard links to those files and does not repeat them.

## How to read each item

Each obligation has:

- **ID** — `LAW-<AREA>-<NN>`.
- **Level** — **Must** (a legal duty that very likely applies) or **Should** (good practice, a duty that
  may apply, or a duty whose application to Eleva is uncertain).
- **Source** — the article and a URL. Each URL was opened on 2026-12-07 unless the item is marked
  **[Unverified]**.
- **Applies because** — why it touches Eleva.
- **Self-check** — a concrete document, screen or test that shows the item is met.

**Marks used**

- **[Unverified]** — not re-read in an official source for this standard. Treat as a lead to confirm.
- **[Repo]** — the point rests on an existing `docs/eleva-v3/legal` file, which was read but whose own
  sources were not all re-opened.
- **[Lawyer]** — a reasonable reading exists, but the answer needs legal advice. See the open questions.

**How EU texts were read.** EUR-Lex pages block automated readers. The same official texts were read
from the EU Publications Office (`publications.europa.eu/resource/celex/<CELEX>`). The URLs below are the
canonical EUR-Lex ELI links, which open the same texts in a browser.

---

## 0. Role map (who is controller of what)

This drives almost every item below. It matches the existing RoPA (`legal/ropa.md`).

| Processing                                                            | Eleva's role                                                                   | Expert or clinic role                                                                                | Basis for the reading                                                                                                                     |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Accounts, sign-in, expert onboarding and licence checks               | Controller                                                                     | —                                                                                                    | Eleva decides why and how (EDPB 07/2020, taxi example: a platform that designs its booking service for its own business is a controller). |
| Booking, scheduling, payment, invoicing of Eleva's fee, notifications | Controller                                                                     | Independent controller for its own copy of the booking                                               | Same. Booking data for a gynaecology or pelvic-health session can reveal health, so treat it as health data.                              |
| Video room and attendance                                             | Controller for delivery and logs (RoPA C7); processor for the live stream (P6) | Controller of the care                                                                               | `legal/ropa.md`                                                                                                                           |
| Session records, expert notes, transcript, AI draft summary           | Processor                                                                      | Controller (the expert decides what to record, keeps the clinical record and owes the record duties) | GDPR Art. 28; EDPB 07/2020 paras 64–65 on platforms where one party sets up the tool and others decide how to use it.                     |
| Clinic workspace (Team)                                               | Processor for the clinic's records                                             | Clinic is controller; its clinicians act under it                                                    | Same                                                                                                                                      |
| Newsletter, cookies, marketing                                        | Controller                                                                     | —                                                                                                    | —                                                                                                                                         |

**Joint controllership risk.** EDPB Guidelines 07/2020 say joint control can arise "in case of platforms,
standardised tools, or other infrastructure allowing the parties to process the same personal data and
which have been set up in a certain way by one of the parties to be used by others that can also decide
how to set it up" (para 65). It can also arise from "converging decisions" that complement each other.
If Eleva decides fields, retention, or uses session content for its own purposes (product analytics, AI
training, quality scoring of experts), the processor reading weakens and Eleva may become a joint
controller (GDPR Art. 26) or a controller in its own right. **[Lawyer]** for the final line.

---

## 1. GDPR — Regulation (EU) 2016/679

Source for all items in this section unless stated: GDPR, <https://eur-lex.europa.eu/eli/reg/2016/679/oj>.

### LAW-GDPR-01 — A lawful basis for every processing activity (Must)

- **Source:** Art. 6(1).
- **Applies because:** Eleva runs accounts, bookings, payments, notifications, marketing and logs.
- **Self-check:** each activity in `legal/ropa.md` names an Art. 6 basis. No activity relies on
  "legitimate interest" without a written balancing test. The newsletter relies on consent only.

### LAW-GDPR-02 — A condition for health data: Art. 9(2)(h) with 9(3), or explicit consent 9(2)(a) (Must)

- **Source:** Art. 9(2)(h): processing "necessary for the purposes of ... medical diagnosis, the provision
  of health or social care or treatment ... pursuant to contract with a health professional and subject to
  the conditions and safeguards referred to in paragraph 3". Art. 9(3): the data must be processed by or
  under the responsibility of a professional subject to professional secrecy. Art. 9(2)(a): explicit
  consent.
- **Applies because:** intake forms, notes, transcripts and summaries are health data. Booking data can
  reveal health (a session with a pelvic-floor physiotherapist reveals something about the member's health).
- **Who relies on which:** the expert (controller of care) relies on 9(2)(h) + 9(3) under the care contract.
  Eleva as processor follows the expert's basis. For Eleva's own controller processing that touches health
  (booking metadata, support tickets that mention symptoms), the RoPA uses 9(2)(h)+(3) and 9(2)(a). Using
  9(2)(h) for a platform that is not itself a health provider needs Eleva staff to be bound by secrecy
  (see LAW-PT-02). Explicit consent is the fallback, but consent must be freely given and withdrawable,
  which is awkward for data needed to deliver a booked session. **[Lawyer]**
- **Self-check:** the booking flow shows a separate, unticked explicit-consent step only where consent is
  the basis; staff contracts carry a written secrecy clause; RoPA rows C3, C4, C6, C7 match the screens.

### LAW-GDPR-03 — Controller and processor roles are fixed in writing (Must)

- **Source:** Art. 4(7)–(8), Art. 26 (joint controllers need an arrangement whose "essence" is made
  available to data subjects), Art. 28; EDPB Guidelines 07/2020 (final, adopted 7 July 2021),
  <https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-072020-concepts-controller-and-processor-gdpr_en>.
- **Applies because:** three parties touch the same data (member, expert, clinic) on Eleva's tools.
- **Self-check:** the expert terms state Eleva is processor for session records and list Eleva's own
  controller purposes; the privacy notice says who the controller is for each part; a short note in the
  RoPA records why Eleva is not a joint controller (or, if it is, an Art. 26 arrangement exists).

### LAW-GDPR-04 — Processor terms with every expert, clinic and vendor (Must)

- **Source:** Art. 28(3)(a)–(h): process only on documented instructions; confidentiality of staff;
  Art. 32 security; sub-processor rules (prior authorisation, flow-down); help with data-subject rights;
  help with Arts 32–36; delete or return at the end; audits and information.
- **Applies because:** Eleva is processor to experts and clinics, and uses sub-processors (hosting, database,
  storage, video, transcription, email, SMS, errors, AI, payments).
- **Self-check:** `legal/experts-dpa-checklist.md` gaps are closed; the public sub-processor list
  (`legal/fact-sheet.md` §2) matches the vendors in code; experts get notice before a new sub-processor is
  added and a way to object (Art. 28(2)); a signed or click-accepted DPA exists for each vendor.

### LAW-GDPR-05 — Clear privacy notices at the right moment (Must)

- **Source:** Art. 12(1) (concise, transparent, plain language), Art. 13 (data collected from the person),
  Art. 14 (data from others, such as an expert writing about a member).
- **Applies because:** members, experts, clinic staff, guests who book without an account, newsletter
  subscribers.
- **Self-check:** EN/PT/ES privacy notice names controller, contact, DPO (if any), purposes and bases,
  recipients, transfers, retention, rights, the right to complain to the CNPD, and whether data is
  required. A short notice sits next to the booking form, intake form, transcript switch and AI summary.
  The notice explains that the expert is controller of the care record.

### LAW-GDPR-06 — Answer rights requests within one month (Must)

- **Source:** Arts 15–22; Art. 12(3): answer "without undue delay and in any event within one month of
  receipt", extendable "by two further months" with notice and reasons in the first month; Art. 12(4):
  if refusing, say why and mention the right to complain.
- **Applies because:** members can ask for access, copies, correction, erasure, restriction, portability
  and objection.
- **Special points for Eleva:**
  - Access and portability (Arts 15, 20): export must include data Eleva holds as controller. For
    session records Eleva is processor, so the request goes to (or is answered on behalf of) the expert.
  - Erasure (Art. 17) is limited where law requires the clinical record to be kept (Art. 17(3)(b)–(c);
    Lei 58/2019 art. 21(5)). See `legal/positions-d06-d11-d12.md` D-12.
- **Self-check:** a test account requests an export and deletion; the log shows the dates; the export
  arrives within 30 days; deletion removes what is not under a legal hold and explains what is kept and
  why. DSAR runbook: `compliance-data-governance.md` ("DSAR runbook").

### LAW-GDPR-07 — Data protection by design and by default (Must)

- **Source:** Art. 25.
- **Applies because:** transcripts and AI summaries are new, sensitive features.
- **Self-check:** transcription and AI summary are **off by default** and need a deliberate action per
  session; expert-only notes are not visible to members until published; least-privilege roles; no health
  data in logs, analytics or error reports (test by searching Sentry and logs for a seeded intake phrase).

### LAW-GDPR-08 — Records of processing (Must)

- **Source:** Art. 30(1) controller, 30(2) processor. Art. 30(5) exempts firms under 250 staff **unless**
  processing includes special categories, among other cases. Eleva processes health data, so no exemption.
- **Self-check:** `legal/ropa.md` exists for both roles, is dated, and matches the live vendor list.

### LAW-GDPR-09 — Data protection impact assessment before launch (Must)

- **Source:** Art. 35(1), 35(3)(b) (large-scale special-category data), 35(7) (minimum content);
  WP29 Guidelines WP248 rev.01 (revised 13 October 2017),
  <https://ec.europa.eu/newsroom/article29/items/611236>: nine criteria (evaluation or scoring; automated
  decisions with legal or similar effect; systematic monitoring; sensitive data; large scale; matching
  datasets; vulnerable data subjects; innovative technology; processing that prevents exercising a right
  or using a service). "In most cases, a data controller can consider that a processing meeting two
  criteria would require a DPIA." CNPD list: Regulamento n.º 1/2018 (published as Regulamento n.º 798/2018,
  DR 2.ª série, 30 Nov 2018), <https://www.cnpd.pt/umbraco/surface/cnpdDecision/download/121818>. Item 1 of
  the CNPD list: processing of information from electronic devices that transmit health data over
  communication networks. Item 2: interconnection of special-category or highly personal data. CNPD page:
  <https://www.cnpd.pt/organizacoes/outras-obrigacoes/avaliacao-de-impacto/>.
- **Applies because:** Eleva meets at least: sensitive data; vulnerable data subjects (members seeking
  women's-health care); innovative technology (live transcription, AI summary); likely large scale as it
  grows; and CNPD list item 1 (health data sent over networks by video). WP248 says a single physician's
  patient data does not need a DPIA, but a platform serving many experts is not that case.
- **Self-check:** `legal/dpia.md` covers each feature, with risks, measures and residual risk; it is
  re-run before turning on transcription or AI summaries in production; if residual risk stays high,
  prior consultation with the CNPD (Art. 36; the CNPD page notes a fee under Regulamento 310/2020).

### LAW-GDPR-10 — Data protection officer: likely required; document the decision (Must, timing [Lawyer])

- **Source:** Art. 37(1)(c): a DPO is required where "the core activities of the controller or the
  processor consist of processing on a large scale of special categories of data". Art. 37(6): the DPO
  "may be a staff member of the controller or processor, or fulfil the tasks on the basis of a service
  contract". Art. 38(6): other tasks are allowed if they do "not result in a conflict of interests".
  WP29 Guidelines WP243 rev.01 (revised 30 October 2017),
  <https://ec.europa.eu/newsroom/article29/items/612048>. Lei 58/2019 arts 9–11 and 13 (see LAW-PT-04).
- **What "core activity" means (WP243 §2.1.2):** processing that is an "inextricable part" of the
  activity. For a hospital, health records are core. Payroll and IT support are ancillary.
- **What "large scale" means (WP243 §2.1.3 and Annex Q3):** no fixed number. Weigh (1) the number of data
  subjects, as a number or share of the relevant population; (2) the volume and range of data; (3) the
  duration or permanence; (4) the geographical extent. "Patient data in the regular course of business by
  a hospital" is large scale. Recital 91: one physician's patients are not.
- **Applies because:** health data is Eleva's core business (session records, bookings for health care),
  even as processor. During a small beta, "large scale" is arguable; as the platform grows across experts
  and countries, it becomes likely. The existing pack already concludes a DPO is required
  (`legal/dpo-appointment.md`).
- **Can it be an internal person at no cost?** The law allows a staff member (Art. 37(6)). No certification
  is needed in Portugal (Lei 58/2019 art. 9(1)). But WP243 §3.5 says conflicting positions include
  "chief executive, chief operating, chief financial, chief medical officer, head of marketing department,
  head of Human Resources or head of IT departments", and any role that decides purposes and means. So the
  founder or a manager who runs the product cannot be the DPO. An employee without that decision role
  could be, if they have the needed expert knowledge (Art. 37(5)), resources and independence (Art. 38).
  Whether such a person exists is a staffing fact, not a legal one.
- **Self-check:** a dated memo applying the four WP243 factors to current numbers; if a DPO is named,
  DPO contact details are on the privacy notice and communicated to the CNPD (Art. 37(7);
  CNPD DPO page <https://www.cnpd.pt/organizacoes/outras-obrigacoes/encarregado-de-protecao-de-dados/>
  **[Unverified]** — not opened for this standard); the DPO's other duties are listed and checked against
  WP243 §3.5.

### LAW-GDPR-11 — Security appropriate to health data (Must)

- **Source:** Art. 32 (pseudonymisation and encryption, confidentiality, integrity, availability,
  resilience, restore, regular testing). Lei 58/2019 art. 29(2) (health data handled by people under
  secrecy, with "adequate information security measures") and 29(7) (access permissions by need to know,
  prior authentication, electronic log of access).
- **Applies because:** special-category data, video, transcripts, documents.
- **Self-check:** encryption at rest for session records and documents (private bucket, API-only reads);
  MFA for staff and experts; role-based access tested (a member cannot read another member's record; a
  clinic admin cannot read a clinician's private notes unless the clinic is controller); backups restored
  in a dated drill; an access-log screen per record.

### LAW-GDPR-12 — Breach notification within 72 hours (Must)

- **Source:** Art. 33(1): notify the supervisory authority "without undue delay and, where feasible, not
  later than 72 hours after having become aware", unless unlikely to result in a risk; Art. 33(2):
  processor notifies the controller without undue delay; Art. 33(5): keep a register of all breaches;
  Art. 34: tell data subjects when high risk. CNPD page:
  <https://www.cnpd.pt/organizacoes/outras-obrigacoes/violacao-de-dados-ou-data-breach/>; form:
  <https://www.cnpd.pt/databreach/>.
- **Applies because:** Eleva is controller (accounts, bookings) and processor (session records). In the
  processor role, the expert-controller must be told so they can meet their own 72 hours.
- **Self-check:** `legal/breach-response.md` exists with a 24-hour target to notify experts and a 72-hour
  target to notify the CNPD; a register exists even if empty; one tabletop exercise is dated and recorded.

### LAW-GDPR-13 — International transfers have a valid tool, vendor by vendor (Must)

- **Source:** Chapter V, Arts 44–49. Adequacy decisions list (European Commission),
  <https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en>:
  includes the United States for "commercial organisations participating in the EU-US Data Privacy
  Framework" (decision of 10 July 2023; first review report 9 October 2024) and the United Kingdom
  (renewed December 2025). Standard contractual clauses: Commission Implementing Decision (EU) 2021/914
  **[Unverified]** (cited in the repo, not re-read). EDPB Recommendations 01/2020 on supplementary measures
  **[Unverified]** (cited in the repo).
- **Applies because:** most vendors are US companies, even when data sits in EU regions; staff access or
  support from the US is a transfer.
- **Per vendor category:**

  | Category                          | Typical risk                                                                                       | What to hold                                                                                                                                   |
  | --------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
  | Hosting, database, cache, storage | EU region but US parent and support access                                                         | EU region set in config; DPA; DPF listing **or** SCCs; note of who can access from outside the EEA                                             |
  | Video and transcription           | Real-time audio of health conversations; sub-processor for speech-to-text                          | DPA; DPF or SCCs for the vendor **and** its speech-to-text sub-processor; EU region if offered; transcript retention by the vendor set to zero |
  | AI model for summaries            | Health text sent to a model provider; the repo notes the model provider is **not** on the DPF list | SCCs plus a transfer assessment; zero data retention; no training on inputs; EU processing if available; DPIA covers it                        |
  | Email, SMS                        | Names, phone numbers, appointment content                                                          | Keep health details out of message bodies; DPA; DPF or SCCs                                                                                    |
  | Error monitoring                  | Can leak request bodies                                                                            | Scrub PII; DPA; DPF or SCCs                                                                                                                    |
  | Payments                          | Independent controller for parts of its processing                                                 | Its own terms; DPF or SCCs for its US entity                                                                                                   |
  | Sign-in with Google or Microsoft  | Independent controllers chosen by the user                                                         | Notice only                                                                                                                                    |

- **Self-check:** for each vendor, a row with: DPA link, region, transfer tool, date checked on the live
  DPF list (<https://www.dataprivacyframework.gov/list>, **[Unverified]** — not opened for this standard).
  `legal/fact-sheet.md` §2 already holds most of this.

### LAW-GDPR-14 — Children and minimum age (Must)

- **Source:** Art. 8(1): for information society services offered directly to a child on the basis of
  consent, the child must be at least 16; Member States may lower this to no less than 13. Portugal sets
  13 (Lei 58/2019 art. 16, see LAW-PT-03).
- **Applies because:** Eleva is an online service. But Art. 8 only covers consent-based processing. Health
  care for minors also raises civil capacity, parental consent to care and professional-code questions,
  which Art. 8 does not settle. **[Lawyer]**
- **Self-check:** sign-up asks for date of birth or an age declaration; terms set a minimum age (18 is the
  simplest line for paid health bookings); a guest booking cannot bypass the age gate; experts are told
  what to do if a minor books.

### LAW-GDPR-15 — Keep data only as long as needed (Must)

- **Source:** Art. 5(1)(c) minimisation, 5(1)(e) storage limitation. Lei 58/2019 art. 21 (see LAW-PT-05).
- **Applies because:** clinical records, invoices and logs have different periods; transcripts and AI
  drafts are high-risk and can be short-lived.
- **Self-check:** `legal/retention-schedule.md` and `data-retention-export-matrix.md` agree; a scheduled
  job deletes expired data and leaves a log; unpublished AI drafts and raw transcripts have the shortest
  period.

### LAW-GDPR-16 — No solely automated decisions with significant effects on health data (Must)

- **Source:** Art. 22(1); Art. 22(4): such decisions "shall not be based on special categories" unless
  9(2)(a) or (g) applies with safeguards. WP248 criterion 2.
- **Applies because:** the AI summary is a draft for the expert. If an expert reviews and decides, it is
  not a solely automated decision. Ranking experts or blocking members by algorithm could be.
- **Self-check:** the AI summary is labelled as a draft, needs an expert action to publish, and the
  expert can edit or discard it; no automatic triage, scoring or refusal of members based on health data.

### LAW-GDPR-17 — Accountability: show your work (Must)

- **Source:** Art. 5(2), Art. 24.
- **Self-check:** a single index (the `legal/README.md` table) with owner and last review date per
  document; decisions logged in `decision-log.md`.

---

## 2. Portugal — data protection specifics

### LAW-PT-01 — Health data access follows "need to know" (Must)

- **Source:** Lei 58/2019, art. 29(1),
  <https://files.diariodarepublica.pt/1s/2019/08/15100/0000300040.pdf> (DRE page:
  <https://diariodarepublica.pt/dr/detalhe/lei/58-2019-123815982>).
- **Self-check:** access matrix by role; support staff cannot open session records without a logged
  reason.

### LAW-PT-02 — Everyone who touches health data is bound by secrecy (Must)

- **Source:** Lei 58/2019 art. 29(2) (processing under 9(2)(h) "deve ser efetuado por um profissional
  obrigado a sigilo ou por outra pessoa sujeita a dever de confidencialidade"); art. 29(4) (company
  officers, workers and service providers of a controller of health data, and the DPO, are bound by a duty
  of secrecy).
- **Self-check:** confidentiality clause in every staff and contractor agreement; vendor DPAs include
  confidentiality (Art. 28(3)(b)).

### LAW-PT-03 — Age of digital consent is 13 (Must)

- **Source:** Lei 58/2019 art. 16(1)–(2): consent-based processing for information society services
  offered directly to children is lawful from 13; below 13, legal representatives consent, "de
  preferência com recurso a meios de autenticação segura".
- **Applies because:** newsletter and cookie consent are consent-based. Health bookings are covered by
  LAW-GDPR-14.
- **Self-check:** newsletter sign-up and cookie banner are not offered to under-13s, or parental consent
  exists.

### LAW-PT-04 — DPO rules in Portugal (Must if a DPO is designated)

- **Source:** Lei 58/2019 art. 9 (no professional certification needed; technical autonomy whatever the
  contract), art. 10 (professional secrecy, which continues after the role ends), art. 11 (extra tasks:
  periodic and unplanned audits; staff awareness on reporting incidents), art. 13 (private entities must
  designate a DPO when the main activity involves large-scale special-category processing).
- **Self-check:** the appointment letter mentions autonomy, secrecy and the art. 11 audit task.

### LAW-PT-05 — Retention periods and erasure under a legal hold (Must)

- **Source:** Lei 58/2019 art. 21(1) (period set by law or, if none, what the purpose needs), 21(3) (data
  needed to prove compliance may be kept until the limitation period ends), 21(4) (destroy or anonymise
  when the purpose ends), 21(5) (where law sets a retention period, erasure under GDPR Art. 17 can only be
  exercised after that period).
- **Self-check:** each row in the retention schedule cites a law or a reasoned purpose.

### LAW-PT-06 — Tell the person when their health data is accessed (Should; scope [Lawyer])

- **Source:** Lei 58/2019 art. 29(6): "O titular dos dados deve ser notificado de qualquer acesso realizado
  aos seus dados pessoais", with the controller ensuring a traceability and notification mechanism;
  29(7) foresees a joint ministerial portaria on minimum security measures.
- **Applies because:** the expert (controller) holds records on Eleva's system; Eleva builds the tool.
  Whether the CNPD applies this to private providers, and whether the portaria exists, is not confirmed.
  **[Unverified]** **[Lawyer]**
- **Self-check:** an access-log view per record (already partly built per
  `legal/positions-d06-d11-d12.md` D-11); a member-facing "who viewed my record" view or notice, if the
  lawyer confirms it is required.

### LAW-PT-07 — Health information belongs to the person; experts keep the record (Must for experts; Should for Eleva's tools)

- **Source:** Lei 12/2005 art. 3(1) (health information is "propriedade da pessoa"; care units are its
  depositaries), art. 3(2)–(3) (right to know the whole clinical file), art. 5 (clinical file contents and
  who may consult it), <https://files.diariodarepublica.pt/1s/2005/01/018a00/06060611.pdf>. Original 2005
  text read; later amendments not checked **[Unverified]**.
- **Applies because:** Eleva's tools hold the experts' session records.
- **Self-check:** members can see published records and export them; the tool lets the expert keep and
  export a full record when leaving Eleva.

### LAW-PT-08 — Direct marketing by email follows Lei 41/2004 art. 13-A (Must)

- **Source:** CNPD DIRETRIZ/2022/1 on direct-marketing e-communications,
  <https://www.cnpd.pt/umbraco/surface/cnpdDecision/download/121958>: art. 13-A of Lei 41/2004 needs
  prior express consent for marketing to natural persons, allows marketing to existing customers for
  similar products with an easy opt-out, and art. 13-B requires a list of those who consented and of
  customers who did not object.
- **Self-check:** newsletter sign-up is a separate, unticked box; every email has a one-click
  unsubscribe; a consent log with date, source and text version.

---

## 3. ePrivacy and cookies

### LAW-EPR-01 — Prior consent for non-essential cookies and similar tech (Must)

- **Source:** Lei 41/2004 art. 5 as amended by Lei 46/2012 (prior consent based on clear and complete
  information; exceptions for storage strictly needed to transmit a communication or to provide a service
  the user explicitly asked for). Lei text page: <https://diariodarepublica.pt/dr/detalhe/lei/41-2004-480710>
  (page did not render for the automated reader; wording confirmed through the CNPD sources below).
  CNPD information note on cookies, 25 June 2021,
  <https://www.cnpd.pt/media/x2zdus50/nota-informativa-cnpd_cookies_20210625.pdf>: website owners "são
  responsáveis por todos os cookies" they allow, and must obtain consent where needed, "como é o caso de
  cookies para fins de analítica". EU basis: Directive 2002/58/EC Art. 5(3) as amended by Directive
  2009/136/EC, <https://eur-lex.europa.eu/eli/dir/2002/58/oj> (the amended wording was not re-read
  **[Unverified]**).
- **Applies because:** Eleva runs a consent manager across several apps and embeds third-party content
  (newsletter).
- **Self-check:** with a clean browser, load each public page and confirm no analytics or marketing
  cookie, pixel or local-storage key is set before "Accept"; "Reject all" is as easy as "Accept all" on
  the first layer; embeds stay blocked until consent; consent can be changed from the footer and the user
  menu; consent records are kept.

### LAW-EPR-02 — Consent is valid: free, specific, informed, unambiguous, withdrawable (Must)

- **Source:** GDPR Art. 4(11), Art. 7; EDPB Guidelines 05/2020 on consent (dated 4 May 2020),
  <https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en>.
  The page was opened; the PDF could not be downloaded. From the guidelines as generally known: cookie
  walls do not give valid consent and scrolling is not consent **[Unverified paragraph numbers]**.
  CNPD DIRETRIZ/2022/1 paras 29–30: silence and pre-ticked boxes are not consent.
- **Self-check:** no pre-ticked boxes; no access blocked for refusing cookies; withdrawal is one click.

### LAW-EPR-03 — No deceptive design in consent and privacy choices (Should)

- **Source:** EDPB Guidelines 03/2022 on deceptive design patterns in social media platform interfaces,
  version 2.0 (24 February 2023),
  <https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-032022-deceptive-design-patterns-social-media_en>.
  Categories: Overloading, Skipping, Stirring, Obstructing, Fickle, Left in the dark. Written for social
  media, but the same tests fit any consent or privacy screen. DSA Art. 25 also bans deceptive interfaces
  for online platforms, but micro and small platforms are exempt from that section (see LAW-DSA-01).
- **Self-check:** review the cookie banner, sign-up, transcript switch and account deletion screens
  against the six categories; record the result.

---

## 4. EU AI Act — Regulation (EU) 2024/1689, as amended by Regulation (EU) 2026/1744

Sources: AI Act, <https://eur-lex.europa.eu/eli/reg/2024/1689/oj>; Digital Omnibus on AI, Regulation (EU)
2026/1744 of 8 July 2026 (OJ 24.7.2026), <https://eur-lex.europa.eu/eli/reg/2026/1744/oj>.

**Timeline that matters to Eleva (as amended):**

- Chapters I and II (definitions, AI literacy, prohibited practices) apply from 2 February 2025.
- General application, including Art. 50 transparency, from 2 August 2026.
- Providers whose content-generating systems were on the market before 2 August 2026 have until
  **2 December 2026** to meet Art. 50(2) (new Art. 111(4) inserted by 2026/1744).
- High-risk under Annex III: from **2 December 2027**. High-risk under Art. 6(1) and Annex I (AI that is,
  or is a safety part of, a product such as a medical device): from **2 August 2028**.

### LAW-AI-01 — Know Eleva's role: provider or deployer (Must)

- **Source:** Art. 3(3) "provider" (develops an AI system or has one developed and "puts the AI system into
  service under its own name or trademark"); Art. 3(4) "deployer" (uses an AI system under its authority).
- **Applies because:** Eleva builds a summary and transcript feature on a third-party model and offers it
  under the Eleva name. That likely makes Eleva the **provider** of that AI system and the model vendor the
  general-purpose model provider. The expert using it is a **deployer**.
- **Self-check:** an AI register listing each AI feature, its model, its role, its purpose and its risk
  class.

### LAW-AI-02 — AI literacy for staff and experts (Must, softened in 2026)

- **Source:** Art. 4 as replaced by 2026/1744: providers and deployers "shall take measures to support the
  development of AI literacy" of staff and others operating AI on their behalf; it "does not require ...
  any specific level of AI literacy of any individual".
- **Self-check:** a short guide for experts on what the summary can and cannot do, its error modes, and
  that they must check it; a record of staff who read it.

### LAW-AI-03 — Transparency for AI-generated text (Must from 2 August 2026, with the 2 December 2026 grace for systems already on the market)

- **Source:** Art. 50(2): providers of systems generating synthetic text must mark outputs "in a
  machine-readable format and detectable as artificially generated". It does not apply where the system
  performs "an assistive function for standard editing or do[es] not substantially alter the input data".
  Art. 50(4) second subparagraph covers deployers publishing AI text to inform the public on matters of
  public interest (not Eleva's case). Art. 50(5): information at the latest at first interaction, and
  accessible.
- **Applies because:** an AI summary of a session generates new text; a raw transcript arguably does not
  substantially alter the input. Whether the summary falls under the "assistive function" exception is
  open. **[Lawyer]**
- **Self-check:** every AI draft carries a visible "AI draft — checked by your expert on <date>" label and
  a machine-readable flag in the stored record and in exports; the member sees the label on any published
  summary.

### LAW-AI-04 — Check the risk class; watch the medical-device line (Must to assess; Should to monitor)

- **Source:** Art. 6(1) and Annex I (AI that is a product, or a safety component of a product, under listed
  EU product law such as the Medical Devices Regulation); Art. 6(2) and Annex III (listed use cases; women's
  health documentation is not among them as read). Medical Devices Regulation (EU) 2017/745 and its
  software qualification guidance **[Unverified]** — not re-read.
- **Applies because:** a summary that only records what was said is unlikely to be a medical device. A
  feature that suggests diagnoses, treatments or risk scores could be software as a medical device, which
  would also make it high-risk under the AI Act from 2 August 2028.
- **Self-check:** a written "intended purpose" statement for each AI feature, saying it does not diagnose
  or recommend treatment; prompts and UI that do not invite diagnostic use; a review gate before adding any
  feature that suggests care decisions.

### LAW-AI-05 — GDPR still governs the AI feature (Must)

- **Source:** AI Act Art. 2(7) (without prejudice to GDPR) **[Unverified article number]**; GDPR Arts 5,
  9, 22, 25, 28, 35.
- **Self-check:** DPIA section on transcription and AI; zero retention and no training at the model vendor
  (contract evidence on file); member is told before transcription starts and can refuse without losing
  the session.

---

## 5. Health sector in Portugal

### LAW-HLT-01 — Each expert or clinic that delivers care is registered with the ERS (Must, for experts and clinics; Eleva verifies)

- **Source:** ERS FAQ on mandatory registration,
  <https://www.ers.pt/pt/prestadores/perguntas-frequentes/faqs/perguntas-frequentes-sobre-obrigatoriedade-de-registo-na-ers/>:
  registration duty falls on whoever operates a health establishment, including a self-employed
  professional who presents themselves to patients as the responsible provider (for example by issuing
  their own invoices). Telemedicine units are covered, including where the server sits outside mainland
  Portugal but care targets patients there. Legal basis cited by the ERS: DL 126/2014 (ERS Statutes)
  art. 26; ERS Regulamento 66/2015; Portaria 150/2015 (fees: one-off from €1,000, reduced to €200 for
  qualifying part-time liberal professionals; annual contribution from €500, reduced to €25). Operating
  unregistered: fines €1,000–3,740.98 (individuals) and €1,500–44,891.81 (companies).
- **Applies because:** experts invoice members and present themselves as the provider. The ERS page does
  not address intermediary platforms.
- **Self-check:** expert onboarding collects the ERS registration number and checks it; the profile shows
  it (see LAW-HLT-04); experts without it cannot publish paid services.

### LAW-HLT-02 — Eleva itself is an intermediary, not a provider (Must keep true; [Lawyer])

- **Source:** DL 126/2014 art. 4 and 26; DL 127/2014 (licensing of health establishments) **[Repo]**
  (`legal/ers-position.md`).
- **Applies because:** if Eleva employs clinicians, sets clinical protocols, issues care invoices or
  presents itself as the provider, it may need ERS registration and possibly a licence.
- **Self-check:** terms, invoices, emails and the booking page all name the expert as the provider; Eleva
  invoices only its own fee; triggers in `legal/ers-position.md` §5 are reviewed at each new feature.

### LAW-HLT-03 — Only licensed professionals for regulated acts (Must)

- **Source:** each Ordem's statute (Médicos, Enfermeiros, Psicólogos, Fisioterapeutas, Nutricionistas, etc.)
  **[Repo]** — professional-code links are in `legal/retention-schedule.md` and `legal/ers-position.md`;
  not re-read here.
- **Applies because:** founder decision (2026-10-29): only regulated professionals with a licence checked
  against their Ordem may sell at launch.
- **Self-check:** onboarding stores the cédula number and Ordem, a verification date and who verified; a
  periodic recheck; suspension flow if a licence lapses.

### LAW-HLT-04 — Health advertising rules on expert profiles (Must)

- **Source:** DL 238/2015 and ERS Regulamento 1058/2016 **[Repo]** (`legal/fact-sheet.md` §5: profile must
  show name, cédula number and issuing Ordem, qualifications, ERS number, address for in-person care).
- **Self-check:** a profile template with all required fields; publishing is blocked until they are
  filled; no claims of cure or guaranteed results in Eleva marketing.

### LAW-HLT-05 — Teleconsultation good practice (Should for Eleva's tools; Must for experts)

- **Source:** ERS, "Guia Prático – Prestação de Teleconsultas" (2024),
  <https://www.ers.pt/media/0grngycb/guia-pr%C3%A1tico_ers_-prestacao_teleconsultas.pdf>, issued with ERS
  Supervisory Alert 7/2024. Before the teleconsultation: inform the patient how care works remotely and the
  alternatives; inform of costs; inform of any recording of sound or image and get consent for it; obtain
  free and informed consent and note it in the clinical record. During: quiet, private place; check
  connection quality; use authenticated institutional contacts; identify everyone present; no unauthorised
  third parties; respect the right to a companion. After: record the information produced in the clinical
  record and give the patient access to it.
- **Applies because:** Eleva supplies the video room, join links, transcript and records tool.
- **Self-check:** pre-session screen explains remote care, cost and transcript; a consent tick stored in
  the session record; in-call participant list with names; one invitee per token; post-session record
  visible to the member.

### LAW-HLT-06 — Clinical records: kept by the expert under their own code (Must for experts; Eleva supports)

- **Source:** Lei 12/2005 art. 5 (see LAW-PT-07); professional codes **[Repo]**; ERS teleconsultation guide
  ("Registar a informação produzida no processo clínico do utente").
- **Self-check:** expert can keep, export and hand over records; deletion of a member account does not
  destroy records under the expert's legal hold (D-12).

### LAW-HLT-07 — SNS/DGS telehealth guidance (Should, [Unverified])

- **Source:** the ERS guide points to SPMS telehealth materials,
  <https://www.spms.min-saude.pt/materiais-divulgacao-telesaude/> **[Unverified]** (not opened). No DGS
  norm specific to private teleconsultation platforms was confirmed for this standard.
- **Self-check:** a reviewer confirms whether any DGS norm applies to private sessions.

---

## 6. Consumer and marketplace law

**Key scope point.** The Consumer Rights Directive does not apply to "contracts ... for healthcare as defined
in point (a) of Article 3 of Directive 2011/24/EU, whether or not they are provided via healthcare
facilities" (Directive 2011/83/EU Art. 3(3)(b), <https://eur-lex.europa.eu/eli/dir/2011/83/oj>). Portugal
copies this: DL 24/2014 art. 2(3)(f) says arts 4 to 21 do not apply to "contratos relativos a serviços de
cuidados de saúde" (consolidated text at
<https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=2062&tabela=leis>). So the member's contract
with a regulated expert is outside the distance-selling and withdrawal rules. Eleva's **own** contracts
(its service fee to members, if any, and its terms with experts) are not health care. Whether Eleva's fee is
a separate consumer contract is an open question. **[Lawyer]**

### LAW-CON-01 — Withdrawal right on Eleva's own consumer services (Must if Eleva sells a service to members)

- **Source:** CRD Arts 9 and 16(a) (no withdrawal for service contracts "after the service has been fully
  performed if the performance has begun with the consumer's prior express consent, and with the
  acknowledgement that he will lose his right of withdrawal"); DL 24/2014 art. 10 (14 days), art. 15
  (express request before services start during the period), art. 17(1)(a) (no withdrawal once fully
  performed with prior express consent and acknowledgement).
- **Applies because:** a member's service fee, a subscription, or any non-health product Eleva sells.
- **Self-check:** if a booking includes an Eleva fee within 14 days, checkout records an express request to
  start and an acknowledgement; cancellation tiers (Flexible/Moderate/Strict) are shown before payment.

### LAW-CON-02 — Marketplace transparency (Should for health bookings, given the exclusion; Must for non-health offers)

- **Source:** CRD Art. 6a, inserted by Directive (EU) 2019/2161 (Omnibus),
  <https://eur-lex.europa.eu/eli/dir/2019/2161/oj>: main ranking parameters and their relative importance;
  whether the third party is a trader; that consumer law does not apply if not a trader; how obligations
  are split between platform and seller. Portugal: DL 24/2014 art. 4-A (added by DL 109-G/2021), which sits
  inside arts 4–21 and so is excluded for health contracts.
- **Self-check:** booking page shows "Your session is with <expert>, who provides and is responsible for
  the care. Eleva runs the booking and payment."; a "How we order results" page linked from search.

### LAW-CON-03 — Reviews must be genuine and say how they are checked (Must if reviews are shown)

- **Source:** Directive 2005/29/EC (Unfair Commercial Practices) as amended by 2019/2161: Art. 7(6) (if a
  trader gives access to reviews, information on whether and how it checks they come from real customers
  is material); Annex I points 23b (claiming reviews are from real users without reasonable steps to check)
  and 23c (fake or manipulated reviews) are always unfair.
- **Self-check:** only members with a completed session can review; the page says so; negative reviews are
  not hidden; no reviews bought or written by staff.

### LAW-CON-04 — Prices shown in full, with VAT (Must)

- **Source:** Lei 24/96 (Consumer Protection Law) right to information
  (<https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=726&tabela=leis>); price-indication rule
  DL 138/90 **[Unverified]** — not re-read.
- **Self-check:** the price on the profile equals the price at checkout, VAT included or exemption stated,
  with any Eleva fee shown before payment.

### LAW-CON-05 — Electronic complaints book (Must)

- **Source:** DL 156/2005 art. 5-B (consolidated at
  <https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=737&tabela=leis>): providers must hold the
  electronic complaints book, must publish access to the Digital Platform on their website "em local visível
  e de forma destacada", and must answer within 15 working days. ERS FAQ for health providers:
  <https://www.ers.pt/pt/prestadores/perguntas-frequentes/faqs/livro-de-reclamacoes-eletronico/> (fines
  €650–1,500 individuals, €1,700–24,000 companies). Platform: <https://www.livroreclamacoes.pt>.
- **Applies because:** Eleva sells services to consumers online; each expert has their own book as a health
  provider.
- **Self-check:** footer link to the complaints book on every public page; a process that answers within
  15 working days; profiles link to the expert's own book or tell members where to find it.

### LAW-CON-06 — Alternative dispute resolution information; no ODR link (Must)

- **Source:** Lei 144/2015 art. 18 **[Repo]** (`legal/fact-sheet.md` "Consumer dispute resolution", which
  names CACCL and CNIACC and cites the gov.pt page). Regulation (EU) 2024/3228 closed the EU ODR platform
  on 2025-07-20 **[Repo]**.
- **Self-check:** terms and website name the ADR entities and say whether Eleva adheres; no dead ODR link.

### LAW-CON-07 — E-commerce information duties (Must)

- **Source:** DL 7/2004 **[Repo]** (company name, address, registration, NIF, contact email).
- **Self-check:** footer or legal notice shows the legal name, registered office, registry and NIPC, and a
  contact.

### LAW-DSA-01 — Digital Services Act: the duties a small online platform still has (Must)

- **Source:** Regulation (EU) 2022/2065, <https://eur-lex.europa.eu/eli/reg/2022/2065/oj>.
  - Exempt for micro and small enterprises (Recommendation 2003/361/EC: small = under 50 staff and turnover
    or balance sheet up to €10 million; micro = under 10 and up to €2 million): Art. 15 transparency
    reports (Art. 15(2)); the whole of Section 3, Arts 20–28 (internal complaints system, out-of-court
    dispute settlement, trusted flaggers, deceptive design, advertising, recommender transparency, minors)
    except Art. 24(3) (Art. 19(1)); Section 4, Arts 30–32 for marketplaces (trader traceability, compliance
    by design, right to information) (Art. 29(1)).
  - Still apply: Art. 11 (point of contact for authorities), Art. 12 (point of contact for users),
    Art. 14 (terms and conditions that explain content moderation), Art. 16 (notice and action), Art. 17
    (statement of reasons when removing content or suspending), Art. 18 (notify authorities of suspected
    criminal offences threatening life or safety), Art. 24(3) (give user numbers to the regulator on
    request).
- **Applies because:** Eleva hosts expert profiles and service listings for the public, so it is an
  online platform and a marketplace.
- **Self-check:** a "Report this profile" link on every public profile and listing that sends a structured
  notice; a template statement of reasons; a contact page naming a single point of contact for authorities
  and for users; a dated check that Eleva is still micro or small. The Portuguese Digital Services
  Coordinator **[Unverified]**.

### LAW-P2B-01 — Platform-to-business duties toward experts and clinics (Must)

- **Source:** Regulation (EU) 2019/1150, <https://eur-lex.europa.eu/eli/reg/2019/1150/oj>: Art. 3 (plain
  terms; grounds for suspension; changes notified at least 15 days ahead); Art. 4 (statement of reasons for
  restriction or suspension; at least 30 days' notice before ending the whole service, on a durable
  medium); Art. 5 (main ranking parameters in the terms); Art. 7 (differentiated treatment); Art. 8
  (specific terms); Art. 9 (data access); Art. 10 (limits on other sales channels). Art. 11 (internal
  complaint system) and Art. 12 (mediators) do not apply to small enterprises (Arts 11(5), 12(7)).
- **Applies because:** experts and clinics are business users offering services to consumers through
  Eleva.
- **Self-check:** expert terms have sections on ranking, suspension, data access and change notice; a
  change-log email to experts at least 15 days before term changes.

---

## 7. Payments and tax

### LAW-PAY-01 — Collecting and passing on money: licence or exclusion (Must to decide; [Lawyer])

- **Source:** PSD2, Directive (EU) 2015/2366, <https://eur-lex.europa.eu/eli/dir/2015/2366/oj>, Art. 3(b):
  excludes payments "through a commercial agent authorised via an agreement to negotiate or conclude the
  sale or purchase of goods or services on behalf of only the payer or only the payee". Recital 11: the
  exclusion should not cover e-commerce platforms acting for both buyers and sellers without a real margin
  to negotiate. EBA Single Rulebook Q&A 2020_5354 (answer by the Commission, final 3 December 2021),
  <https://www.eba.europa.eu/single-rule-book-qa/qna/view/publicId/2020_5354>: a platform receiving payment
  for the payee is not excluded just because the payment settles the payer's debt.
- **Applies because:** members pay; experts receive their share after Eleva's commission.
- **Practical reading:** if the licensed payment provider holds and moves the funds (the expert is the
  connected account and Eleva never holds client money), Eleva may not be providing a payment service. If
  Eleva holds or controls the funds, it needs a licence or a valid exclusion. `legal/payment-services-position.md`
  covers this in depth.
- **Self-check:** a funds-flow diagram showing whose account money sits in at each step; written
  confirmation from the payment provider of the model used; no Eleva bank account receives member money.

### LAW-TAX-01 — Invoice Eleva's commission with certified software and report to the AT (Must)

- **Source:** Portaria 363/2010 (certification of invoicing software),
  <https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Portaria_363_2010.pdf>;
  DL 28/2019 (invoicing rules, ATCUD) and DL 198/2012 (communication of invoices to the AT) — found on the
  AT site but not opened for this standard **[Unverified]**.
- **Applies because:** Eleva invoices its own fee; it uses certified third-party invoicing software.
- **Self-check:** each commission invoice comes from the certified software with ATCUD and QR code; monthly
  communication to the AT is confirmed; the invoice describes the service in plain words with the session
  date.

### LAW-TAX-02 — VAT on Eleva's commission (Must; [Lawyer])

- **Source:** European Commission, place of taxation of services,
  <https://taxation-customs.ec.europa.eu/taxation/vat/vat-directive/place-taxation_en>: B2B, where the
  customer is established (VAT Directive Art. 44); B2C, where the supplier is established (Art. 45); B2C
  intermediaries acting in the name of another, where the underlying transaction takes place (Art. 46).
  VIES checks for EU business customers **[Unverified]** (Commission VIES page not opened).
- **Applies because:** if Eleva charges experts (businesses), place of supply follows the expert's country
  and cross-border EU experts need a valid VAT number check (reverse charge). If Eleva charges members a fee
  as intermediary, Art. 46 points to where the health service takes place. Health services may be exempt;
  Eleva's intermediation fee usually is not. Many Portuguese health professionals are VAT-exempt; how that
  interacts with B2B rules for Eleva's fee needs advice.
- **Self-check:** a VAT decision table (who is charged, country, VAT status, VIES result, rate or reverse
  charge) signed off by the accountant; VIES result stored with each B2B invoice.

### LAW-TAX-03 — DAC7 seller reporting (Must)

- **Source:** Directive (EU) 2021/514, <https://eur-lex.europa.eu/eli/dir/2021/514/oj>, transposed by
  Lei 36/2023 **[Repo]** (`legal/fact-sheet.md` §5: personal services are a relevant activity; report by
  31 January).
- **Self-check:** onboarding collects the seller data DAC7 needs; a yearly report file is produced and
  filed.

---

## 8. Accessibility

### LAW-ACC-01 — European Accessibility Act for e-commerce services (Must unless micro; Should regardless)

- **Source:** Directive (EU) 2019/882, <https://eur-lex.europa.eu/eli/dir/2019/882/oj>: applies to listed
  services provided to consumers after 28 June 2025 (Art. 2(2)), including "e-commerce services", defined as
  services provided at a distance through websites and mobile apps at the consumer's request "with a view
  to concluding a consumer contract" (Art. 3). Art. 4(5): "Microenterprises providing services shall be
  exempt" from the accessibility requirements. Portugal: DL 82/2022 (with Portaria 220/2023)
  **[Repo]** — the Portuguese article numbers for the micro exemption were not confirmed **[Unverified]**.
- **Applies because:** booking and paying online is an e-commerce service. While Eleva has fewer than 10
  staff and turnover or balance sheet up to €2 million, it is exempt. It loses the exemption as it grows.
- **Self-check:** a dated note of headcount and turnover; an accessibility statement anyway; a WCAG 2.1 AA
  check of sign-up, search, booking, payment, join and records screens (keyboard only, screen reader,
  contrast, captions in video).

---

## 9. NIS2 (brief)

### LAW-NIS-01 — Likely out of scope by size; check yearly (Should)

- **Source:** Directive (EU) 2022/2555, <https://eur-lex.europa.eu/eli/dir/2022/2555/oj>, Art. 2(1): applies
  to Annex I and II entity types that are at least medium-sized under Recommendation 2003/361/EC (50 staff,
  or turnover above €10 million and balance sheet above €10 million). Annex II lists "Providers of online
  marketplaces". Annex I lists healthcare providers as defined in Directive 2011/24/EU; Eleva is not one.
  Art. 2(2): some entities are in scope regardless of size (for example sole providers of an essential
  service, or those designated by a Member State). The Portuguese transposition **[Unverified]**.
- **Self-check:** yearly size check; if Eleva crosses medium size, start NIS2 registration and reporting;
  `legal/breach-response.md` already mentions the 24-hour CNCS early warning.

---

## What a free review panel checks

A panel of three, each scoring out of 10, can review this with no paid help. Each reviewer uses only this
document, the public pages and a test account.

**Reviewer 1 — Privacy and data protection**

1. Open the privacy notice in EN, PT and ES. Tick every Art. 13 item (LAW-GDPR-05).
2. Read the RoPA and DPIA. Do the screens match them? Is there one DPIA section per high-risk feature?
3. With a test account: request an export and a deletion. Time it. Check what is kept and why.
4. Clean browser: check cookies before consent; reject all; reopen settings (LAW-EPR-01).
5. Check the vendor table against the live sub-processor page and DPF list (LAW-GDPR-13).
6. Read the DPO memo: are the four WP243 factors applied to real numbers?

**Reviewer 2 — Health and professional rules**

1. Open three expert profiles: name, cédula, Ordem, ERS number, address for in-person (LAW-HLT-04).
2. Book a session: does the pre-session screen say how remote care works, its cost and whether there is
   a transcript, and does it record consent (LAW-HLT-05)?
3. Read the terms: is the expert clearly the provider and Eleva the intermediary (LAW-HLT-02)?
4. Check the AI summary: labelled as draft, needs expert approval, no diagnosis wording (LAW-AI-03/04).

**Reviewer 3 — Consumer, marketplace and money**

1. Footer: complaints book link, ADR entities, company details (LAW-CON-05/06/07).
2. Price on profile equals price at checkout, VAT clear (LAW-CON-04).
3. "Report this profile" exists and leads to a structured notice (LAW-DSA-01).
4. Expert terms: ranking, suspension reasons, 15-day change notice (LAW-P2B-01).
5. Funds-flow diagram: who holds money at each step (LAW-PAY-01).
6. One commission invoice: certified, ATCUD, plain description, session date (LAW-TAX-01).

**Scoring.** For each item: 2 = met with evidence, 1 = partly met or evidence missing, 0 = not met. Record
the evidence path (file, screenshot or test log) next to each score.

---

## Gap list against the existing `docs/eleva-v3/legal` pack

**Already covered well (re-check only):**

| Item                                                                 | Covered in                                                                                                                      |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Lawful bases and Art. 9 conditions per activity (GDPR-01/02)         | `legal/ropa.md` Summary table                                                                                                   |
| Records of processing for both roles (GDPR-08)                       | `legal/ropa.md`                                                                                                                 |
| DPIA incl. video, transcription and AI drafts (GDPR-09)              | `legal/dpia.md` (cites CNPD Regulamento 1/2018; the DR publication number is 798/2018, both are correct)                        |
| DPO need, tasks, independence (GDPR-10, PT-04)                       | `legal/dpo-appointment.md` (chooses an external service; this standard notes the law also allows a non-conflicted staff member) |
| Breach procedure and CNPD form (GDPR-12)                             | `legal/breach-response.md`                                                                                                      |
| Processor terms checklist (GDPR-04)                                  | `legal/experts-dpa-checklist.md`                                                                                                |
| Retention and legal holds (GDPR-15, PT-05)                           | `legal/retention-schedule.md`, `data-retention-export-matrix.md`                                                                |
| Access logging under Lei 58/2019 art. 29(6)–(7) (PT-06)              | `legal/positions-d06-d11-d12.md` D-11                                                                                           |
| Sub-processors and transfers (GDPR-13)                               | `legal/fact-sheet.md` §2, `legal/ropa.md` §4                                                                                    |
| ERS position, health advertising, experts' duties (HLT-01..04)       | `legal/ers-position.md`                                                                                                         |
| Payment-services analysis (PAY-01)                                   | `legal/payment-services-position.md`                                                                                            |
| Complaints book, ADR, law list (CON-05/06/07, TAX-03, DSA/P2B named) | `legal/fact-sheet.md` §5                                                                                                        |
| Refunds, no-shows, deletion vs retention                             | `legal/positions-d06-d11-d12.md`                                                                                                |

**Gaps or thin spots found:**

1. **AI Act after the Digital Omnibus (2026/1744).** The pack cites Art. 50 only. It does not record the
   2 December 2026 deadline for Art. 50(2), the provider/deployer analysis, the softened Art. 4 AI literacy
   duty, or the medical-device line (LAW-AI-01..04).
2. **Joint-controller analysis.** No written note on why Eleva is processor and not joint controller for
   session records, citing EDPB 07/2020 paras 64–65 (LAW-GDPR-03).
3. **DPO "internal person" option and conflict list.** The memo picks an external service; it should also
   record the WP243 §3.5 conflict list and the four large-scale factors applied to current numbers
   (LAW-GDPR-10).
4. **Minimum age for members and health bookings.** Age 13 appears for consent; no clear member minimum
   age or minor-booking rule (LAW-GDPR-14, PT-03).
5. **DSA duties that still apply to a small platform.** The fact sheet names DSA "notice and action, trader
   traceability" — trader traceability (Art. 30) is exempt for micro/small platforms; the duties that do
   apply (Arts 11, 12, 14, 16, 17, 18) need their own checklist (LAW-DSA-01).
6. **P2B detail.** Named in the law list; no check of 15-day change notice, 30-day termination notice or
   ranking parameters in expert terms (LAW-P2B-01).
7. **Consumer-law exclusion for health care.** The fact sheet notes DL 24/2014 art. 2(3)(f); the pack does
   not say which consumer duties still apply to Eleva's own fee (LAW-CON-01/02).
8. **Reviews.** No rule for genuine reviews if the product shows them (LAW-CON-03).
9. **Complaints answer time.** The 15-working-day reply duty (DL 156/2005 art. 5-B(4)) is not recorded.
10. **VAT on the commission.** No VAT decision table, VIES check or Art. 46 intermediary analysis
    (LAW-TAX-02).
11. **Teleconsultation good practice (ERS 2024 guide).** Cited in `legal/ers-position.md`, but not turned
    into product checks (LAW-HLT-05).
12. **Accessibility.** Micro exemption noted; no dated size check or accessibility statement (LAW-ACC-01).
13. **NIS2.** Only mentioned in the breach procedure; no yearly size check (LAW-NIS-01).
14. **Deceptive design review.** No recorded check of consent and deletion screens against EDPB 03/2022
    (LAW-EPR-03).

---

## Open legal questions for a lawyer (later)

Stated neutrally, in no order of priority.

1. For session records, notes, transcripts and AI summaries, is the platform a processor for each expert or
   clinic, a joint controller with them, or a controller for some purposes?
2. For the platform's own processing of booking data that reveals health, is Art. 9(2)(h) with Art. 9(3)
   available to a non-provider whose staff are bound by contractual secrecy, or is explicit consent needed?
3. At what point does the platform's processing become "large scale" for Art. 37(1)(c), and is a DPO
   required during a small beta?
4. Does Lei 58/2019 art. 29(6) (notice of every access) apply to private providers and to their processor's
   tools, and has the implementing portaria under art. 29(7) been adopted?
5. What is the minimum age for a member to book a health session, and how should a booking for a minor be
   handled (parental consent, professional codes, civil capacity)?
6. Does the AI session summary fall under the Art. 50(2) exception for "assistive function for standard
   editing", and is the platform the provider of that AI system?
7. At what feature boundary would an AI summary or suggestion become software that is a medical device?
8. Does any intermediation, branding or quality control by the platform turn it into a health provider that
   must register with the ERS or hold a licence?
9. Is a platform fee paid by the member a separate consumer contract (with withdrawal rights and
   marketplace information duties), given that the care contract is excluded from consumer-rights law?
10. Does the funds flow fall outside payment-services licensing, either because the licensed provider holds
    the funds or under the commercial-agent exclusion, in light of PSD2 recital 11 and EBA Q&A 2020_5354?
11. What is the VAT treatment and place of supply of the platform's commission when charged to
    VAT-exempt Portuguese health professionals, to experts in other EU countries, and (if ever) to members?
12. For how long must the platform, as processor, keep clinical records when an expert leaves, and who
    holds them if the expert cannot be reached?
13. Which Portuguese authority is the Digital Services Coordinator, and which authority enforces the
    accessibility rules for e-commerce services?
14. Do professional codes allow transcription of sessions, and what consent form does each Ordem expect?

---

## Unverified items (confirm before relying on them)

- Directive 2002/58/EC Art. 5(3) wording as amended by Directive 2009/136/EC (the original 2002 text was
  read).
- Lei 41/2004 art. 5 and arts 13-A/13-B wording (read through CNPD documents; the DRE page did not render).
- EDPB Guidelines 05/2020 paragraph numbers on cookie walls and scrolling (PDF not downloadable).
- Commission SCC Decision (EU) 2021/914 and EDPB Recommendations 01/2020 (cited in the repo, not re-read).
- Live Data Privacy Framework list entries per vendor.
- CNPD DPO communication page.
- DL 82/2022 article numbers for the micro exemption; Portaria 220/2023 content.
- DL 28/2019 and DL 198/2012 invoicing details; current certified-software thresholds.
- VIES page; DL 138/90 price indication.
- Lei 12/2005 later amendments.
- AI Act Art. 2(7) article number; Medical Devices Regulation qualification of software.
- SPMS telehealth materials; any DGS norm for private teleconsultations.
- Portuguese NIS2 transposition and Digital Services Coordinator.
- Items marked **[Repo]** rely on the internal pack's own reading of DL 126/2014, DL 127/2014, DL 238/2015,
  ERS Regulamento 1058/2016, DL 7/2004, Lei 144/2015, Lei 36/2023 and professional codes.

---

## Sources opened for this standard (2026-12-07)

**EU law** (read from the Publications Office copies of the same official texts):
GDPR 2016/679 · Consumer Rights Directive 2011/83/EU · Omnibus Directive 2019/2161 · DSA 2022/2065 ·
P2B 2019/1150 · AI Act 2024/1689 · Digital Omnibus on AI 2026/1744 · EAA 2019/882 · NIS2 2022/2555 ·
PSD2 2015/2366 · ePrivacy 2002/58/EC (original text).

**EU guidance:** WP243 rev.01 (<https://ec.europa.eu/newsroom/article29/items/612048>, PDF
<https://ec.europa.eu/newsroom/just/document.cfm?doc_id=44100>) · WP248 rev.01
(<https://ec.europa.eu/newsroom/article29/items/611236>) · EDPB 07/2020 (page and final PDF) · EDPB 05/2020
(page) · EDPB 03/2022 v2.0 (page and PDF) · EBA Q&A 2020_5354 · Commission adequacy page · Commission VAT
place-of-taxation page.

**Portugal:** Lei 58/2019 (DR PDF) · Lei 12/2005 (DR PDF) · DL 24/2014, DL 156/2005, Lei 24/96
(consolidated texts at pgdlisboa.pt) · CNPD Regulamento 1/2018 (Reg. 798/2018) · CNPD DPIA page · CNPD
breach page · CNPD cookie note (2021) · CNPD DIRETRIZ/2022/1 · ERS registration FAQ · ERS electronic
complaints book FAQ · ERS teleconsultation guide (2024).
