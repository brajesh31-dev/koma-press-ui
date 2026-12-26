# Choreography

## Interaction-first design

The visual object is the control: it must express actual state, not hide missing functionality behind decorative animation. The following detailed notes preserve prior component-specific source behavior. They are design descriptions, not a fresh browser measurement or newly generated sound.

- Commit logical state from the user action independently of transition completion. Reversal should interrupt a transition rather than queue another.
- Preserve visible active, disabled, invalid and empty states and a reliable cancellation/reset path. If a transition moves a focusable object, verify focus does not disappear behind the old layer.
- Review normal and reduced motion. Suppressing decorative movement must leave the actual value, status and interaction useful.
- Test pointer, keyboard and touch; verify both resting and intermediate state, not only screenshots.
- Existing local audio-related source remains unchanged in this maintenance. Do not add, reconstruct, render or play music/audio, or include media in any original-code-only distribution.

## Existing component choreography

Panel Cut: selecting changes the actual tab and associated panel synchronously. The printed gutters move as flex proportions interpolate over 555 ms; the newly selected frame settles from a tighter crop and a 520 ms diagonal slash follows the direction of navigation. A reverse change interrupts in-flight CSS transitions from current interpolated values rather than queueing motion. Optional synthesized paper audio lasts 115 ms. Reduced-motion preference disables transitions and slash without changing functionality.

Speech Note: focus subtly stretches the actual text-input balloon, text changes its height and fill bar; a valid proof swaps the input for the identical literal text and stamps the page in 550 ms. Edit reverses the swap immediately; clear and undo restore exact draft state. Reduced motion shows the stamp without animated impact.

Station Nav: printed ink underlines identify actual location hashes; at narrow widths the menu unfolds through a 320 ms grid expansion and three strokes fold into a cross. Closing interrupts from the current interpolated state; links become inert immediately. Escape restores toggle focus and selecting a section moves focus to its content.

Ink Search: catalogue slips open in a native modal; query filtering updates real results and keyboard active-option state. Escape closes without selection, and reopening returns to the actual launcher. Reduced motion removes decorative slide.

Paper Bookmark: a physical marker slips onto the original book cover when the real saved state is set. A second press reverses the same animation from its current state, with optional truthful browser persistence.

Gutter Fold: matching paper creases and actual disclosure geometry expand in either direction. Closed content becomes inert immediately; no queued animation or hidden focus.

Print Count: the paper stack responds to the actual native integer value; adding or subtracting updates the exact subtotal immediately, and the geometry reverses continuously. Invalid input yields no price rather than a fictitious value.

Ink Compare: aligned before and screentone plates are revealed by the real native range value, following pointer and keyboard in either direction without an animation queue.

Ink Toast: real notices arrive as stamped slips; timers pause on focus and hover, and dismissal removes the actual notice. Motion is not the only indication of status.

Chapter Pagination: each page navigates to a real addressable slice; the number registration shift follows the new index, including reverse and browser history changes.

Sealed Password: the wax seal indicates whether the native password input is masked. Re-sealing reverses the effect without altering text or caret.

Drop Proof: the slot responds to local drop state; verified decoded files appear in the proof rack, and removal revokes their temporary object URLs.

Edition Select: selecting activates the real named native radio and updates the printed proof ticket. Unavailable editions cannot be selected; reset restores the initial choice.

Reading Progress: vermilion ink tracks the measured scroll position. First/end controls move the actual reading region, scroll and jump in both directions, and reduced motion removes smooth scrolling.

Trail Breadcrumb: The middle of the trail folds into a compact index on narrow screens; real navigation updates the active location.

Ledger Sort: The ink sweep marks the actual sorted column and reverses on changing direction.

Print Filter: Stamped filters show actual selections and clear restores the full set; results reflect OR within and AND across groups.

Cut Confirm: The cut removes a real local draft and Undo restores its identical position; dismissing the dialog makes no change.

Calendar Ticket: The printed ticket reflects the actual validated dates and stamps a local draft only; reset reverses the commitment.

Panel Order: Original individual frames move in actual DOM order via FLIP; pointer drop commits, Escape cancels and Undo reverses.

Print Rating: Selected ink marks reflect the genuine rating and clear through reset.

Proof Wizard: The current proof stage changes only after actual validation; Back reverses without losing values.

Ink Tag Input: Ink labels appear only for genuinely added tags; removal and clear update the real field.

