# Architecture

Koma Press is a source-first browser-native collection. There is no framework bundle or backend requirement. At source baseline 6b00951, 180 actual standalone folders and the root umbrella manifest are retained. An owner-maintained public gallery displays exact iframe demo documents, not a static screenshot gallery. The original artwork accompanies local demos, but proposed code-only distribution must separately exclude artwork/media.

| Path | Responsibility |
| --- | --- |
| [index.html](../index.html) | Root static gallery, 180 actual component articles and link/iframe entry points |
| [gallery.js](../gallery.js) | Search normalization, alias matching, group/category filter, count/empty state |
| [package.json](../package.json) | Umbrella source manifest and exact directory membership |
| [Panel Cut](../panel-cut/README.md) | Example actual custom-element component, documented independent contract |
| [Manifest Index Export](../manifest-index-export/README.md) | Generated package index and local search/export |
| [tools/verify-catalog.cjs](../tools/verify-catalog.cjs) | Exact membership, symbols/assets/pack identity checks |
| [tools/verify.cjs](../tools/verify.cjs) | Integrated browser checks |
| [tools/verify-standalone.sh](../tools/verify-standalone.sh) | Deterministic standalone test shards |
| [tools/verify-pack.sh](../tools/verify-pack.sh) | Clean local install of existing source archives |
| [gallery workflow](../.github/workflows/gallery.yml) | Hosted verification and Pages deployment |

```mermaid
flowchart LR
 U[Keyboard pointer touch] --> C[Native control or documented custom element]
 C --> S[Real local state]
 S --> A[Accessible DOM and form values]
 S --> M[Reversible visual choreography]
 A --> E[Documented user event]
 M --> W[Local original illustration]
 C --> R[Reduced motion preference]
```

The gallery's article IDs and root manifest folder list are checked against actual package identity. Search normalizes Unicode combining marks, splits query words and matches all words across title, category, type, ID and optional alias; category is an independent filter. The count and empty state correspond to actual visible cards. Filtering does not change an individual component's state. The root does not synthesize every component as one generic API; each document loads its own CSS and JS, providing isolated markup and runtime registration.

## State, lifecycle and integration

Some source files define custom elements; others attach behavior to native markup or DOM nodes. Integrate using exact component documentation, unique IDs and appropriate scope; duplicate scripts or missing markup may not behave like independent framework instances. Native form values, validation, input/change and documented custom events are the semantic contract. Visual transitions follow actual state. Optional storage/clipboard/download or file operations remain local and must report rejection/failure truthfully. A sample UI label is not authority to make external requests.

```mermaid
flowchart TD
 M[Root manifest + actual folders] --> V[Catalog integrity]
 V --> B[Integrated browser]
 V --> S[Four standalone shards]
 B --> P[Clean local package installs]
 P --> A[Stage Pages artifact]
 S --> G[All required gates]
 A --> G
 G --> D[Deploy from main]
```

The current source archive tests include WebP and the root HTML; they do not establish eligibility of the distinct proposed code-only release. The Pages artifact preserves local visual assets. Keep those two scopes separate. Review [integration](integration.md), [testing](testing.md), [privacy](privacy.md) and [governance](governance.md).
