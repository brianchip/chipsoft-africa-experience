<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Dark sections are a wrapper class, not a site theme: `.dark` (corporate night) or `.dark navy` (AI deep navy) flips the semantic tokens; `.light-surface` returns a subtree to light. Why: one brand with two intensities, no hard-coded colours in components.
- All copy and data for services, projects and AI examples live in `src/lib/*.ts`; components only render them. Why: the six service pages share one template (`src/routes/services.$slug.tsx`).
- Every enquiry button goes through `useBrief().openBrief()` (`src/components/brief-dialog.tsx`), which hands off to the visitor's email or WhatsApp. Nothing is stored and there is no backend. Why: the design specification requires a review-and-send handoff.
- Calculation and message rules live in `src/lib/calc.ts` and `src/lib/brief.ts` with tests in `src/test/`. Why: they are the rules the owner specified.
- Web fonts load from a `<link>` in `src/routes/__root.tsx`, not a CSS `@import` of a font package. Why: the package's font URLs 404 in the dev server.
