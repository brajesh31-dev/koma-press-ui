# Collection roadmap

Target: 180 genuinely distinct interactive controls. This is a planning document, not a publication claim. The root manifest and live gallery are the authoritative implemented counts. Every release still requires original dedicated artwork, standalone HTML/JS/CSS, package metadata, accessible real state, and local/CI verification.

## Planned component jobs beyond the initial 80-design pass

The following concepts are a backlog, not released components. Names may evolve, and a concept is dropped or redesigned if it duplicates a previously validated job.

| Band | Proposed distinct interface job |
|---|---|
| 73–80 | Subtitle cue editor and WebVTT export; local clock dial; duration field; time-zone conversion panel; weekday recurrence picker; month-only selector; ISO week selector; truthful press-session availability grid |
| 81–88 | Native multi-file attachments with type filters; drag-reorder attachment thumbnails; image dimensions inspector; real local image crop frame; image rotate/flip; aspect-ratio crop presets; local image compression comparison; local export filename editor |
| 89–96 | Editable definition list; bounded numbered list editor; draggable kanban lane; multi-row table selection; inline editable table cell; column width handle; table row expansion; table density/striping preference |
| 97–104 | Keyboard-accessible tree view; expandable file explorer; hierarchical checklist; nested navigation mega-menu; next/previous article links; real scroller snap chapters; anchor link copy; selectable contents mini-map |
| 105–112 | Real audio pause/play scrubber using generated oscillator buffer; stereo pan preview; replay speed control on local authored animation; video-like frame scrub over original art; sprite frame preview; stop-motion frame-rate selector; reduced-motion preference preview; animation pause/resume timeline |
| 113–120 | Actual elapsed stopwatch; countdown timer with pause/reset; interval cue timer; event recurrence preview; local timeline zoom; sortable date schedule; date comparison calculator; reading session duration log |
| 121–128 | Real units conversion input; percentage calculator; aspect-ratio calculator; currency amount field without conversion; integer allocation across items; proportional budget meter; percentage-based discount calculation; shipping weight estimator with explicit sample formula |
| 129–136 | Native number range validation; editable multiline code/token preview; password confirmation field; reversible local checkbox safety agreement; segmented choice group with actual form name; required consent summary; exact FormData review; form dirty-state guard |
| 137–144 | Data comparison table with two row sets; sparkline with actual arrays and text fallback; bar chart with numeric scale; stacked bar with totals; donut allocation chart; heatmap with data values; sortable ranked list; empty/missing-data indicator |
| 145–152 | Filterable tag cloud; real alphabetical avatar/initial generator; star/favorite collection manager; filtered saved list; recent items with real local history and clear; item undo toast; local undo/redo stack; duplicate item validation |
| 153–160 | Accessible navigation disclosure in sticky header; floating local help panel; native popover with action controls; dismissible site banner; dialog side sheet; tabular quick compare; actual focus-mode reading panel; collapsible page aside |
| 161–168 | Text/font preview with native family choice; letter spacing proof; line height proof; indentation proof; hyphenation toggle for sample language; writing direction and vertical-writing preview; editable reading annotation; selectable emphasis marks |
| 169–176 | Local note list with controlled tags; publication checklist threshold indicator; upload queue local simulated processing only with explicit test file; local file metadata inspector; MIME/extension filter selector; download format selection with true outputs; data import from file with validation preview; CSV table export with escaping |
| 177–180 | Real responsive gallery breakpoint preview; accessibility focus-order inspector; original image lightbox with zoom-independent aspect fit; final component index download built from manifest |

Numbers 62–65, 68–69, and 71–72 are now implemented alongside the prior 64 controls. Numbers 73–79 are now implemented; number 80 remains reserved for a future artwork-complete control. The gallery manifest includes 79 artwork-complete component folders; registry publication is not implied.

Each proposal must undergo a distinctness review before implementation. For example, the local upload queue must do genuine in-browser work or be rejected; a decorative loading animation alone is insufficient. Do not add generic theme reskins merely to achieve the number.
