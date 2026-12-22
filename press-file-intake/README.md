# Press File Intake

Choose multiple local files via the native picker, or drop them into the proof tray. The demo accepts PDF, PNG and JPEG, up to 2 MiB each and three files total. It validates the extension, declared MIME when present, leading file signature and exact duplicate bytes; it does not parse these documents or claim they are safe to open.

- Each rejection leaves its own filename and reason. Accepted files keep their input order. Remove an item to free a slot, or reset to clear accepted files and rejection history.
- Read the accepted `File` objects through `element.files` or `new FormData(form).getAll('proof')`; rejected files are never included. The source picker is intentionally unnamed.
- The demo prevents submission. It reads bytes only for local validation and duplicate comparison. It does not upload files, call a service, or write to browser storage.

The original `incoming-proofs.webp` is included. Run `node verify.cjs --pack` to verify browser behavior, original artwork and offline package installation. No registry release is implied.

## Original artwork brief
Portrait 1024×1536 original warm cream/black/one vermilion indie manga panel: three differently sized blank proof folders gathered in a bent-wire incoming tray at the entrance of a dark print shop, with an apron sleeve and bare hand lowering a fourth sheet, calibrated corner crop marks, chipped table and textured engraved ink. Entire tray centered for a narrow crop; no readable text, identifiable existing panels, brands, or characters.
