# Accessibility

## Acceptance principles

The following component-specific notes document intended behavior in the existing source. They are not a certification or a fresh manual screen-reader or browser test result. Preserve actual native control semantics and every existing accessibility regression; compare the current source and actual browser result rather than inferring coverage from a historical description.

| Review area | Required verification |
| --- | --- |
| Name/role/state | Real interactive target has a useful name and exposes actual state/value, not just art or color. |
| Keyboard | Tab order, Enter/Space, arrow/Home/End where applicable, Escape/cancel and disabled/invalid paths. |
| Focus | Visible outline; focus restoration after dialogs, disclosure, removed items, reset and reordering. |
| Layout | 930/390/320 CSS px, text zoom, responsive reflow and no inaccessible clipped controls. |
| Motion | Normal and reduced motion preferences; no functionality lost when decoration stops. |
| Status | Accurate value/error/selection and live announcements without needless repetition. |
| Touch | Actual pointer/touch interaction and non-drag alternative, where the interface needs one. |

For forms compare actual FormData and validity before and after reset. For charts check data text or equivalent alternative; for editors verify literal user text and error recovery. Keyboard commands should not capture input outside the documented scope. Compare reduced-motion behavior in the source and actual browser. No audio generation or playback is requested in this maintenance; use visual/state assertions and never rely on sound alone. Automated checks do not replace real assistive technology review.

## Existing component-specific notes

Panel Cut: Tablist, tab, tabpanel and aria-controls are bound to the actual state. Only the selected tab is in the tab sequence; arrow keys wrap, Home and End select endpoints. Native previous/next buttons expose disabled state at bounds. Visible focus, responsive layout, high-contrast paper and ink, and reduced motion. Audio is off by default and requires a user gesture. Images are decorative; text and selected state carry all information.

Speech Note: native labeled textarea and form, grapheme-aware count, aria-invalid and visible error, disabled proof action only for invalid drafts, exact undo, edit-button focus on proof and input focus on undo/edit. No external submission.

Station Nav: native anchors and disclosure button; active location is identified with aria-current, closed mobile links are inert, Escape restores menu focus, and a mobile selection focuses its anchor target.

Ink Search: native modal, labeled editable search with accent-insensitive filtering, keyboard active option, live result count, and actual selection events; dismissed dialogs return focus without selecting.

Paper Bookmark: native aria-pressed button, persistent state only when storage is available, stable label and disabled state.

Gutter Fold: headings/buttons, aria-expanded, explicit panel association and inert closed panels; keyboard traversal, reduced motion and focus restoration.

Print Count: native integer input with min/max, exact FormData and validity; price is unavailable for invalid input, buttons have accessible bound status, and reset is native.

Ink Compare: labeled range input with meaningful percentage text, keyboard and pointer support, visible focus and a shared alternative description.

Ink Toast: announcements are available to assistive technology, dismissal controls are keyboard accessible, and pause conditions preserve reading time.

Chapter Pagination: actual addressable links, aria-current, native page-size selector, focus continuity, and bounds. Back/forward updates the actual slice.

Sealed Password: native labeled input preserves value, caret, validity and reset; the toggle exposes its true visibility state. No password is sent.

Drop Proof: accessible native file chooser, local MIME/signature/decode/size/capacity checks, truthful rejection reasons, focus restoration after remove.

Edition Select: native radio group with named form value, disabled option, keyboard navigation and native reset.

Reading Progress: a focusable labeled scroll region, native progress value and clear percentage text, keyboard scrolling, actual first/end jump controls, no false claims of comprehension.

Trail Breadcrumb: Native links, current-location semantics, keyboard disclosure, Escape, outside and resize focus restoration.

Ledger Sort: Native table header buttons, aria-sort, stable ties, live status and keyboard/touch focus.

Print Filter: Pressed states, accessible group names, exact count and empty result, keyboard/touch, clear and focus.

Cut Confirm: Native modal, default Cancel focus, Escape/focus restoration and meaningful focus after removal; no actual network deletion.

