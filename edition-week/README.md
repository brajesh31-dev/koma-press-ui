# Edition Week

Select an ISO week-year and week number to inspect all seven actual civil dates. Week 1 is the week containing January 4; the first day is Monday. Some years have 53 weeks. Dates are computed in UTC to avoid daylight-saving changes and day shifts across time zones.

## Integration

Import `edition-week.js`, load `edition-week.css`, and place `<koma-edition-week name="editionWeek" value="2020-W53"></koma-edition-week>` in a form. The supported ISO week-years are 1900–2199. FormData contains one canonical `YYYY-Www` string under the given name. Invalid or incomplete drafts maintain the prior valid value, show an explanation, and block regular submission. Reset restores the starting selection.

Programmatically read or set `.value` and read the Monday-to-Sunday `.dates` list of ISO dates. Setting an invalid week throws without changing state. The exported pure helpers `isoWeeksInYear(year)` and `isoWeekRange(year, number)` support independent calendar use. User changes emit `koma-edition-week-change` with `value`, `dates` and `source`; form reset and programmatic writes don't emit it.

Native number fields and stepping buttons support keyboard and touch. The period is identified by text, not color. Reduced-motion settings suppress the date-slip impression.

## Original artwork and verification

`weekly-imposition.webp` depicts an original fictional print-shop imposition table with folded slips crossing a vermilion boundary. It is included at 1600 × 640. Normal verification tests the actual ISO week dates and artwork; `SKIP_ART_CHECK=1 npm test` is a source-only diagnostic, not a release gate. Planned npm name `@brajesh31-dev/koma-edition-week` is not staged or published.