Ink Address: Visual ink slots follow actual native text; invalid input gets no proof stamp.

Receipt Reveal: Perforated paper unfolds and folds the actual itemized receipt; print reproduces truthful data.

Manga Timeline: Ink track follows the selected anchor and can reverse; filters update actual visible events.

Contrast Proof: The proof responds to actual selected colors and computed contrast; swap reverses the scheme.

Paper Layout: The same sheet resizes from real width and height; reset restores default geometry.

Frame Carousel: The selected frame moves along real media positions; reverse direction, swipe and pagination all follow true current state.

Margin Tooltip: The ink imprint appears only after focus/hover delay or deliberate activation and dismisses without queued state.

Reference Copy: The reference ticket confirms only actual clipboard success; denied copy keeps exact text available for selection.

Night Mode Switch: The reading palette reverses with the real theme; manual override or follow device changes the actual scoped content.

Ink Text Limit: The byte meter reflects actual UTF-8 length; invalid label cannot be marked as accepted.

Type Scale: Actual text size changes with the range value, not merely a decorative gauge.

Panel Zoom: Original manga illustration magnifies and pans within its viewport; limits and reset apply to true geometry.

Press Split: The real content pane width follows pointer or key input; reverse and reset retain defined bounds.

Speech Bubble Alignment: The text aligns with actual native choice; reset returns the default without losing text.

Margin Meter: Writing margins expand and contract on the actual preview with exact pixel values.

Sound Level: The actual sound gain and mute follow the chosen level; no autoplay.

Ink Swatches: The preview ink changes only with the actual selected swatch.

Ledger Columns: Headers and cells change together; required Title column remains visible.

Inline Edit: The actual editable field opens and closes without changing accepted text until Save.

Issue Actions: Print-ticket menu opens for the selected issue and distinct actions update the real list.

Draft History: The paper history view follows actual saved snapshots, with reversal restoring prior text.

Pick List Transfer: Chosen slips physically move between trays when their actual list changes.

Manga Back-to-Top: The return control appears at the true scroll threshold and moves the reading region back to the start.

Section Index: Navigation follows actual on-page section position and reverses with scrolling.

Manga Character Counter: Counts respond to actual textarea content; clearing resets all counts.

Print Time Estimate: The print estimate reflects actual inputs; invalid values show no false time.

Inline Validation Summary: The proof summary reflects actual validity and clears on reset, never submitting.

Display Empty State: Clearing search restores actual entries; local draft creation produces a real new record.

Receipt Currency: The printed receipt changes only formatted representation of a fixed amount.

Local File Digest: The proof changes as the actual local digest completes; replacement/reset removes stale result.

Channel Preferences: The selected count follows real choices; reset restores original channels.

Reference URL: The reference card updates only for accepted input without automatically opening or fetching.

Export Split Button: The primary action exports text; the alternative menu genuinely downloads JSON.

Manga Glossary: The index filters actual definitions; linked headings scroll to their true positions.

Ink Progress Steps: The storyboard advances or reverses without marking skipped steps complete.

Proof Checklist: Ticks and count track actual selected enabled checks; reset restores defaults.

Offset Grid: The same manga thumbnails reflow to actual grid columns; preferred layout restores when space returns.

Ink Calendar Grid: The selected day and month respond to true calendar boundaries; reset returns initial date.

Form Draft Save: The saved proof indicator changes only when actual local storage succeeds; denied storage is explained.

Input Mask: The visible registration slots follow real input and paste; invalid reference does not become valid automatically.

Ink Color Input: The exact accepted RGB drives the ink proof. Invalid draft preserves last committed color and reset restores original.

Viewport Proof: The same page reflows across a measured proof width; reset restores 390 px.

Language Selector: The dispatch language and actual reading direction change together.

Jump to Page: The selected folio switches while invalid values leave it intact.

Horizontal Tab Overflow: Separate tab selection and reversible horizontal scroll.

Text Direction: Logical start edges and actual dir follow the native choice.

Gallery Density: Spacing and thumbnails reflow without changing type size or order.

Cascading Select: Parent change replaces child options and clears stale selection.

Editable Chip List: Committed labels keep stable order and exact undo.

Subtitle Cue Sheet: The time preview selects the actual timed cue or gap.

Press Clock: Hour and minute hands follow exact native time entry and pointer angles.

Press Duration: Hours and minutes combine into one canonical total.