Calendar Ticket: Native named date inputs, ordering, min/max, blank validation, inclusive day count, form data and reset.

Panel Order: Native ordered list and grip buttons; arrows or Home/End reorder, touch/pointer drag, status and real named hidden field.

Print Rating: Native radio choices, keyboard/touch, exact named form value, reset and reduced motion.

Proof Wizard: Native labels and validity, focus and keyboard steps, preserved FormData and local review.

Ink Tag Input: Keyboard and touch, validation, duplicates, Backspace, safe literal labels, reset and focus.

Ink Address: Native field and exact FormData, paste and selection, meaningful validation, reset and reduced motion.

Receipt Reveal: Native details/summary, keyboard/touch, accurate totals and reduced motion.

Manga Timeline: Native time elements, chronological ordering, real period controls, keyboard/touch and selected anchor.

Contrast Proof: Native named color inputs, independent ratio math, distinct AA labels for normal and large text, reset.

Paper Layout: Native select and radios, exact millimetres, named form values and reduced motion.

Frame Carousel: Named controls, keyboard and touch navigation, current frame, bounds and reduced motion.

Margin Tooltip: Real description association, role tooltip, keyboard focus, touch, Escape and outside dismissal.

Reference Copy: Native button, exact literal text, honest status and manual selection fallback.

Night Mode Switch: Native switch, visible focus, real color scheme, storage refusal fallback and reduced motion.

Ink Text Limit: Native input, exact byte count, limit validation, clear restores field focus.

Type Scale: Native named slider, precise value, keyboard/touch, reset and reduced motion.

Panel Zoom: Native range, zoom buttons, keyboard/touch pan, bound feedback and reduced motion.

Press Split: Keyboard-accessible separator, native pointer behavior, min/max and specific reset.

Speech Bubble Alignment: Native named choices, exact FormData, keyboard/touch and reduced motion.

Margin Meter: Native range, precise output, keyboard and touch, reset and reduced motion.

Sound Level: Native range, labels, precise value and control states; audio only after user gesture.

Ink Swatches: Native radios, unavailable preset, exact hex FormData, clear/reset and reduced motion.

Ledger Columns: Native named checkboxes, semantic table, exact reset and keyboard/touch.

Inline Edit: Native input, validation, Escape, focus restoration and true reversible state.

Issue Actions: Menu keyboard typeahead, disabled no-op, dismissal, focus restoration and reduced motion.

Draft History: Native editor, labeled timestamps and actions, focus, literal text and reduced motion.

Pick List Transfer: Native grouped checkboxes, disabled actions, order, focus and repeated FormData.

Manga Back-to-Top: Native button, focus management, actual scroll state and reduced motion.

Section Index: Named native anchor links, accurate current location, keyboard and touch.

Manga Character Counter: Native textarea, clear/reset, literal FormData and Unicode fallback.

Print Time Estimate: Native numeric fields, accurate formula, validation, reset and reduced motion.

Inline Validation Summary: Matching inline/summary errors, native validation, focus links and keyboard/touch.

Display Empty State: Accurate status, clear filter, meaningful focus after create, no backend claim.

Receipt Currency: Native locale/currency controls, exact copy, manual fallback, Arabic digits and bidi.

Local File Digest: Native file input, accurate status, replacement/cancel/reset, no upload.

Channel Preferences: Native labeled checkboxes, exact FormData, keyboard/touch and reset.

Reference URL: Native URL field, clear, validation, literal form value and no network.

Export Split Button: Keyboard menu, Escape, focus, downloaded bytes and truthful status.

Manga Glossary: Native dl, accent-insensitive search, heading focus, clear and no-JS dictionary.

Ink Progress Steps: Ordered tracker, aria-current, exact status and count, native actions and reduced motion.

Proof Checklist: Named checkboxes, master indeterminate, disabled respected and exact form order.

Offset Grid: Native choices, disabled options, focus continuity, real effective count and reset.

