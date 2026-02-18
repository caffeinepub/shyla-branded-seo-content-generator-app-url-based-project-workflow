# Specification

## Summary
**Goal:** Build a mobile-first, Shyla-branded SEO content generator with a URL-based project workflow, saved per signed-in user.

**Planned changes:**
- Create a responsive project creation flow with URL input and optional notes (product/service name, market/city, primary/secondary keywords).
- Implement URL content ingestion in-browser with status reporting and a manual paste fallback; record ingestion source in the project.
- Add competitor pricing management (multiple entries) with min/avg/max comparison plus a suggested price range and positioning note.
- Generate deterministic, Shyla brand-voice SEO deliverables (no external AI): SEO titles, meta descriptions, H1/H2 outline, description copy, features/benefits, FAQs, and JSON-LD (Product/Service toggle).
- Provide export/copy workflows: per-block copy buttons, HTML/Markdown/plain text tabs, and an “Export Package” view mapping outputs to Digify fields.
- Persist projects and outputs in a single Motoko backend actor, supporting create/list/view/update/delete and reloading stored generated results.
- Add Internet Identity sign-in; allow demo use without saving and gate persistence to authenticated users.
- Apply a consistent warm neutral theme (avoid blue/purple) across all screens using Tailwind and existing UI components.

**User-visible outcome:** Users can create URL-based SEO projects for Shyla, ingest or paste page content, enter competitor prices, generate branded SEO content and schema, export/copy in Digify-friendly formats, and (when signed in) save and revisit projects later.
