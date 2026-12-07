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

On December 7, Shakti posted her [after-fix peer review](https://github.com/davidjimen2008-spec/is117-career-portfolio/issues/28#issuecomment-7473018860). She personally reviewed both layouts visually, confirmed the résumé, profiles and all three repository links open, preferred A because projects come first, and requested no further visual changes. Her content inspection was AI-assisted, not an independently observed uncoached findability test.

| Reviewer task | After-fix result |
|---|---|
| Name target role | Frontend Engineering Intern — AI-assisted source confirmation |
| Find ABOVE THE MEAN and contribution | AI-assisted source confirmation |
| Find Campus Tutor Connect and contribution | AI-assisted source confirmation |
| Open résumé | Personally confirmed by Shakti |
| Open LinkedIn and GitHub | Personally confirmed by Shakti |
| Open all three repositories | Personally confirmed by Shakti |
| Review updated appearance | Both layouts approved by Shakti; no further visual changes requested |

**Owner verification:** December 5 student-reported checks for both layouts remain in [Build A/B](./build#same-checks-for-both-layouts). On December 7 David additionally reported that mobile and keyboard navigation passed after the improvements. Exact viewport, timing and separate per-layout results were not supplied for this final check.

**Reviewer retry status:** Visual and link retry received. Independent uncoached discovery of role, projects and contributions remains unconfirmed; exact timings and peer keyboard/mobile checks were not recorded. Keep issue #28 open pending confirmation of independent findability. No further visual redesign is requested.

## Accuracy, links and status

- All three repositories were confirmed accessible through GitHub on December 5. The latest VitePress deployment completed successfully ([workflow evidence](https://github.com/davidjimen2008-spec/is117-career-portfolio/actions/runs/47495654477)). Source inspection confirms both layouts contain the target role, both case studies, contributions, résumé, both profile links and all three repository links. Shakti confirmed post-change résumé, profile and repository links and visual appearance; David reported passing final mobile and keyboard checks on December 7. Résumé dates in Layout B match the public résumé draft; personal claims still require student confirmation.
- **ABOVE THE MEAN:** classroom storefront with a simulated checkout, not a real commercial purchase system.
- **Campus Tutor Connect:** group project **in progress**; no completed live tutoring-booking service is claimed. Partner Shakti's work is credited on both layouts.
- **Résumé:** student-supplied public draft with contact information intentionally omitted. Experience dates and achievement claims are student-supplied, not independently verified employment records.
- **Private reflection:** David confirmed completion in Canvas on December 7; reflection content remains private and was not independently inspected.

When the group project finishes, update this same case-study link with verified work and current status.