Ink Calendar Grid: Keyboard grid navigation, native chosen ISO FormData, unavailable/min/max rules and reduced motion.

Form Draft Save: Native fields and consent, exact draft restore, explicit clear and truthful persistence status.

Input Mask: Native field, exact unmasked FormData, selection/paste, validation and reset.

Ink Color Input: Native color and hex inputs, actual validity and exact FormData, keyboard/touch and reduced motion.

Viewport Proof: Native slider and width presets, internal scroll, FormData and reduced motion.

Language Selector: Native selector; explicit lang and dir; named value and reset.

Jump to Page: Native number field, keyboard, announced selection, bounded validity.

Horizontal Tab Overflow: Tab semantics, arrow/Home/End, touch and scroll buttons.

Text Direction: Named native radios, independent auto resolution and reset.

Gallery Density: Native radios, exact layout, no focus or order loss.

Cascading Select: Required labeled selects, disabled/empty distinction and reset.

Editable Chip List: Named fields, validation, keyboard and focus restoration.

Subtitle Cue Sheet: Keyboard edit/cancel, explicit interval validation and real local download.

Press Clock: Named time field, AM/PM, keyboard entry, Escape cancel and reset.

Press Duration: Native fields, exact validation, FormData and reset.

Dispatch Time Zone: Labeled native fields and explicit earlier/later disambiguation.

Press Weekdays: Native keyboard/touch checkboxes, Cancel, reset and exact FormData.

Imprint Month: Native canonical month field, arrows and range validity.

Edition Week: Exact named ISO week value, keyboard, touch and explicit error.

Press Slot Grid: Semantic table, arrow navigation, local FormData and reset.

Image Inspector: Native chooser, clear and error, no upload; object URLs revoked.

Crop Window: Keyboard numeric crop fields, touch drag and real output.

Turn Negative: Native chooser, buttons, Undo/Cancel and real output.

Press Compression: Native input, unsupported encoder warning, stale-result guard and download.

Export Filename: NFC, reserved/path checks, native keyboard, Undo and real Blob download.

Attachment Sequence: Native named buttons, focus restoration, FormData and no upload.

Notation Pairs: Native paired fields, duplicate validation, keyboard/touch and focus.

Proof Lanes: Native destination/position inputs, Escape, cancellation, Undo and ordered output.

Proof Row Select: Semantic table, native checkboxes, indeterminate state and exact FormData.

Proof Cell Edit: Keyboard Enter/Escape/Tab, validity, touch, named ordered data.

Ledger Widths: Keyboard alternatives, touch, internal scrolling and exact width history.

Proof Row Details: Semantic row headings, native buttons, aria-expanded and truthful status.

Proof Tree: Roving focus, keyboard navigation, tree state and exact selection path.

Binding Checklist: Native checkboxes, indeterminate states, locked requirements and FormData.

Press File Intake: Native file picker, drag/drop, focus, keyboard and exact FormData.

Chapter Snap: Keyboard, scroll snap, retained focus, reduced motion.

Animation Timeline: Native slider, announced value, explicit play, reduced-motion default paused.

Margin Annotation: Native radios, textarea, validation, exact FormData and focus restoration.

Press Stopwatch: Native buttons, timer readout, clear status and reduced-motion clock hand.

Signature Allocation: Native select and number controls, explicit integer validation, exact FormData and focus.

Press Audio Transport: Named native seek range, explicit sound activation, controls and reduced motion.

Paper Measure: Native unit selectors and number control, bounds, invalid FormData cleared, reduced motion.

Press Countdown: Native input and buttons, clear duration bounds, terminal status, reduced-motion glass.

Interval Cues: Native validated inputs, clear work/rest status, pause/skip/reset and reduced motion.

Ink Stereo Balance: Native range, named endpoints, readable gain and status, explicit audio activation and reduced motion.

Tape Loop Region: Native numeric inputs, explicit validation, previous valid region retained and keyboard/touch play/stop/reset.

Press Playback Rate: Native speed selector, explicit sound activation and reduced-motion gears.

