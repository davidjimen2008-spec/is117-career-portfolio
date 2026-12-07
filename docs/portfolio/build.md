# Review 3 — Build A/B — Portfolio

**Next checkpoint:** [Review 4 — Improve — Portfolio](./improve) · [Peer issue #28](https://github.com/davidjimen2008-spec/is117-career-portfolio/issues/28). The dedicated Improve record documents the actual change and pending reviewer retry.

December 5, 2026 · IS117-005

## Live versions
- [Layout A — Projects first](./layout-a)
- [Layout B — Résumé first](./layout-b)
- [Public résumé draft](./layout-b)
- [Repository and setup](https://github.com/davidjimen2008-spec/is117-career-portfolio) · [Original plan](./plan)

## Build and design decisions
Both versions contain the same two featured project stories, contribution evidence, professional profiles and résumé link. A prioritizes project evidence; B prioritizes education, experience and skills. A presents project case studies immediately after the introduction; B presents a résumé summary and a project jump link first. Both use the existing VitePress stack and responsive CSS. Local setup: npm install, npm run docs:dev, npm run docs:build.

## Contributions and AI
Student reported design and implementation verification for earlier projects; linked commits document concrete work, not proof of successful runtime tests. The student supplied the résumé, LinkedIn and approved privacy-safe publication. AI drafted and implemented these A/B pages, styles and comparison record. Student self-review of the new implementation is complete for the nine reported checks. Private career reflection belongs in Canvas.

## Same checks for both layouts
Ask a classmate to start each layout without coaching. Record elapsed time, clicks, whether each item was found, and any confusion. Repeat on desktop and mobile; check keyboard navigation.

| Student self-test — December 5, 2026 | A | B |
|---|---|---|
| Page loads correctly | Pass | Pass |
| ABOVE THE MEAN easy to find | Pass | Pass |
| Campus Tutor Connect easy to find | Pass after fix | Pass after fix |
| Personal contributions clearly explained | Pass | Pass |
| All three repository links work | Pass | Pass |
| Résumé opens | Pass | Pass |
| LinkedIn and GitHub profiles open | Pass | Pass |
| Mobile layout works | Pass | Pass |
| Keyboard navigation works | Pass | Pass |
| **Total** | **9/9** | **9/9** |

Results reported by the student after testing both published layouts. No elapsed times, click counts, or individual peer task results were supplied. Student-reported peer preference and design feedback are recorded below. Target-role identification was not separately confirmed.

## Choice
Final student preference: Layout A (projects first). Both layouts passed all nine reported self-checks. A prioritizes project evidence for a recruiter, consistent with the original plan; this is the documented design rationale, not a measured speed advantage.

## Feedback and retry
Prior Plan feedback: [issue #27](https://github.com/davidjimen2008-spec/is117-career-portfolio/issues/27). Decision: implement real profile and résumé links now that supplied, retain contribution evidence boundaries, and build both planned approaches. Build A/B peer feedback has been reported by the student; reviewer retry is pending. Record reviewer findings, decisions, linked fixes, actual checks and retry before closing. If waiting on reviewer, contact Professor Williams.

Student-reported live browser checks passed; the peer feedback below is separately attributed to Shakti as reported by the student.

## Self-test finding — December 5, 2026

Student reported that Campus Tutor Connect was difficult to find in both layouts. Decision: implement prominent quick links to both featured projects near the top of each page, with explicit section anchors. AI implemented the change. Retest: open each layout, click Campus Tutor Connect in quick navigation, and confirm the case study and contribution are visible. Result: student confirmed Campus Tutor Connect is now easy to find in both layouts on December 5, 2026. [Fix commit](https://github.com/davidjimen2008-spec/is117-career-portfolio/commit/50ad91cadfccb27426ff17ae9dd74b73b00ca21d). This is student self-testing, not independent peer feedback.

## Expanded contribution evidence

Both layouts now distinguish student-reported layout direction and usability testing from AI-assisted implementation. Brand Studio issues [#1](https://github.com/davidjimen2008-spec/is117-brand-studio/issues/1) and [#3](https://github.com/davidjimen2008-spec/is117-brand-studio/issues/3) document design decisions and requested improvements. TutorConnect issues [#1](https://github.com/davidjimen2008-spec/is117-group-business/issues/1) and [#2](https://github.com/davidjimen2008-spec/is117-group-business/issues/2) distinguish the student's research review request from Shakti's integration proposal. No unverified coding or peer-test claims added.

## Build A/B peer feedback — December 5, 2026

The student reports that Shakti tested both layouts and preferred A (projects first). She liked the format but felt the text appeared to float without clear section boundaries. She requested dividing lines to separate information on each page.

**Decision and change:** Accept the feedback. AI implemented theme-aware horizontal dividers above documentation section and subsection headings and at the home section boundary. Both layouts retain their original content and ordering. The goal is clearer scanning without changing the comparison.

[Peer feedback and retry request (#28)](https://github.com/davidjimen2008-spec/is117-career-portfolio/issues/28).

**Verification:** Reviewer retry and individual peer findability results remain pending. Check both layouts in light and dark modes, confirm sections are visually distinct, and repeat the original findability checks. No peer timing or click counts have been supplied. Keep the issue open until reviewer confirmation.
