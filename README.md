# Project SparkL — Student Directory & Multi-Year Profile

## Task 4, Subtask 2 — Educator Profile View

Open **Educator Monitoring** to see the simulated educator list. Select **View Profile** to see attendance, language proficiency, teaching creativity, documentation quality, and achievement of learning targets. **Back to Educator List** returns to the list. Values are labelled as simulated placeholders or shown as `Not recorded`. The view uses no rankings or scores.

## Task 4, Subtask 1 — Educator Fields and Simulated Records

Select **Educator Monitoring** to view three fictional records from `educators.js`. Each card shows educator attendance, language proficiency, teaching creativity, quality of documentation, and achievement of learning targets. Values are explicitly marked as placeholders or shown as `Not recorded`. The examples contain no real educator details or SparkL results. Select **Student Records** to return to the existing student directory.

> **Notice:** All student records in `students.json` and `data.js` are **simulated sample data** created for Task 2 prototype testing. No real children's data is included.

## Features Implemented
- **Subtask 2 — Student Directory & Search:** Displays simulated student cards and filters in real time by **Name** or **UID**, with a clear empty state.
- **Subtask 3 — Centre Filtering:**
  - Dynamic **Filter by Centre** dropdown populated from the centres in `students.json` (`Centre 1 - Koramangala`, `Centre 2 - Hebbal`, `Centre 3 - Indiranagar`).
  - **All Centres** / **Clear Filters** restores all simulated records.
  - **Combined Filter + Search:** `getFilteredStudents()` evaluates `matchesCentre && matchesQuery` together so centre selection and Name/UID search never override each other.
- **Subtask 4 — Multi-Year Student Profile:** Opens personal fields and separate academic-year cards (`2024-25`, `2025-26`, `2026-27`) with `Not recorded` for missing fields.
- **Task 3, Subtask 2 — Attendance Views:** Student profiles include yearly and monthly attendance views using simulated attendance entries. Academic years display July through June, month names are human-readable, and changing the period updates the entries, present/absent totals, and attendance rate. Periods without entries show an empty state.
- **Task 3, Subtask 3 — Learning Levels and Assessments:** Each academic-year record shows starting and ending levels for Kannada, English, and Mathematics in separate columns. Periodic assessment results appear in a separate table with their period labels and each subject's recorded level. Missing assessment data is shown as `Not recorded`; level labels remain marked as placeholders from the sample data and are not inferred.
- **Structured Educator Observations:** Student profiles include a dated form for general development, behaviour, memory, language proficiency, comprehension, and conceptual understanding. Saved observations appear with their selected category and date and are stored in browser local storage under the simulated student UID. The form limits text to 500 characters and reminds educators not to enter sensitive or identifying details.

## Task 3, Subtask 4 — Record Journey Verification

### Implementation included
- Student directory cards open a single student profile containing attendance, learning levels, periodic assessments, and educator observations.
- Attendance supports monthly and academic-year views, displays the selected period and present/absent/session totals, and shows an empty state when a period has no attendance entries.
- Learning records show starting and ending levels separately for Kannada, English, and Mathematics. Periodic assessment levels are displayed separately with their sample period labels.
- Educator observations can be entered under the six requested categories with a date, then reviewed in the same student profile. In this prototype, saved observations are browser-local and are not synced to a server.

### Verification evidence
- **Manual browser journey: PASS (user-reported).** The user opened `index.html`, reviewed a profile with multiple academic records and one with fewer records, checked attendance, learning and assessment sections, saved an observation, and confirmed it appeared with its category and date.
- No automated test suite was run for this prototype. The manual pass is not an automated or independent verification.

### Assumptions to confirm with SparkL staff
- Level descriptions in the sample are explicitly marked `[Placeholder]`; SparkL's official Kannada, English, and Mathematics level names and definitions are not supplied.
- The sample academic-year calendar is treated as July through June for attendance month selection; confirm this matches SparkL's calendar.
- The sample periodic-assessment labels and dates (for example, Baseline, Mid-Year, and End-Year) are illustrative; confirm the official assessment schedule.
- Attendance totals are calculated from the individual sample session entries. Confirm whether these entries are complete and whether SparkL's official attendance rate uses the same denominator.
- Educator observations are saved only in the current browser's local storage in this prototype; a production workflow would need an approved persistence and access-control design.