Dispatch Time Zone: Correct calendar rollover and DST ambiguity or gap status.

Press Weekdays: Date chips reflect the selected days and interval.

Imprint Month: Month matrix browse and reversible year changes preserve selection.

Edition Week: Week navigation crosses calendar years without invalid week 53.

Press Slot Grid: Only open slots select; unknown/full/closed stay distinct.

Image Inspector: A selected local file updates verified metadata.

Crop Window: Crop rectangle moves and resizes within source bounds; undo reverses.

Turn Negative: The same image transforms by quarter-turns and displayed-axis flips.

Press Compression: Quality changes encode the latest local result and show real bytes.

Export Filename: The filename preview changes with basename and fixed extension.

Attachment Sequence: Move up/down and undo change exact file order, not merely labels.

Notation Pairs: Each row keeps its stable identity during add/remove/undo.

Proof Lanes: Cards transfer across real statuses, with capacity blocking and reversible order.

Proof Row Select: Master selection changes only visible eligible rows; totals follow all selected IDs.

Proof Cell Edit: Committed edits update the real line and grand totals; per-row undo restores.

Ledger Widths: Pointer and numeric changes affect measured widths; cancel and undo restore.

Proof Row Details: Details open below the correct row; updated job data keeps still-valid IDs.

Proof Tree: Disclosure reveals child branches and collapses safely.

Binding Checklist: Branch checks roll up partial state and support undo.

Press File Intake: Files enter accepted or rejected lists; local removal clears selection.

Chapter Snap: Real touch/wheel scroll settles to chapter; navigation reverses and resize aligns.

Animation Timeline: Pause freezes exact frame; scrub, restart, resume and end.

Margin Annotation: A saved annotation marks its passage; remove and Undo restore specific note.

Press Stopwatch: Clock hand follows genuine monotonic elapsed time; laps preserve measured split values.

Signature Allocation: Stack bars update to actual integer quantities; undo restores the previous allocation.

Press Audio Transport: Tape reels rotate with actual media playback and stop when paused.

Paper Measure: Ruler strip follows actual converted millimetres; reverse preserves physical length.

Press Countdown: Hourglass and native progress follow actual remaining time through pause and terminal zero.

Interval Cues: Phase stations, round and progress follow actual remaining time and phase changes.

Ink Stereo Balance: Twin gain bars reflect actual configured left/right gains; explicit stop and center.

Tape Loop Region: Tape band follows applied sample bounds; moving stripe runs only while actual loop plays.

Press Playback Rate: Mechanical gear movement follows actual playback and selected drive ratio.

Waveform Cut: Waveform drawn from actual sample extrema; strip follows selected indices.

Fade Envelope: Computed RMS bars reflect actual calculated sample gain.

Press Metronome: Beat lights and pendulum track actual audio-clock due times, stop cancels clicks.

Contact Sheet Builder: Light table preview recomposes actual cells and measured geometry.

Metadata-Clean Copy: Proof and byte counts update only after actual successful encoding.

Batch Digest Queue: Completed-file progress and queue results update on each actual native digest.

Image Matte: Paper-stock color changes redraw the actual alpha-composited canvas.

Pixel Sampler: Loupe crosshair tracks selected real coordinate without changing image data.

Palette Extractor: Palette swatches are calculated from actual sampled pixel bins and update when maximum group count changes.

Image Resize: Proof preview redrawn to exact selected output geometry only after apply.

Channel Inspector: Four physical channel choices redraw actual measured pixel plane and min/max/mean.

Image Overlay: Registered overlay preview reflects real source-over canvas opacity and centered fit.

Image Histogram: Histogram bars change with actual pixel distributions and selected bin count.

Recurrence Preview: Stamped date tiles follow the calculated occurrence sequence, never fictitious timestamps.

Business Day Counter: Distribution bar reflects actual business and weekend counts.

Date Range Picker: Ribbon joins actual selected dates; validity and night count follow calendar math.

Schedule Overlap: Full-day timeline highlights only the genuine shared interval.

Reading Session Log: Active elapsed clock runs from monotonic time and saved history displays real durations.

Percentage Calculator: Proportion strip follows actual bounded percentage magnitude and signed state.

Aspect Ratio Calculator: Preview frame represents the actual resulting ratio and shows reduced target/actual values.

Print Shipping Weight: Scale readout responds to real area and mass calculations, not a simulated weighing claim.

Discount and Tax: Receipt line items update from real integer arithmetic.

