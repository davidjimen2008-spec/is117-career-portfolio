# Review 4 — Improve — Portfolio

**IS117-005 · December 5, 2026 · Due December 6, 2026 at 11:59 p.m. Eastern**

This page documents the improvement to the same portfolio project used for [Review 3 — Build A/B](./build).

## Final layout choice and target reader

**Chosen layout: [A — Projects first](./layout-a).** The intended reader is a recruiter considering an NJIT student for a **Frontend Engineering Intern** role. Projects appear before résumé details so the reader can inspect concrete work and links early. [Layout B — Résumé first](./layout-b) remains live for comparison.

## Peer review finding

The student reports that classmate **Shakti Anandkumar** tried both layouts. She preferred **Layout A** and liked the overall format, but found that text appeared to float on the page with too little visual separation. She suggested **horizontal dividing lines between sections** to distinguish project details and background information.

This feedback is documented as a student report in [GitHub issue #28](https://github.com/davidjimen2008-spec/is117-career-portfolio/issues/28). Her exact click counts, timings and results for each required findability task were not provided, so none are claimed.

## Decision, change and implementation evidence

**Decision: fix now.** The lack of clear section boundaries affected scanning across the portfolio. Keep the projects-first order and existing visual identity, but introduce visible separators rather than a major redesign.

**Change:** Added theme-aware horizontal dividers above documentation headings and between major content areas. The improvement applies to both A and B, keeping the comparison fair and maintaining light/dark color compatibility. Both layouts also display the target role prominently, so a reviewer can identify the intended role without guessing.

- [Implementation commit — section dividers (#28)](https://github.com/davidjimen2008-spec/is117-career-portfolio/commit/9b009a612de10421ec67a1700bd7d1060c00d8f3)
- [Review 4 record and target-role clarification](https://github.com/davidjimen2008-spec/is117-career-portfolio/commit/25857f9baac9c45b77a6214cbb4a912daee81dc4)
- [Peer issue and retry request #28](https://github.com/davidjimen2008-spec/is117-career-portfolio/issues/28)

**Use of AI:** The student reported the peer's comments, selected the projects-first layout and approved a divider-based improvement. AI assisted with CSS, documentation and GitHub implementation. A published change is evidence of code changes, not of a classmate's completed retest.

## Findability checklist and retry

Ask the reviewer to open [Layout A](./layout-a) **without coaching** and repeat the following tasks **after the improvement**. Record each actual outcome, including any hesitation; check mobile and keyboard navigation as well.

| Reviewer task | Where to look | After-fix peer result |
|---|---|---|
| Name the target role | Intro: Frontend Engineering Intern | **Awaiting confirmation** |
| Find ABOVE THE MEAN case study and my contribution | [Layout A — ABOVE THE MEAN](./layout-a#above-the-mean) | **Awaiting confirmation** |
| Find Campus Tutor Connect case study and my contribution | [Layout A — Campus Tutor Connect](./layout-a#campus-tutor-connect) | **Awaiting confirmation** |
| Open the public résumé | [Résumé](./resume) | **Awaiting confirmation** |
| Open both professional profiles | [LinkedIn](https://www.linkedin.com/in/david-jimenez-1674173b7) and [GitHub](https://github.com/davidjimen2008-spec) | **Awaiting confirmation** |
| Open all three repositories | [Brand Studio](https://github.com/davidjimen2008-spec/is117-brand-studio), [TutorConnect](https://github.com/davidjimen2008-spec/is117-group-business), [Portfolio](https://github.com/davidjimen2008-spec/is117-career-portfolio) | **Awaiting confirmation** |
| Confirm section boundaries are easier to follow | [Layout A](./layout-a) and [Layout B](./layout-b) | **Awaiting confirmation** |

**Existing student self-test:** On December 5, the student reported that both layouts passed nine checks recorded in [Build A/B](./build#same-checks-for-both-layouts): project discovery, contributions, repositories, résumé, profiles, mobile, keyboard and page loading. Those checks were student-reported **before the new peer-requested dividers**, not a substitute for the reviewer's after-fix retry.

**Reviewer retry status:** Shakti has been requested in [issue #28](https://github.com/davidjimen2008-spec/is117-career-portfolio/issues/28) to repeat the tasks and verify the improved section clarity. Her confirmation has **not yet been received**. Keep the issue open until the retry and findings are documented. If she cannot retry, contact Professor Williams and explain the status.

## Accuracy, links and status

- All three repositories were confirmed accessible through GitHub on December 5. The latest VitePress deployment completed successfully ([workflow evidence](https://github.com/davidjimen2008-spec/is117-career-portfolio/actions/runs/47495654477)). Source inspection confirms both layouts contain the target role, both case studies, contributions, résumé, both profile links and all three repository links. Post-change browser click-through and visual/keyboard checks remain pending. Résumé dates in Layout B match the public résumé draft; personal claims still require student confirmation.
- **ABOVE THE MEAN:** classroom storefront with a simulated checkout, not a real commercial purchase system.
- **Campus Tutor Connect:** group project **in progress**; no completed live tutoring-booking service is claimed. Partner Shakti's work is credited on both layouts.
- **Résumé:** student-supplied public draft with contact information intentionally omitted. Experience dates and achievement claims are student-supplied, not independently verified employment records.
- **Private reflection:** complete the full career reflection in Canvas, not on the public portfolio.

When the group project finishes, update this same case-study link with verified work and current status.
