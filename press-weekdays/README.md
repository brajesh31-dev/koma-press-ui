# Press Weekdays

Choose a bounded date window and a weekly recurrence. The preview shows actual calendar dates matching the weekdays, from the first through last date inclusive. Nothing is sent to a calendar, account, or booking service.

- The native date inputs accept January–March 2027 in this demo, with a maximum inclusive span of 31 days. ISO day boundaries are calculated in UTC so the timeline does not shift with local time zones.
- Native named checkboxes submit each selected weekday value in Monday-to-Sunday order. Values match JavaScript weekday indexes: Sunday is `0`, Monday is `1`, and so on.
- **Set local rule** stores the current draft in memory and emits `koma-press-rule` with `{start, end, weekdays, dates}`. It does not write to browser storage. **Cancel changes** restores the last set rule (or initial defaults). **Reset defaults** restores all authored values and clears the local rule.
- `element.rule` returns the current valid window and matching dates or `null` for an invalid window. `recurringDates(startMs, endMs, weekdays)` returns ISO dates from UTC midnight millisecond boundaries.

The original `weekday-collage.webp` illustration is included (1536 × 1024). Run `node verify.cjs --pack` for layout, artwork, interactive recurrence and offline local install; `--source-only` is a behavior diagnostic. No registry release is implied.

## Original artwork brief
A landscape 1536×1024, print-era manga collage: an oblique workbench with seven overlapping blank press slips held by one vermilion paperclip, an inking roller and drying proofs catching side light, tactile cream paper and forceful black hatchwork. No lettering, logos, dates, or recognizable characters. Keep the roller and overlapping slips near the center for the responsive crop.