Budget Breakdown: Spent strip and remaining amount update on real changes and over-budget state.

Dual Numeric Range: Twin stops clamp and synchronize to valid native slider and numeric values, invalid draft leaves prior band.

Password Confirmation: Two seals reflect the actual boolean validation state.

Consent Summary: Reviewed choice sheet reflects the actual checkbox snapshot and invalidates when changed.

FormData Review: Review table renders actual ordered checked fields and invalidates when edited.

Dirty State Guard: Native modal appears only for actual changed draft and returns focus after cancel.

Proof Selection Limit: Three proof slots reflect actual selected count, fourth selection rejected without changing previous choices.

Dependent Numeric Bounds: The gauge moves when the valid quantity changes; reduced motion removes the transition.

Deadline Difference: The signed direction indicator gently moves between early, equal and late; reduced motion removes transition.

Dataset Diff Table: Changing result rows fade briefly; reduced motion removes animation.

Sparkline: Selected sample moves on the actual plot; reduced motion removes the point transition.

Bar Chart: Bars resize with edited data; reduced motion removes width and position transitions.

Stacked Bars: The grouped colored segments resize when values or legend filters change; reduced motion removes transition.

Donut Allocation Chart: Ring sections and selected emphasis transition on change; reduced motion removes transitions.

Heatmap: Cell density changes on editing; reduced motion removes transitions.

Rank with Ties: Rank rows fade after recalculation, disabled under reduced motion.

Missing Data Inspector: Result rows fade on filter or input changes; reduced motion disables animation.

CSV Import Preview: Valid result rows fade in briefly; reduced motion disables animation.

CSV Export: Preview refreshes with edited data; no nonessential motion.

JSON Validator: Valid structure cards reveal briefly on edit; reduced motion disables animation.

Delimiter Sniffer: Candidate rows fade briefly on new evidence; reduced motion disables animation.

Text Find/Replace: Selection highlights actual match; no decorative motion.

Multi-step Undo/Redo: History state indicator updates with every transition; reduced motion disables transitions.

Duplicate List Checker: Matched rows fade briefly after changes; reduced motion removes animation.

Character Category Inspector: Selected cluster proof changes on input; no animation necessary.

Tag Cloud Filter: Tags resize by real counts and selected states; reduced motion removes transitions.

Favorite Collection Manager: Collection items settle when added and removed; reduced motion disables animation.

Recent Item History: Recent items settle into their actual recency order; reduced motion disables animation.

Pinned Quick Actions: Pinned action rows settle after changes, disabled under reduced motion.

List Grouping: Group disclosures use native open state without motion.

Overflow Action Toolbar: Preview style updates from actions; no nonessential movement.

Side Sheet: The right-side drawer slides in, disabled under reduced motion.

Native Popover Action: Popover tray reveals with a short fade, disabled under reduced motion.

Dismissible Banner: Restored banner unfolds with a brief reveal; reduced motion disables animation.

Keyboard Focus Order Inspector: Recorded focus list updates in place; no nonessential motion.

Sticky Action Header: Station scrolling is smooth only when reduced motion is not requested.

Nested Mega Menu: Disclosure panel reveals briefly; reduced motion removes animation.

Collapsible Aside: Aside content enters briefly when reopened; reduced motion disables animation.

Reading Focus Mode: Layout changes directly without scroll animation.

Letter Spacing Proof: Text spacing changes directly, avoiding nonessential motion.

Line Height Proof: Text line height updates directly without animation.

Indentation Proof: Indentation updates directly without animation.

Hyphenation Proof: Text reflows directly, without animation.

Font Family Proof: Typeface and size update directly without animation.

Text Emphasis Editor: Preview updates immediately; no decorative motion.

Code Wrap Preview: Text reflows directly without nonessential motion.

Manifest Index Export: Search and preview update in place with no decorative motion.

Keyboard Shortcut Finder: Results update in place without nonessential motion.

Shortcut Recorder: Recorder state updates immediately; no decorative motion.

Focusable Reading Order: Actual CSS order and DOM order change directly; no visual-only transition.

Image Lightbox: Lightbox opens with a short opacity reveal, disabled by reduced motion.


## Review evidence

Record the component, exact source commit, input route, active/reverse/reset outcome, viewport and motion preference. A design note is not proof of runtime timing or full visual parity. Consult [accessibility](accessibility.md) and [testing](testing.md).