Waveform Cut: Two named native range controls, numeric sample count/duration, invalid selection disables preview and export.

Fade Envelope: Native named ranges and radio audition, explicit activation and readable durations.

Press Metronome: Native tempo range and meter select, explicit start/stop, reduced-motion pendulum and status.

Contact Sheet Builder: Native file and column controls, exact dimensions, previous valid selection maintained on failure.

Metadata-Clean Copy: Native file input, explicit measured PNG limitations, sample/clear and output download.

Batch Digest Queue: Native file picker and progress, result/status text and cancellation.

Image Matte: Native color/file controls, named presets with aria-pressed, readable selected color and dimensions.

Pixel Sampler: Named X/Y native number fields, keyboard arrow movement, readable color and alpha bytes, pointer/touch alternatives.

Palette Extractor: Native file and maximum-color controls, visible hex/count/percentage text, explicit sampling limitations and download.

Image Resize: Native width/height/mode inputs, clear bounds, exact output dimensions, invalid previous output preservation.

Channel Inspector: Native channel radios, labeled source and output canvases, readable statistics and explicit file bounds.

Image Overlay: Independent labeled native image inputs, opacity range, output dimensions and valid download.

Image Histogram: Named native bins select, accessible bar buttons and exact counts/percentages with internal scroll.

Recurrence Preview: Native date, frequency and interval fields, validation, explicit monthly clamping and CSV.

Business Day Counter: Named native date inputs and checkbox, ordered bounded range validation, exact FormData and reduced motion.

Date Range Picker: Native date fields, bounded presets, clear invalid state and exact named FormData.

Schedule Overlap: Four native time controls, readable overlap boundaries and minutes, invalid FormData cleared, reduced motion.

Reading Session Log: Named title input, start/stop, individually labeled remove controls, storage availability status and total.

Percentage Calculator: Native mode selector and numeric fields, nonzero denominator validation, exact FormData and reduced motion.

Aspect Ratio Calculator: Native ratio and dimension inputs, width/height lock, invalid result removes FormData.

Print Shipping Weight: Native bounded numeric controls, whole sheet quantity, actual estimated grams/kg and valid FormData.

Discount and Tax: Named native amount and rate inputs, bounded whole quantity, invalid FormData removed and explicit rounding.

Budget Breakdown: Native labeled expense fields, independent remove and add, readable over-budget result, valid FormData and reduced motion.

Dual Numeric Range: Native sliders and named number fields, explicit constraints, actual serialized range and reduced motion.

Password Confirmation: Named native password inputs, readable checklist and errors, explicit clear, boolean-only FormData/events and no secret persistence.

Consent Summary: Native checkbox semantics, explicit required condition, local confirm disabled until exact current review.

FormData Review: Native inputs/fieldset controls, validation focus, literal safe text and actual export.

Dirty State Guard: Native labeled fields, dialog focus and Escape, accurate dirty status and conditional browser beforeunload.

Proof Selection Limit: Native checkbox semantics, understandable capacity status, exact native FormData, keyboard/touch and reduced motion.

Dependent Numeric Bounds: Stock and count labels, explicit bounds, aria-invalid and status; invalid count excluded from submission.

Deadline Difference: Native labeled date-time fields, explicit timezone, live text summary and keyboard-accessible swap/reset.

Dataset Diff Table: Labeled inputs, real table with headers and status text; change classes never depend on color alone.

Sparkline: Labeled input and native sample slider, text summary and complete accessible sample list.

Bar Chart: Labeled native number fields, keyboard-activated bar buttons, exact values and live selection summary.

Stacked Bars: Labeled number fields, native checkboxes, numeric totals and direct text segment values; color never conveys category alone.

Donut Allocation Chart: Native labeled number fields and category buttons; exact counts, percentages and zero-total status in text.

Heatmap: Real table, row and column labels, exact numeric values, fixed-scale legend and roving keyboard focus.

Rank with Ties: Labeled score fields and method controls, real table, explicit tied rank and live summary.

