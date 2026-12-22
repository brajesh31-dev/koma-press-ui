# Architecture

Koma Press is a source-first, browser-native collection. Each component is a separate folder and an independently packable npm archive. No build-time framework or backend is needed to run a demo. A light gallery embeds those exact standalone entries with lazy-loaded frames, filter/search, source links and full-page links.

```mermaid
flowchart LR
 U[Keyboard pointer or touch] --> C[Native control or custom element]
 C --> S[Real component state]
 S --> A[Accessible DOM and form value]
 S --> M[Reversible visual choreography]
 A --> E[Documented user event]
 M --> W[Original local WebP artwork]
 C --> R[Reduced motion preference]
```

The kit's root manifest defines the shipped component directories. Independent manifests identify the single-component archive, exports and runtime files. The catalog gate verifies membership, local exports, art signatures and package identity before browser tests; standalone browser tests run in four deterministic shards. The gallery deploys from the main branch through Actions only after all tests and offline installs pass.

## Local data

Most components operate entirely in the current page. Components with optional storage or download capability document the exact behavior, rejection fallback, and user control. A local demonstration is not evidence of a network request, actual booking, external notification, payment, or server operation.
