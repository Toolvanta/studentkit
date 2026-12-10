# Student Tools (toolvanta-studentkit.netlify.app)

Student Tools is a set of guided calculators and practice tools for school, college and university students: CGPA and percentage, merit aggregates for MDCAT and ECAT, IELTS and PTE scores, attendance, typing tests and study planners. It is built first for students in Pakistan, who deal with board marks, HEC rules and entry tests, and then for students anywhere who need grades and plans. This README is the build prompt: an AI agent handed only this file must be able to build the whole site to a high standard.

## 1. Project at a glance

| Item | Value |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://toolvanta-studentkit.netlify.app |
| Category | F. Everyday, Student & Urdu |
| Sister projects | Everyday Calculators (toolvanta-dailycalc.netlify.app), Urdu Tools (urdukit.netlify.app), Travel and Umrah (toolvanta-tripkit.netlify.app) |
| Local dev port | 4190 (`npm run dev`, http://localhost:4190) |
| Tools ready | 0 of 15 finished, 15 coming soon (the live site shows a coming-soon page) |
| Audience 1: university students | BS and MS students at Pakistani public and private universities who need their CGPA under their own university's scale, the percentage equivalent for a job form, and how many classes they can still miss before the 75% attendance rule bites. |
| Audience 2: FSc and A level students | Students after intermediate results working out their MDCAT or ECAT aggregate for a target college, counting days to the test, and planning revision subject by subject. |
| Audience 3: test takers abroad-bound | Students and graduates preparing for IELTS or PTE who want to know their overall score from section scores and what they need in the next attempt. |
| Audience 4: job seekers and children | Graduates practising for government typing tests in English and Urdu, and primary school children (with parents or teachers) learning to type with short games. |
| One-line promise | Step by step, from your marks to the number you need, using your own university's or board's rules, with the source shown. |

## 2. Prompt for the AI agent

You are building Student Tools, a static Next.js site at toolvanta-studentkit.netlify.app with 15 tools for students: grade and percentage calculators, admission merit calculators, IELTS and PTE score tools, three typing tools and two study planners. Nothing is built yet beyond placeholder pages. Your job is to build all 15 tools, give the site its own identity, ship it in eleven languages and make every page rank.

Your users are students under pressure. An MBBS hopeful in Faisalabad on results night, entering matric and FSc marks and an expected MDCAT score to see whether a target college is realistic. A BS student in Peshawar who needs a percentage for a job application that demands "at least 60%". A nurse in Lahore with three IELTS attempts. A parent sitting with a seven year old at a laptop. Most are on phones, many on a shared family device, and many search in Urdu or Roman Urdu.

The standard to beat is the forum posts, unofficial "merit calculator" pages and screenshots shared in WhatsApp groups. Those use old formulas without saying which year, mix up university scales, and never explain the working. Beat them by guiding the student one step at a time, naming the rule and its official source for every number, showing the working, and making it easy to change one input and see the effect.

Hard constraints:

- Browser only. No server, no uploads, no database, no paid API. Typing tests and planners run fully on the device.
- Next.js App Router with `output: "export"` on Netlify. Page text renders at build time; tools are client islands.
- English at the root plus 10 locales (es, pt, fr, de, ru, ar, ur, hi, id, zh), with RTL for `ar` and `ur`. The Urdu typing test is Urdu-first in every locale.
- The identity in section 5: Patrick Hand headings, Comfortaa body, sky blue #38BDF8 with chalkboard green, the `wizard` layout.
- SEO from sections 7 and 8, quality from section 9.
- Every exam formula, weightage, grading scale, attendance rule and test date is "to verify before launch" against the official source named in section 3, stored in a dated data file, and shown on the page with a "last checked" date. Never invent a weight or a date.

Order of work:

1. Identity, tokens, fonts, set `site.theme.accent` to `#38BDF8` (it is `#ea7b92` today), the wizard step component and the notebook signature.
2. Shared grade engine in `lib/grades/` (scales, rounding, weighted averages) with tests.
3. Tools in the build order at the end of section 3.
4. Locales in the rollout order of section 6.
5. SEO layer, blog posts, legal pages, Lighthouse and bundle checks.

If an official rule cannot be confirmed, ship the tool with a "custom weights" mode and no preset, rather than a guessed preset.

## 3. Tools and features

| Tool | Route | Status | Priority |
|---|---|---|---|
| CGPA calculator per university | `/` (home) | Coming soon | P1 |
| Marks to percentage calculator | `/marks-to-percentage-calculator/` | Coming soon | P1 |
| IELTS band score calculator | `/ielts-band-score-calculator/` | Coming soon | P1 |
| PTE score calculator | `/pte-score-calculator/` | Coming soon | P3 |
| Urdu typing speed test | `/urdu-typing-speed-test/` | Coming soon | P2 |
| Attendance percentage calculator | `/attendance-percentage-calculator/` | Coming soon | P1 |
| Grade needed calculator | `/grade-needed-calculator/` | Coming soon | P1 |
| Physics unit converter for students | `/physics-unit-converter-for-students/` | Coming soon | P3 |
| Entry test countdown | `/entry-test-countdown/` | Coming soon | P2 |
| Government typing test | `/government-typing-test/` | Coming soon | P2 |
| Kids' typing practice | `/kids-typing-practice/` | Coming soon | P3 |
| MDCAT/ECAT merit calculator | `/mdcat-ecat-merit-calculator/` | Coming soon | P1 |
| GPA to percentage converter (HEC) | `/gpa-to-percentage-converter-hec/` | Coming soon | P1 |
| Exam countdown and revision planner | `/exam-countdown-and-revision-planner/` | Coming soon | P2 |
| Study timetable generator | `/study-timetable-generator/` | Coming soon | P2 |

All tools use the wizard pattern: numbered steps, one decision per screen on mobile, all steps visible as a stacked form on desktop, and a summary screen at the end. Rules data lives in `lib/rules/*.ts`, each file with `source`, `sourceType` and `lastChecked` fields.

### CGPA calculator per university (`/`, coming soon)

**Default flow.** Step 1 shows a university picker with "Generic 4.0 scale" preselected and a sample transcript of 2 semesters (5 courses each, 3 credit hours, mixed grades) already filled, so the summary shows a CGPA immediately.

**Inputs and controls.**
- Step 1, Scale: university preset or "Custom scale". Each preset stores letter grades, grade points and marks ranges.
- Step 2, Courses: per semester, rows of course name (optional, 40 characters), credit hours (0.5 to 6, default 3), and either a letter grade or marks out of 100 (converted through the scale). Add or remove rows and semesters (up to 12 semesters).
- Step 3, Previous CGPA (optional): earned CGPA and total credit hours so far, for students who only want to add this semester.
- Step 4, Repeats: mark a course as repeated and choose the rule (replace old grade, or count both) from the university preset.

**Outputs.**
- Summary: semester GPA per semester, cumulative CGPA to 2 decimals (rounding rule from the preset), total credit hours, quality points.
- A small line chart of GPA by semester (LTR in every locale) with a table fallback.
- "What you need": target CGPA field gives the GPA needed in the remaining credit hours.
- Copy, CSV, print as a transcript-style sheet, share link (grades in the URL, no names).

**Advanced options.** Pass/fail courses excluded from GPA; zero-credit courses; F grade counted or not, per preset rule; custom grade scale editor saved locally.

**Validation and edge cases.** Credit hours 0 or empty excluded with a note; marks above 100 rejected; a scale with gaps or overlapping ranges is flagged in the custom editor; a target CGPA that is mathematically impossible gets a plain message ("Even with 4.0 in the remaining 30 credit hours you would reach 3.21").

**Presets and examples.** University presets are added only when the scale has been read from the university's own published grading policy or prospectus (for example NUST, FAST, COMSATS, Punjab University, UET Lahore, University of Karachi). Each preset carries the document name and "last checked" date. Until verified, a university appears in the list as "scale not yet verified, use custom".

**Formula or method.** GPA = sum(grade points x credit hours) / sum(credit hours) per semester; CGPA over all counted courses. Grade-point tables and rounding as published by each university, to verify before launch.

**Privacy note.** Transcripts stay in the browser. The last transcript is saved under `studentkit:cgpa:transcript` only when "Remember my courses" is on. "Clear saved data" removes it.

### Marks to percentage calculator (`/marks-to-percentage-calculator/`, coming soon)

**Default flow.** Opens with "Obtained 892 out of 1100" and shows 81.09% with the working.

**Inputs and controls.**
- Step 1, Exam type: Matric (SSC), Intermediate (HSSC), O/A level, university semester, custom.
- Step 2, Marks: obtained and total (1 to 10,000), or per-subject rows (subject, obtained, total).
- Step 3, Board (optional): the board's grade bands, for the grade label only.
- Decimal places: 0, 1 or 2 (default 2). Rounding: normal or truncate, shown explicitly.

**Outputs.** Percentage, the board grade band (A+, A, B...) only when the board's bands are verified, per-subject percentages, the weakest subject highlighted with text, and "marks needed for X%". Copy, print, share link.

**Advanced options.** Improvement exam: replace a subject's marks to see the new percentage. Combined SSC plus HSSC percentage for forms that ask for it.

**Validation and edge cases.** Obtained more than total is rejected; total 0 rejected; decimals in marks allowed; grace marks are typed in as obtained marks, not modelled.

**Presets and examples.** Matric 1100 total and Intermediate 1100 total presets only after checking the current scheme of studies published by the relevant BISE or the Inter Board Committee of Chairmen; until then the user types the total.

**Formula or method.** percentage = obtained / total x 100. Board grade bands as published by each BISE, to verify before launch.

**Privacy note.** Nothing leaves the device; last inputs under `studentkit:marks:last`.

### IELTS band score calculator (`/ielts-band-score-calculator/`, coming soon)

**Default flow.** Opens with Listening 7.0, Reading 6.5, Writing 6.0, Speaking 6.5 and shows the overall band with the working.

**Inputs and controls.**
- Step 1, Test: Academic or General Training (affects only the raw-score conversion for Reading).
- Step 2, Section bands: four selects from 0 to 9 in 0.5 steps; or raw scores out of 40 for Listening and Reading.
- Step 3, Target: overall and minimum per section (for example a university's 6.5 with no band below 6.0).

**Outputs.** Overall band, the exact average before rounding, the rounding step explained, pass or fail against the target per section, and "what one more half band in which section would change". Copy, print, share.

**Advanced options.** Track attempts: save up to 10 attempts with dates and see a table of section progress.

**Validation and edge cases.** Missing section disables the overall and says which one is missing; raw scores outside 0 to 40 rejected.

**Presets and examples.** Target presets typed by the user, with examples like "UK student visa course" or "nursing registration", never stating a body's requirement as fact without a source.

**Formula or method.** Overall band = mean of the four section bands rounded to the nearest half band, with the rounding convention as published by the IELTS partners (British Council, IDP, Cambridge University Press & Assessment), to verify before launch. Raw-score to band conversion tables vary by test version; show them only as "indicative" with the source, or leave raw-score input out until a published table is confirmed.

**Privacy note.** Scores stay on the device; attempt history under `studentkit:ielts:attempts`, removable.

### PTE score calculator (`/pte-score-calculator/`, coming soon)

**Default flow.** Opens with communicative skills Listening 65, Reading 62, Speaking 70, Writing 66 and shows the estimate.

**Inputs and controls.** Step 1: four communicative skill scores (10 to 90). Step 2: target overall and per skill. Step 3 (optional): compare with an IELTS target through a concordance table.

**Outputs.** Overall estimate, gap to target per skill, and a clear label "estimate: Pearson calculates the official overall from item-level scores".

**Advanced options.** Attempt history; concordance view.

**Validation and edge cases.** Scores outside 10 to 90 rejected; non-integer input rounded with a note.

**Presets and examples.** User-entered targets only.

**Formula or method.** The official overall is computed by Pearson from item scores and is not a simple average, so the tool shows a clearly labelled estimate and explains why. Any concordance to IELTS must come from a table published by Pearson, to verify before launch; otherwise the concordance step is hidden.

**Privacy note.** On-device only; history under `studentkit:pte:attempts`.

### Urdu typing speed test (`/urdu-typing-speed-test/`, coming soon)

**Default flow.** Step 1 picks the keyboard layout (Phonetic preselected), step 2 shows a 1-minute test with a short Urdu passage in Nastaliq, and the timer starts on the first keystroke.

**Inputs and controls.**
- Layout: Phonetic (CRULP), InPage phonetic, Windows Urdu standard, or "I use my phone or system Urdu keyboard" (no remapping).
- Duration: 1, 2, 5 or 10 minutes.
- Passage set: easy everyday sentences, newspaper style, poetry, numbers and punctuation.
- Font: Nastaliq or Naskh display; size 20 to 40 px.
- On-screen key map toggle showing the active layout.

**Outputs.** Gross and net words per minute, characters per minute, accuracy, errors list with expected and typed letters, a per-second speed sparkline, and the most missed letters (for example ڑ versus ر). Certificate-style result card (PNG) without fake seals.

**Advanced options.** Strict mode (no backspace); custom passage paste; practice mode for a chosen set of letters.

**Validation and edge cases.** Treat Arabic ي and ك as wrong only if strict normalisation is on, otherwise normalise to Urdu ی and ک; ZWNJ counted as a character; IME composition events must not break the counter; RTL caret handling in the comparison view.

**Presets and examples.** 1-minute everyday test; 5-minute government style test with an Urdu passage.

**Formula or method.** A "word" is 5 characters including spaces for WPM, the common typing-test convention; net WPM = gross WPM minus uncorrected errors per minute. Layout maps: reuse the tested maps from urdukit (`apps/urdukit/lib/urdutext/keyboard.ts`) through a shared package request in `docs/shared-requests.md`, not a silent copy.

**Privacy note.** Typed text never leaves the device and is never sent in analytics. Best scores saved under `studentkit:urdu-typing:best`.

### Attendance percentage calculator (`/attendance-percentage-calculator/`, coming soon)

**Default flow.** Opens with 32 classes held, 26 attended, requirement 75%, and shows 81.25% and "you can miss 2 more of the next 8".

**Inputs and controls.** Step 1: classes held and attended (or held and missed). Step 2: required percentage (default 75, editable 1 to 100). Step 3 (optional): classes remaining in the semester. Per-course mode: a table of courses with held, attended and requirement.

**Outputs.** Current percentage, classes you can still miss while staying at or above the requirement, or classes you must attend in a row to recover, and the final percentage if you attend all remaining classes. Per-course table with status text (Safe, Close, Short).

**Advanced options.** Lab counted separately; leave or medical classes counted as present toggle (policy depends on the institution).

**Validation and edge cases.** Attended more than held rejected; zero classes held shows "no classes yet"; requirement unreachable even if all remaining are attended gets a plain message.

**Presets and examples.** 75% requirement is common in Pakistani universities, but the page says to check the student's own university's examination rules; HEC or university policy is not stated as fact.

**Formula or method.** percentage = attended / held x 100; can miss = floor((attended - r x held) / r) where r is the requirement as a fraction, computed with integer-safe maths and tested.

**Privacy note.** On-device; course table under `studentkit:attendance:courses`.

### Grade needed calculator (`/grade-needed-calculator/`, coming soon)

**Default flow.** Opens with current grade 72%, final worth 40%, target 80%, and shows the final exam score needed: 92%.

**Inputs and controls.** Step 1: assessments so far as rows (name, weight %, score %) or a single current grade and its weight. Step 2: final exam weight. Step 3: target overall (percent or letter via a scale).

**Outputs.** Score needed on the final, a table of "if you score X on the final, your overall is Y" for 50 to 100 in steps of 10, and a plain verdict.

**Advanced options.** Several remaining assessments; drop-lowest-quiz rule; letter target through the CGPA scale presets.

**Validation and edge cases.** Weights not adding to 100 shown as a warning with the gap; needed score over 100 explained as "not reachable"; negative needed score explained as "already secured".

**Presets and examples.** Mid 30 / sessional 20 / final 50 as an editable example, labelled as an example and not as any university's rule.

**Formula or method.** needed = (target - sum(weight x score for done)) / final weight. Tested with real worked examples.

**Privacy note.** On-device; last inputs under `studentkit:grade-needed:last`.

### Physics unit converter for students (`/physics-unit-converter-for-students/`, coming soon)

**Default flow.** Opens on "Force" with 10 N converted to dyne, kgf and lbf, and the defining relation N = kg m s^-2 shown.

**Inputs and controls.** Step 1: quantity (length, mass, time, velocity, acceleration, force, work and energy, power, pressure, momentum, charge, current, potential, resistance, frequency, angle). Step 2: value and from unit. Step 3: to unit or "show all".

**Outputs.** Converted value with significant figures matching the input (toggle), the conversion factor, the dimensional formula ([M L T^-2]), the SI base unit expression, and a worked example line in textbook style. Copy, print as a revision sheet.

**Advanced options.** Scientific notation input and output; prefix ladder (pico to tera); dimensional analysis checker that tests whether an equation like v = u + at is dimensionally consistent.

**Validation and edge cases.** Temperature conversions are affine (not a factor) and handled separately; very large and tiny values in scientific notation; locale decimal commas.

**Presets and examples.** Questions from typical FSc physics chapters (for example converting 72 km/h to m/s, 1 eV to joules), with constants taken from CODATA recommended values, to verify the version before launch.

**Formula or method.** SI definitions as published by the BIPM SI Brochure; constants from CODATA. Sources noted in code comments.

**Privacy note.** On-device; favourites under `studentkit:physics:pins`.

### Entry test countdown (`/entry-test-countdown/`, coming soon)

**Default flow.** Shows a list of tests (MDCAT, ECAT, NUST NET, and others) with their date status. Tests without a confirmed date show "date not announced" instead of a guess. The user can add their own test date and see a ticking countdown.

**Inputs and controls.** Step 1: pick a test or "My own test". Step 2: date and time (prefilled only when verified). Step 3: study days per week (1 to 7) to show "study days left".

**Outputs.** Days, hours and study days left; weeks left; a link to the revision planner prefilled with the date; .ics download.

**Advanced options.** Multiple tests at once (for example NET series and MDCAT); count working days only.

**Validation and edge cases.** Past dates switch to "test passed"; a test with several series lists each series; date changes are handled by the dated data file and the page shows when it was last checked.

**Presets and examples.** Test dates come only from the conducting body's official announcement (PMDC for MDCAT, the relevant university or UET for ECAT, NUST for NET) and are to verify before launch and after every announcement.

**Formula or method.** Date difference in the test's time zone (Asia/Karachi), reusing tested date functions.

**Privacy note.** Own test dates saved under `studentkit:countdown:tests`.

### Government typing test (`/government-typing-test/`, coming soon)

**Default flow.** Step 1 picks English (preselected) or Urdu, step 2 a 5-minute passage in an official-letter style, and the test starts on the first key.

**Inputs and controls.** Language; duration 1, 5 or 10 minutes; passage type (official letter, notice, table of figures); strict mode; required speed and accuracy fields for self-checking (typed by the user, for example from a job advert).

**Outputs.** Gross and net WPM, accuracy, error list, pass or not against the user-typed requirement, and a printable result sheet with date and settings.

**Advanced options.** Paste a passage from a past paper (on-device only); practise only numbers and punctuation.

**Validation and edge cases.** Paste into the typing box is blocked during a test and the user is told why; double spaces counted per strict setting; Urdu uses the same engine as the Urdu typing test.

**Presets and examples.** Speed requirements differ by post and commission. Presets citing FPSC, PPSC, SPSC, KPPSC or BPSC requirements are added only from a current advert or rules document, to verify before launch; otherwise the user types the requirement.

**Formula or method.** Same WPM and accuracy definitions as the Urdu test, documented on the page.

**Privacy note.** Typed text stays on the device; results history under `studentkit:gov-typing:history`.

### Kids' typing practice (`/kids-typing-practice/`, coming soon)

**Default flow.** A friendly first lesson on the home row (a s d f j k l ;) with large keys on screen; a star appears for each correct key.

**Inputs and controls.** Lesson picker (home row, top row, bottom row, capitals, short words); game mode (falling letters with gentle speed, word bubbles); sound on or off; finger colour guide on or off; language English or Urdu phonetic.

**Outputs.** Stars, accuracy and a simple progress map of lessons; a printable "lesson done" card with the child's first name if typed.

**Advanced options.** Teacher mode: set a lesson and duration for a class on shared computers, no accounts.

**Validation and edge cases.** No time pressure by default; game speed never increases after errors; works without sound; large tap targets for touch keyboards; no ads or outbound links inside the game area.

**Presets and examples.** Five-minute lessons for ages 6 to 10, words from everyday school vocabulary (book, pencil, kitab in Roman Urdu for the Urdu track).

**Formula or method.** Accuracy = correct keys / total keys; progress stored per lesson.

**Privacy note.** Children's data: no analytics events beyond `tool_start` and `tool_complete` with the tool slug, nothing typed is stored except lesson progress under `studentkit:kids:progress`.

### MDCAT/ECAT merit calculator (`/mdcat-ecat-merit-calculator/`, coming soon)

**Default flow.** Step 1 picks the admission type (MBBS/BDS via MDCAT, or engineering via ECAT), step 2 the policy year and admitting body, step 3 the marks, and the summary shows the aggregate with each weighted part.

**Inputs and controls.**
- Admission type and policy (for example a province's medical admission policy for the current session, or a university's engineering admission rules).
- Matric (SSC) obtained and total; Intermediate (HSSC) obtained and total (or Part 1 only where the policy allows); test score obtained and total; Hafiz-e-Quran or other additional marks only if the policy grants them.
- "Custom weights" for any policy not yet verified.

**Outputs.** Aggregate percentage to the decimals used by the policy, a breakdown table (each component, its weight, its contribution), "test score needed for X aggregate", and a note on how closing merits are published by the body. No predicted admission chances.

**Advanced options.** Compare two policies side by side; what-if slider on the test score.

**Validation and edge cases.** Obtained more than total rejected; missing HSSC handled per policy (Part 1 marks or expected marks), with a clear label; foreign qualifications (O/A level equivalence by IBCC) entered as equivalent percentages, with a link to the IBCC equivalence process.

**Presets and examples.** Weights and rules come only from the current admission policy published by the admitting body (for example UHS or the provincial health department for MBBS, PMDC for MDCAT rules, UET or the relevant university for ECAT). Each is to verify before launch and every session, stored in `lib/rules/merit.ts` with the session year.

**Formula or method.** aggregate = sum(component percentage x component weight). The weights are data, not code.

**Privacy note.** Marks stay on the device; last inputs under `studentkit:merit:last`.

### GPA to percentage converter (HEC) (`/gpa-to-percentage-converter-hec/`, coming soon)

**Default flow.** Opens with CGPA 3.25 on a 4.0 scale and shows the equivalent percentage under the selected method, with the method named.

**Inputs and controls.** CGPA (0 to 4, two decimals); scale (4.0 or 5.0); method: the HEC-published equivalence (once verified), the student's university formula (from the CGPA presets), or a custom linear formula.

**Outputs.** Equivalent percentage, the method and its source, and a table of CGPA 2.0 to 4.0 in 0.1 steps.

**Advanced options.** Reverse: percentage to CGPA under the same method; batch for a whole class list pasted as a column.

**Validation and edge cases.** CGPA above the scale rejected; methods that produce over 100% clamp with a note; universities that print their own equivalence on transcripts take priority, and the page says so.

**Presets and examples.** The HEC method is shown only after reading the current HEC notification or degree attestation guidance, to verify before launch. Job forms that ask for "percentage" are the main use case.

**Formula or method.** As published by the Higher Education Commission or the awarding university. No formula is shipped until verified.

**Privacy note.** On-device; last inputs under `studentkit:hec:last`.

### Exam countdown and revision planner (`/exam-countdown-and-revision-planner/`, coming soon)

**Default flow.** Step 1 enters the exam date (prefilled 30 days ahead), step 2 lists subjects with topic counts, step 3 sets study hours per day, and the summary shows days left and topics per day as a calendar.

**Inputs and controls.** Exam date per subject (papers on different days); subjects with topics (paste a syllabus list, one topic per line); difficulty per subject (1 to 3) to weight time; study hours per day (1 to 14); rest days; revision rounds (1 to 3) with spacing.

**Outputs.** Countdown; a day-by-day plan with topics assigned, revision rounds placed before each paper; a checklist to tick topics done; behind or ahead indicator. Print (A4 week per page), CSV, .ics.

**Advanced options.** Re-plan from today when topics are missed; lock certain days; Ramadan schedule mode with shorter evening sessions.

**Validation and edge cases.** More topics than available slots: warn and suggest extra hours or fewer revision rounds; exam dates in the past; same-day papers.

**Presets and examples.** FSc annual exams with five subjects; university finals week with four papers in six days; MDCAT plan linked from the entry test countdown.

**Formula or method.** Topics allocated in proportion to difficulty-weighted time, with spaced revision placed at increasing gaps before the paper; deterministic so the same inputs always give the same plan, and tested.

**Privacy note.** The plan and checklist are saved under `studentkit:revision:plan` so students can return daily; "Clear plan" removes it.

### Study timetable generator (`/study-timetable-generator/`, coming soon)

**Default flow.** Step 1 picks a weekly template (school day, university, holidays), step 2 adds subjects with hours per week, step 3 marks fixed busy blocks (classes, academy, prayer times typed by the user), and the summary shows a weekly grid.

**Inputs and controls.** Wake and sleep time; busy blocks per day; subjects with target hours per week and preferred time of day; session length (25, 45 or 60 minutes) and break length; max sessions per subject per day.

**Outputs.** Weekly timetable grid (days as columns), colour plus pattern per subject for colour-blind users, totals per subject, print on A4 landscape, PNG for the phone wallpaper, .ics.

**Advanced options.** Drag a session to another slot (keyboard alternative: move with arrow keys); two-week rotation; lock sessions.

**Validation and edge cases.** Target hours larger than free time; overlapping busy blocks merged; 24-hour and 12-hour time formats by locale.

**Presets and examples.** A Lahore FSc student with academy 4 pm to 7 pm; a university student with Friday half day; holidays plan for O levels.

**Formula or method.** Greedy slot filling with constraints, deterministic and unit tested.

**Privacy note.** Saved under `studentkit:timetable:week`; nothing uploaded.

### Build order

1. Attendance percentage calculator: high search demand, simple maths, no external rule beyond the user's input.
2. Grade needed calculator: simple, high demand at exam time.
3. CGPA calculator per university (home): highest demand; ship with generic and custom scales first, add verified university presets one by one.
4. Marks to percentage calculator: simple; board bands added once verified.
5. IELTS band score calculator: steady demand; ship with band inputs first, raw scores later.
6. GPA to percentage converter (HEC): high demand, ship only after the method is verified.
7. MDCAT/ECAT merit calculator: very high seasonal demand but heavy verification each session.
8. Exam countdown and revision planner, then study timetable generator.
9. Entry test countdown (depends on verified dates).
10. Urdu typing speed test and government typing test (shared typing engine).
11. Kids' typing practice, PTE score calculator, physics unit converter.

## 4. UI and UX

**Home page.** The CGPA calculator is the hero (home route), shown as its own wizard. Below it, five named groups of tool cards:

- Grades: CGPA calculator, GPA to percentage (HEC), Marks to percentage, Grade needed, Attendance.
- Admissions and tests: MDCAT/ECAT merit, Entry test countdown, IELTS band score, PTE score.
- Typing: Urdu typing speed test, Government typing test, Kids' typing practice.
- Planning: Exam countdown and revision planner, Study timetable generator.
- Science: Physics unit converter.

Cards are notebook cards with the group name written in Patrick Hand like a tab label. Below the groups: "Rules last checked" panel (list of rule files and their dates), latest posts, FAQ, sponsor list.

**Tool page anatomy (wizard).**
1. Breadcrumb, H1, intro stating the result.
2. Step bar across the top: numbered circles with short labels ("1 Scale, 2 Courses, 3 Previous CGPA, 4 Summary"). Steps are links, not a locked sequence: a student can jump to the summary at any time because defaults exist.
3. One step panel at a time on mobile, with Back and Next buttons at the bottom; on desktop at 1024 px and wider, all input steps stack on the left and the summary stays on the right, updating live.
4. Summary screen: the main number, the working, the source line ("Rule: University of X grading policy, last checked 2027-01-10"), actions (copy, print, share, CSV).
5. Sponsor list: right rail at 1024 px and up; below the summary and above "How to use" on mobile.
6. How to use, "How this is calculated", FAQ, related tools.

**States.**
- Empty state: every wizard opens with a realistic example so the summary is never blank; "Start fresh" clears it and each step then says what to enter.
- Loading: typing tests load passages lazily; the timetable solver and revision planner run in a Web Worker when there are more than 200 sessions, with a progress line.
- Errors: next to the field, in plain words with the fix: "Obtained marks (1,120) are more than total marks (1,100). Check the total."
- Success: the summary offers the next step ("Plan your revision for the 41 days left" from the merit calculator, "Convert this CGPA to percentage" from the CGPA calculator).

**Mobile at 360 px.** Step bar collapses to "Step 2 of 4" with a progress line and a dropdown to jump; course rows become cards; typing tests show the passage above the input with the on-screen keyboard hidden behind a toggle; no sideways scroll.

**Keyboard and screen readers (WCAG 2.2 AA).** Step bar is an ordered list of links with `aria-current="step"`; focus moves to the step heading on Next; results in `aria-live="polite"`; typing tests announce only the final result, never every keystroke; timetable drag has a keyboard move mode; focus ring 3 px in `--tk-accent-2`.

**Autosave and reset.** Wizard inputs autosave per tool (`studentkit:<tool>:*`), with "Clear saved data" on the summary screen. A shared device note: "Using a shared computer? Clear saved data when you are done."

**Undo.** Removing a course row, semester, subject or planned session shows an Undo snackbar for 6 seconds.

**Sharable URLs.** CGPA, percentage, merit, IELTS and grade-needed states can be shared as a link on request; typing text and names are never put in URLs.

**Print.** Transcript sheet for CGPA, merit breakdown, revision calendar, timetable on A4 landscape, typing result sheet. Print hides navigation and sponsors and adds the rule source and date.

**Performance budget.** Under 150 KB gzip JS per tool route, LCP under 2.5 s on 4G, CLS under 0.1, INP under 200 ms. Typing tests must keep keystroke handling under 16 ms; the Urdu font loads only on the Urdu typing pages and the `ur` locale.

## 5. Visual identity

**Theme name: "Notebook and Chalk".** Sky blue #38BDF8 with chalkboard green, like an exercise book open on a classroom desk: hopeful, clear and a little handwritten. The registry tone is "Sky blue with chalkboard green".

**Fonts (exactly 2 families).**
- Patrick Hand: headings, step labels, card titles and the big summary number. Weight 400 only (the only weight it has).
- Comfortaa: body text, labels, tables and inputs. Weights 400 and 700, with `tabular-nums` for marks tables. Comfortaa is rounded, so set body at 16 px with 1.6 line height for readability.

```ts
import { Patrick_Hand, Comfortaa } from "next/font/google";

const heading = Patrick_Hand({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});
const body = Comfortaa({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "700"],
  variable: "--font-body",
  display: "swap",
});
```

Subsets checked in font-data.json: Patrick Hand has latin, latin-ext and vietnamese, no Cyrillic, no Devanagari; Comfortaa has cyrillic, cyrillic-ext, greek, latin, latin-ext and vietnamese. Russian headings fall back to Comfortaa.

**Colour tokens.**

| Token | Light | Dark | Use |
|---|---|---|---|
| `--tk-brand` | #38BDF8 | #38BDF8 | Step circles, primary buttons, progress (fills only) |
| `--tk-brand-ink` | #062233 | #062233 | Text on brand fills |
| `--tk-accent-2` | #2F5D50 | #8FD3B6 | Chalkboard green: links, focus ring, pencil ticks |
| `--tk-bg` | #F5FAFD | #17241F | Page (paper in light, chalkboard in dark) |
| `--tk-surface` | #FFFFFF | #1F302A | Step panels, cards |
| `--tk-ink` | #12263A | #EAF4EF | Body text |
| `--tk-muted` | #4D6274 | #A9BDB4 | Secondary text, ruled lines label |
| `--tk-border` | #D3E4EE | #36493F | Borders, notebook rules |
| `--tk-success` | #1A7F4B | #74D69F | Safe, pass |
| `--tk-warning` | #8A5A00 | #F2C14E | Close to the limit, estimate |
| `--tk-danger` | #B3261E | #FF8B84 | Short, error |

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 14.64:1 | 14.28:1 |
| muted on bg | 6.03:1 | 8.12:1 |
| accent-2 on bg | 7.13:1 | 9.29:1 |
| accent-2 on surface | 7.49:1 | 8.03:1 |
| brand-ink on brand | 7.63:1 | 7.63:1 |
| success on bg | 4.78:1 | 9.06:1 |
| warning on bg | 5.64:1 | 9.56:1 |
| danger on bg | 6.22:1 | 7.09:1 |

Sky blue #38BDF8 on the light background measures 2.04:1, so it is only a fill colour with `--tk-brand-ink` text, never text or a thin line on white. Set `site.theme.accent` to `#38BDF8`.

**Layout: `wizard`.**
- Header: logo mark at the inline start with "Student Tools" in Patrick Hand; a "Tools" button that opens a drawer with the five groups; language switcher as a labelled select at the inline end.
- Home: CGPA wizard hero, then the five groups in a 3-column grid at desktop, 1 column at 360 px.
- Tool page: step bar across the top, step panel(s), summary panel, as described in section 4.
- Panels: 8 px radius, 1 px border, no shadow; step circles 32 px with brand fill; icons are hand-drawn line icons with a 2 px stroke and slightly uneven ends, made in-house.
- Signature detail: the notebook panel. Every step panel has faint horizontal rules every 32 px in `--tk-border` and a single vertical margin line in `--tk-danger` at 10% opacity at the inline start, like an exercise book page. When a step is complete, its circle in the step bar shows a pencil tick drawn as an SVG stroke.
- Motion: the pencil tick draws itself over 240 ms (stroke-dashoffset); step panels slide 16 px and fade over 180 ms; typing test feedback colours change instantly with no animation. Under `prefers-reduced-motion: reduce`, the tick appears without drawing and panels switch without sliding.

**How this differs from its sisters.** Everyday Calculators (dailycalc) is a warm coral one-column `stacked` site with rounded Baloo 2; Urdu Tools (urdukit) is a deep green RTL-first `reference` library with Amiri and Nastaliq; Travel and Umrah (tripkit) is an ocean blue and sand `magazine` with Marcellus. Student Tools is the only handwritten, sky blue and chalkboard site, and the only one that walks the user through numbered steps.

**Logo prompt.**

> A flat vector logo mark of an open notebook seen from above at a slight angle, two pages with three faint ruled lines each, pages in white #FFFFFF with a sky blue #38BDF8 cover edge. A short pencil in chalkboard green #2F5D50 with a sky blue tip lies across the right page, and its stroke has just drawn a bold tick mark in chalkboard green on the page. Simple geometric shapes, 2 px equivalent stroke at 64 px, rounded joins, no gradients, no text, no letters or numbers. Transparent background, readable at 16 px.

Negative prompt: text, letters, numbers, graduation cap, apple, gradients, 3D, photorealistic, shadows, clutter, many pencils, cartoon faces, thin hairlines.

Variants:
- Favicon: the tick inside a sky blue rounded square only, no notebook, at 16 px.
- Horizontal lockup: mark plus "Student Tools" in Patrick Hand, ink #12263A, mark height 48 px, 12 px gap.
- Dark mode: chalkboard #17241F background, pages in #EAF4EF, tick in #8FD3B6, lockup text #EAF4EF.

Deliverables in `public/brand/`: `mark.svg`, `lockup.svg`, `lockup-dark.svg`, `favicon.ico`, `apple-touch-icon.png` (180), `og-default.png` (1200 x 630); `icon.png` (512) and `apple-icon.png` in `app/`.

## 6. Languages

English at the root. Ten locales with prefixes: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Routing.** `app/[locale]/...` with `generateStaticParams`; English slugs everywhere (`/ur/attendance-percentage-calculator/`); no automatic redirects, a dismissible suggestion bar instead, remembered in `studentkit:locale`.

**Messages.** Typed JSON per locale in `messages/<locale>.json`; missing keys fall back to English and fail CI; a locale is published per page only when complete.

**Formatting.** `Intl.NumberFormat` for marks, percentages and CGPA (two decimals fixed), `Intl.DateTimeFormat` for test dates. `ar` offers Arabic-Indic or Latin digits as a setting. `ur` offers Urdu digits as a display option for results but inputs accept both. `hi` uses `en-IN` grouping for large numbers in batch tables.

**RTL for `ar` and `ur`.** `dir="rtl"`, logical properties, the step bar runs from the right, Next and Back arrows mirror, the notebook margin line moves to the right side automatically. Marks tables, number inputs, charts and typing statistics stay LTR inside `<bdi>`.

**Fonts per script.**
- Arabic: Noto Naskh Arabic for headings and body.
- Urdu: Noto Nastaliq Urdu for headings and short labels with line height 2.0 or more; Noto Naskh Arabic for tables, long text and form labels. The Urdu typing test uses Nastaliq for the passage at every locale.
- Hindi: Noto Sans Devanagari for body and headings (Patrick Hand has no Devanagari).
- Chinese: system stack, no web font.
- Russian: headings fall back to Comfortaa.

**Localised content beyond words.**

| Tool | What changes |
|---|---|
| CGPA calculator | University presets are Pakistan-first; other locales see generic 4.0, 5.0 and 10-point scales and custom |
| Marks to percentage | Board presets only in `en` and `ur`; other locales use custom totals |
| MDCAT/ECAT merit | Pakistan only; in other locales the page explains it is for Pakistani admissions and offers the generic weighted aggregate |
| GPA to percentage (HEC) | Pakistan only; `hi` gets a generic CGPA to percentage with a custom formula, no claims about Indian bodies |
| IELTS and PTE | Same rules worldwide; examples localised by destination country |
| Entry test countdown | Pakistani tests in `en` and `ur`; other locales show "my own exam" first |
| Urdu typing test | Urdu passages in every locale; instructions translated |
| Government typing test | English and Urdu passages; requirements typed by user |
| Kids' typing | English track everywhere, Urdu phonetic track in `ur` |
| Planners | Week start day and 12 or 24 hour time by locale |

**Rollout order.**

| Order | Locale | Reason |
|---|---|---|
| 1 | `ur` | Home market; merit, HEC and board tools are Pakistani |
| 2 | `hi` | Similar grade, percentage and CGPA queries |
| 3 | `ar` | Gulf-based Pakistani families and Arab IELTS takers |
| 4 | `id` | Large student audience, IELTS demand |
| 5 | `es` | Large audience for grade and study planners |
| 6 | `pt` | Brazil students, study planners |
| 7 | `fr` | IELTS and planners for Francophone students |
| 8 | `ru` | Planners and physics converter |
| 9 | `de` | Grade needed and planners |
| 10 | `zh` | IELTS demand is large but grade systems differ; last after review |

**SEO per locale.** Native titles, descriptions, H1s, intros and FAQs (Urdu copy uses the words students search, such as "CGPA nikalne ka tarika" phrasing turned into proper Urdu script, plus Roman Urdu keywords in the meta keywords list for research only); hreflang for all 11 plus `x-default`; locale sitemaps.

## 7. Technical SEO

- **Rendering.** Static export. Page text, steps, rules explanation and FAQ render at build time in `page.tsx`; wizards are client islands. With JavaScript off, each page still shows the formula, the rule source and a worked example table.
- **URLs.** `trailingSlash: true`, lowercase, one canonical per page per locale; shared state links canonicalise to the clean URL.
- **Robots and sitemap.** `robots.txt` allows all and points to the sitemap; `sitemap.xml` lists ready tools and site pages with hreflang alternates and real dates. Coming-soon tools stay `noindex` and out of the sitemap; while none is ready, the site serves the coming-soon page only.
- **Metadata.** Open Graph and Twitter large cards; one generated OG image per tool with the tool name in Patrick Hand on a notebook background and a sample result ("CGPA 3.42").
- **JSON-LD.** Home: `WebSite`, `Organization` (founder Person), `ItemList`. Tools: `WebApplication` with `applicationCategory: "EducationalApplication"`, `operatingSystem: "Any"`, `offers` price 0; `BreadcrumbList`; `FAQPage` only when the FAQ is visible; `HowTo` for the wizard steps where shown. Typing tests may add `LearningResource` only if its required fields are filled honestly.
- **Error pages.** Custom 404 with a client-side search over tool names in the active locale and the five groups.
- **Performance.** `display: "swap"`; preload only Patrick Hand; images AVIF or WebP with dimensions; typing passages, the timetable solver worker and chart code load on demand; Nastaliq font loaded only where Urdu is shown.
- **Headers.** `netlify.toml`: immutable cache for hashed assets and fonts, short HTML cache; CSP for a static site with GA4 (`script-src 'self' https://www.googletagmanager.com`, `connect-src` for GA4 endpoints), `frame-ancestors 'none'`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- **Internal links.** Related tools inside each group, grade tools linking to each other, the group hub on home, the blog post per tool, and sister sites through the catalog (dailycalc percentage, urdukit keyboard for Urdu typing, tripkit for students travelling abroad).
- **Monitoring.** Search Console and Bing verification files; Lighthouse CI with 95+ in all categories; link checker in CI; a scheduled reminder in the rules data file to re-verify admission rules each session.

## 8. On-page SEO

Lengths counted in characters, shown in brackets.

### CGPA calculator per university (`/`)
- Intent: calculate CGPA with my university's scale. Keywords: cgpa calculator, gpa calculator university, semester gpa calculator, cgpa calculator pakistan, credit hours gpa calculator.
- Title: "CGPA Calculator with Your University's Scale" (44)
- Description: "Calculate semester GPA and CGPA with credit hours, using your university's grading scale or your own. See the GPA you need next term. Free and private." (151)
- H1: CGPA Calculator. Intro: "Pick your university's scale, add courses and credit hours, and see your semester GPA and CGPA with the working."
- How to use: pick scale; add courses; add previous CGPA if any; read summary.
- FAQ: How is CGPA calculated with credit hours? Does a repeated course replace the old grade? Why does my university round differently? Can I use marks instead of grades?
- Related: GPA to percentage (HEC), grade needed, marks to percentage.

### Marks to percentage calculator (`/marks-to-percentage-calculator/`)
- Intent: percentage from marks. Keywords: marks to percentage, percentage calculator marks, matric percentage calculator, inter percentage calculator, obtained marks percentage.
- Title: "Marks to Percentage Calculator for Board Exams" (46)
- Description: "Turn obtained and total marks into a percentage, per subject or overall, for matric, inter, O/A level or semester results. Working shown. Free, private." (152)
- H1: Marks to Percentage Calculator. Intro: "Enter obtained and total marks to get your percentage, with each subject if you like."
- How to use: choose exam type; enter marks; set decimals; read result.
- FAQ: How do I calculate percentage from marks? Is it rounded or cut? How do I find marks needed for 80%? Can I combine matric and inter?
- Related: CGPA calculator, GPA to percentage, MDCAT/ECAT merit.

### IELTS band score calculator (`/ielts-band-score-calculator/`)
- Intent: overall IELTS band. Keywords: ielts band score calculator, ielts overall band calculator, ielts score calculator, ielts band rounding.
- Title: "IELTS Band Score Calculator: Overall Band" (41)
- Description: "Find your overall IELTS band from Listening, Reading, Writing and Speaking, see how it is rounded and what you need per section for your target. Free." (150)
- H1: IELTS Band Score Calculator. Intro: "Enter your four section bands to see your overall band and how it was rounded."
- How to use: choose Academic or General; enter bands; set target; read gaps.
- FAQ: How is the IELTS overall band rounded? What if one section is below the target? Do Academic and General differ? Can I track attempts?
- Related: PTE score, study timetable.

### PTE score calculator (`/pte-score-calculator/`)
- Intent: estimate PTE overall. Keywords: pte score calculator, pte overall score, pte communicative skills, pte score estimate.
- Title: "PTE Score Calculator and Target Gap Checker" (43)
- Description: "Estimate your PTE overall from the four communicative skills and see the gap to your target in each one. Clearly labelled as an estimate. Free, private." (152)
- H1: PTE Score Calculator. Intro: "Enter your skill scores to estimate your overall and the gap to your target."
- How to use: enter four scores; set target; read gaps; save attempt.
- FAQ: Why is my official overall not the average? What is a good PTE score? Can I compare with IELTS? How many attempts can I track?
- Related: IELTS band score, exam countdown.

### Urdu typing speed test (`/urdu-typing-speed-test/`)
- Intent: test Urdu typing speed. Keywords: urdu typing test, urdu typing speed test, urdu wpm test, phonetic urdu typing test, urdu typing practice.
- Title: "Urdu Typing Speed Test in WPM, Phonetic or InPage" (49)
- Description: "Test your Urdu typing speed in words per minute with phonetic, InPage or Windows layouts and Nastaliq text. See accuracy and missed letters. Free, private." (155)
- H1: Urdu Typing Speed Test. Intro: "Pick your keyboard layout and type the Urdu passage. Your speed and accuracy appear when time is up."
- How to use: pick layout; pick duration; type; read result and missed letters.
- FAQ: Which Urdu keyboard is used in government tests? How is WPM counted in Urdu? Why are ی and ي different? Can I use my phone keyboard?
- Related: government typing test, kids' typing practice.

### Attendance percentage calculator (`/attendance-percentage-calculator/`)
- Intent: how many classes can I miss. Keywords: attendance calculator, attendance percentage calculator, how many classes can i miss, 75 attendance calculator.
- Title: "Attendance Calculator: Classes You Can Miss" (43)
- Description: "Check your attendance percentage and how many classes you can still miss, or must attend in a row, to stay above 75% or any rule. Free and private." (147)
- H1: Attendance Percentage Calculator. Intro: "Enter classes held and attended to see your percentage and how many you can still miss."
- How to use: enter held and attended; set requirement; add remaining classes; read verdict.
- FAQ: How is attendance percentage calculated? How many classes can I miss at 75%? Do labs count separately? Does medical leave count?
- Related: grade needed, CGPA calculator.

### Grade needed calculator (`/grade-needed-calculator/`)
- Intent: score needed on the final. Keywords: final grade calculator, grade needed calculator, what do i need on my final, final exam calculator.
- Title: "Final Grade Calculator: Score You Need" (38)
- Description: "Find the score you need on your final exam to reach a target grade, from your current marks and the final's weight. See a table of outcomes. Free, private." (155)
- H1: Grade Needed Calculator. Intro: "Enter your current grade and the final's weight to see the score you need."
- How to use: add assessments; set final weight; set target; read needed score.
- FAQ: What if the weights do not add to 100? What if I need more than 100%? Can I use letter grades? How do dropped quizzes work?
- Related: attendance, CGPA calculator.

### Physics unit converter for students (`/physics-unit-converter-for-students/`)
- Intent: physics conversions with formulas. Keywords: physics unit converter, si unit conversion, dimensional formula, km/h to m/s, unit conversion physics.
- Title: "Physics Unit Converter with Dimensional Formulas" (48)
- Description: "Convert physics units with the factor, SI base units and dimensional formula shown, plus a checker for dimensionally correct equations. Free and private." (153)
- H1: Physics Unit Converter for Students. Intro: "Pick a quantity, enter a value and see it in other units with the working and dimensions."
- How to use: pick quantity; enter value and unit; read conversion and formula; check an equation.
- FAQ: How do I convert km/h to m/s? What is a dimensional formula? How many joules is an eV? Why is temperature different?
- Related: dailycalc unit converter (sister), grade needed.

### Entry test countdown (`/entry-test-countdown/`)
- Intent: days left to MDCAT, ECAT, NET. Keywords: mdcat countdown, ecat date, nust net date, entry test date, days left to mdcat.
- Title: "Entry Test Countdown: MDCAT, ECAT and NET" (41)
- Description: "Count the days to MDCAT, ECAT, NUST NET or your own entry test, with study days left and a link to a revision plan. Dates shown only when announced. Free." (154)
- H1: Entry Test Countdown. Intro: "See the days left to your entry test. Dates appear only after the official announcement."
- How to use: pick test; check or add date; set study days; plan revision.
- FAQ: When is MDCAT this year? Why is a date not shown? Can I add my own test? Can I add it to my calendar?
- Related: revision planner, MDCAT/ECAT merit.

### Government typing test (`/government-typing-test/`)
- Intent: practise for a job typing test. Keywords: typing test for government jobs, fpsc typing test, ppsc typing test, english typing test 5 minutes, urdu typing test for jobs.
- Title: "Government Typing Test Practice: English and Urdu" (49)
- Description: "Practise a 5 or 10 minute typing test in English or Urdu with official-letter passages, net WPM, accuracy and a printable result sheet. Free and private." (153)
- H1: Government Typing Test. Intro: "Take a timed typing test like the ones in job tests and see net speed and accuracy."
- How to use: pick language and duration; type; read result; print sheet.
- FAQ: What speed do government jobs require? What is net WPM? Is backspace allowed? Can I practise Urdu?
- Related: Urdu typing test, kids' typing.

### Kids' typing practice (`/kids-typing-practice/`)
- Intent: typing lessons for children. Keywords: typing for kids, kids typing games, typing practice for kids, home row typing.
- Title: "Kids' Typing Practice: Short Lessons and Games" (46)
- Description: "Short typing lessons and gentle games for children aged 6 to 10, starting from the home row, with no ads in the game area and nothing to sign up for. Free." (155)
- H1: Kids' Typing Practice. Intro: "Five-minute lessons that teach the home row first, then short words, with stars for each correct key."
- How to use: pick a lesson; place fingers; type; collect stars.
- FAQ: What age is this for? Does it need an account? Can teachers use it in class? Is there an Urdu track?
- Related: Urdu typing test, government typing test.

### MDCAT/ECAT merit calculator (`/mdcat-ecat-merit-calculator/`)
- Intent: aggregate for admission. Keywords: mdcat merit calculator, ecat aggregate calculator, mbbs aggregate calculator, uhs merit calculator, engineering merit calculator.
- Title: "MDCAT and ECAT Merit Calculator by Policy Year" (46)
- Description: "Calculate your MDCAT or ECAT aggregate with the weights from the current admission policy, see each part and the test score you need. Free and private." (151)
- H1: MDCAT and ECAT Merit Calculator. Intro: "Choose the admission policy, enter your marks and see your aggregate with each weighted part."
- How to use: choose policy; enter SSC, HSSC and test marks; read aggregate; try what-if.
- FAQ: What weights are used this year? What if my inter result is not out? How do O/A levels count? Does this predict my admission?
- Related: entry test countdown, marks to percentage, revision planner.

### GPA to percentage converter (HEC) (`/gpa-to-percentage-converter-hec/`)
- Intent: convert CGPA to percentage for forms. Keywords: cgpa to percentage, gpa to percentage hec, convert cgpa to percentage pakistan, cgpa to percentage formula.
- Title: "CGPA to Percentage Converter (HEC Method)" (41)
- Description: "Convert your CGPA to a percentage with the HEC method or your university's own formula, with the source named and a full table. Free, private, no sign-up." (154)
- H1: CGPA to Percentage Converter (HEC). Intro: "Enter your CGPA and choose the method to see the percentage and where the rule comes from."
- How to use: enter CGPA; pick scale; pick method; read percentage and table.
- FAQ: Which formula does HEC use? My transcript shows a different percentage, which one is right? Can I convert percentage back to CGPA? Does it work for a 5.0 scale?
- Related: CGPA calculator, marks to percentage.

### Exam countdown and revision planner (`/exam-countdown-and-revision-planner/`)
- Intent: plan revision before exams. Keywords: revision planner, exam study plan, exam countdown, study plan generator, topics per day.
- Title: "Exam Countdown and Revision Planner" (35)
- Description: "Enter exam dates and topics to get a day-by-day revision plan with spaced review rounds, a countdown and a printable checklist. Free, nothing uploaded." (151)
- H1: Exam Countdown and Revision Planner. Intro: "Add your papers and topics, and get a plan that tells you what to study each day."
- How to use: add exam dates; paste topics; set hours; print the plan.
- FAQ: How many topics a day should I study? What if I miss a day? Can I plan for Ramadan? Can I export to my calendar?
- Related: study timetable, entry test countdown.

### Study timetable generator (`/study-timetable-generator/`)
- Intent: weekly study timetable. Keywords: study timetable generator, study schedule maker, weekly timetable for students, timetable maker.
- Title: "Study Timetable Generator for a Weekly Plan" (43)
- Description: "Build a weekly study timetable around classes and academy hours, with session lengths, breaks and hours per subject. Print it or save as an image. Free." (152)
- H1: Study Timetable Generator. Intro: "Mark your busy hours and subjects, and get a weekly timetable you can print."
- How to use: set wake and sleep; add busy blocks; add subjects; generate and print.
- FAQ: How many hours should I study a day? Can I move sessions? Can I use 45-minute sessions? Can I save it as a phone wallpaper?
- Related: revision planner, attendance.

### Site pages
- Home: "Student Tools: CGPA, Merit, IELTS and Planners" (46); "Free student tools for CGPA, percentage, MDCAT and ECAT merit, IELTS bands, attendance, typing tests and study plans. Rules sourced, nothing uploaded." (150)
- About: "About Student Tools" (19); "Who makes Student Tools, how admission and grading rules are checked against official sources, and why everything runs on your own phone or PC." (143)
- Contact: "Contact Student Tools" (21); "Report a changed merit formula, a wrong university scale or a typo, or ask about a sponsor slot. Email and profile links, no contact form to fill in." (149)
- Privacy: "Privacy Policy - Student Tools" (30); "How Student Tools treats your marks and typed text: they stay in your browser, settings sit in localStorage, and analytics run only after consent." (146)
- Cookies: "Cookie Policy - Student Tools" (29); "The cookies and localStorage keys Student Tools uses for consent, settings and saved plans, how long each lasts and how to clear them yourself." (143)
- Sponsors: "Sponsor Student Tools" (21); "Reach students working out CGPA, merit and IELTS scores. See the five sponsor slots beside every tool and how to ask for one. Education brands welcome." (151)

### Blog outlines

1. Slug `mdcat-aggregate-how-it-is-worked-out`. Angle: a student in Faisalabad on results night working out whether 160 in MDCAT is enough for a target college, and why last year's closing merit is not a promise. Sections: what goes into the aggregate; where the weights come from this session; a numbered walk-through with the merit calculator; what-if on the test score; common mistakes (using an old year's weights, mixing Part 1 marks); FAQ. Links: merit calculator, entry test countdown, revision planner, sister dailycalc percentage. Verify first: the current session's admission policy and weights from the admitting body, and the date of MDCAT.
2. Slug `cgpa-to-percentage-for-job-forms`. Angle: a graduate filling a government job form that asks for percentage while their transcript only shows CGPA. Sections: why forms ask for percentage; the HEC method and university-printed equivalences; a walk-through with the CGPA and converter tools; when to attach the university's letter; common mistakes; FAQ. Links: GPA to percentage, CGPA calculator, marks to percentage, sister urdukit for Urdu forms. Verify first: the current HEC guidance and two universities' published equivalence rules.

## 9. Quality bar: not vibe coded

**Writing.**
- No em or en dashes anywhere, including in rule data and FAQ text.
- None of the banned phrases from `docs/PROJECT_RULES.md` ("unlock your potential", "seamless", "elevate", "delve", "robust" and the rest).
- No fake success stories, admission predictions, pass rates or "students helped" counters.
- Plain student voice with real situations: results night, academy timings in Lahore, a semester at COMSATS, an IELTS retake in Islamabad. Every number in an example is produced by the tool.
- Every rule-based number on a page carries its source line and "last checked" date; anything unverified is labelled "custom" and not presented as official.

**Design.**
- No gradient hero, no emoji, no stock photos of smiling students, no lorem ipsum.
- No default component look: custom step bar, notebook panels and chips from section 5 tokens.
- 8 px spacing scale (8, 16, 24, 32, 48), with the 32 px notebook rule aligned to it.
- Real empty states with a worked example.

**Code.**
- TypeScript strict; rules as typed data (`lib/rules/*.ts`) separate from the calculators (`lib/grades/`, `lib/typing/`, `lib/planner/`).
- Unit tests with worked examples: a transcript with a repeated course, attendance at exactly 75%, an impossible target, IELTS averages on each rounding boundary, Urdu text with ZWNJ and Arabic letter variants, a planner with more topics than slots.
- No dead code; the bundle check passes.

**Accuracy.**
- Each formula has a test and a source comment naming the official document type (university grading policy, HEC notification, admission policy, IELTS partner guidance, BIPM SI Brochure, CODATA).
- Rules that change by session or year live in dated data files, with "last checked" shown on the page and a CI check that fails if any rule file is older than 12 months.

## 10. Definition of done

- [ ] All 15 tools built, tested and set `ready: true` with h1, intro, keywords, related and lastModified.
- [ ] Every rule preset (university scales, board bands, merit weights, HEC method, IELTS rounding, test dates, typing requirements) verified against its official source, dated, and shown on the page; unverified ones shipped as custom only.
- [ ] `site.theme.accent` set to #38BDF8; Patrick Hand and Comfortaa loaded via `next/font`; tokens in `theme.css`; notebook panel and pencil tick in place.
- [ ] Logo files in `public/brand/` and icons in `app/`.
- [ ] English plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh` published with 0 missing keys and native review; RTL checked for `ar` and `ur`.
- [ ] Titles, descriptions, H1s, intros, steps, FAQs and related links for all tools and site pages; JSON-LD validated; hreflang and sitemaps correct; coming-soon pages noindex.
- [ ] Keyboard-only and screen reader pass on every wizard and typing test; contrast as measured in section 5.
- [ ] `npm test`, typecheck, build and the bundle check pass.
- [ ] Lighthouse 95+ in all categories on home and three tool routes.
- [ ] About, contact, privacy, cookie policy, terms, disclaimer and sponsors pages live; sponsor list on every tool page.
- [ ] Two blog posts published with verified facts.
- [ ] Deployed to https://toolvanta-studentkit.netlify.app and checked by hand on a phone.