Missing Data Inspector: Labeled editor, explicit state labels, header cells and summary counts; invalid data clears stale results.

CSV Import Preview: Labeled paste and file controls, explicit parse errors and accessible preview table.

CSV Export: Native input labels, explicit spreadsheet formula protection, exact textual preview and keyboard-accessible download.

JSON Validator: Labeled multiline input, invalid state and literal parser errors; numeric structure counts available as text.

Delimiter Sniffer: Labeled multiline input; real candidate results, row counts and ambiguity in text; keyboard-accessible inspection.

Text Find/Replace: Native labels and controls, match count, actual text selection, undo and live status.

Multi-step Undo/Redo: Native labeled textarea, undo/redo buttons, local keyboard shortcut handling and exact history counts.

Duplicate List Checker: Labeled textarea, native checkboxes, text counts and table with actual line numbers.

Character Category Inspector: Labeled textarea, category and cluster selects, actual numeric counts and code points in accessible text.

Tag Cloud Filter: Native pressed buttons and labeled matching mode, real result list and live counts.

Favorite Collection Manager: Labeled search, stable favorite toggles, exact saved list, focus recovery on deletion and a live count.

Recent Item History: Native open buttons with selection indication, ordered recent list, timestamps and live status.

Pinned Quick Actions: Native pin toggles, move buttons and actual action buttons, focus recovery and live status.

List Grouping: Native select and details/summary, actual membership counts, expand/collapse group controls.

Overflow Action Toolbar: Real action buttons maintain pressed state, More disclosure, Escape dismissal and focus restoration on resize.

Side Sheet: Native modal dialog, labeled fields, validation, Escape dismissal and invoker focus restoration.

Native Popover Action: Native popover and invoker, keyboard-accessible status choices, Escape/outside dismissal and live mark.

Dismissible Banner: Labeled notice, distinct dismiss/restore controls, focus management and status for storage availability.

Keyboard Focus Order Inspector: Explicit start/end, native controls, no focus trap; reports actual steps and missing controls as text.

Sticky Action Header: Labeled scroll region, native previous/next and review controls, active station/status in text.

Nested Mega Menu: Native disclosure buttons with aria-expanded/controls, nested group focus and destination heading focus.

Collapsible Aside: Native disclosure button with expanded state, aside content hidden from focus, Escape and focus recovery.

Reading Focus Mode: Native pressed mode toggle, original text remains accessible, exact reading position preserved.

Letter Spacing Proof: Labeled editable text and native slider, real pixel measurements in readable text.

Line Height Proof: Native labeled textarea and range slider, actual computed and measured height in text.

Indentation Proof: Labeled text editor and native slider, actual computed and measured offsets.

Hyphenation Proof: Native text input, labeled language/mode and width controls, real CSS support and measured layout feedback.

Font Family Proof: Labeled text, select and range; measured width, height and computed family available in text.

Text Emphasis Editor: Labeled native textarea and named emphasis actions; exact selection range and mark status in text.

Code Wrap Preview: Labeled native text, wrap checkbox and width slider, measured horizontal overflow and preserved literal text.

Manifest Index Export: Labeled search and export scope, explicit counts, exact readable JSON preview and download.

Keyboard Shortcut Finder: Native search, select and result buttons, focus moves to actual shortcut detail heading.

Shortcut Recorder: Native controls, focusable capture and test regions, Escape/Tab cancel without trapping or global binding.

Focusable Reading Order: Named sample controls, actual visual and DOM order readouts, keyboard focus feedback, nontrapping Tab.

Image Lightbox: Named thumbnail buttons, native modal, descriptive image alternatives and caption, Arrow/Escape and focus restoration.


## Recording an accessibility issue

Include exact component slug, commit or Pages run, viewport, zoom, input method, browser/OS and assistive technology if used. State expected and observed focus, name, role or state. Supply only fictional sample data. Report through [support](../SUPPORT.md) or use [security](../SECURITY.md) for sensitive findings. See [test gates](testing.md) and [motion notes](motion.md).
