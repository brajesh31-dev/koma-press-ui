# Contributing to Koma Press

Koma Press values a real interface job, original editorial visual design and accessible interaction. The collection currently contains 180 implemented controls; the current task is enhancing existing documentation and repository quality, without adding components or changing the gallery design/runtime. Do not create additional repos or decorative variants to inflate counts.

## Before a change

Identify an actual problem and affected component or root path. Read that component's README and exact source, and [architecture](docs/architecture.md), [integration](docs/integration.md), [testing](docs/testing.md). Preserve existing native form semantics, keyboard/pointer behavior, committed state, cancellation and reversal, focus and reduced-motion behavior. Respect existing original art, license/notice and privacy. Do not copy franchises, trademarks, third-party source or artwork; no audio generation or playback is part of this maintenance.

Retain original component HTML/CSS/JS, dedicated artwork, package metadata, README, license/notice and tests. For source documentation, distinguish actual rendered state, attributes/properties/events, boundaries and known limitations. Do not assume every component has the same custom element API. Use exact local installation paths; proposed public code-only releases are separate from artwork-bearing local source archive review, and npm publication is deferred.

## Verify

Run the existing catalog gate, integrated and standalone browser tests and clean archive verification in [testing](docs/testing.md). Use desktop and narrow widths, pointer/keyboard/touch, normal/reduced motion, real state and reset/undo. For docs-only changes check actual paths, links and factual scope. Do not hide failed or unavailable tests behind claims.

## Review and commit

One genuinely changed file per commit on main, subject to repository protections. No artificial issue/PR creation, empty commits, forced refs or unauthorized bypass. Each commit should explain the actual problem and preserve unrelated work. Verify exact remote change and source state. Review proposed changes against accessibility, security, and attribution; close issues only after verified resolution. Never publish a package without verified original-code eligibility and actual authorization.

Use issue and PR templates with non-sensitive evidence, follow [conduct](CODE_OF_CONDUCT.md), [security](SECURITY.md) for vulnerabilities, and [governance](docs/governance.md) for current scope.
