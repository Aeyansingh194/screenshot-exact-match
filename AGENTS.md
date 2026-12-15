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
- Routing is TanStack Router file routes in `src/routes` (not React Router DOM): the stack fixes the router.
- Brand text (temporary wordmark, taglines) lives only in `src/lib/brand.ts`: the name is not final and must change in one place.
- Products and collections are local data in `src/data`; cart and wishlist are browser-saved contexts in `src/context`, with pure logic in `src/lib/cart.ts` and `src/lib/catalog.ts` (tested in `src/test`): keeps a later Shopify swap contained.
- Overlays use Radix Dialog plus `useScrollLock`, and scrollable panels carry `data-lenis-prevent`: Lenis otherwise scrolls the page behind them.
- GSAP is imported from `src/lib/gsap.ts` and every animation is created inside `gsap.matchMedia()` and reverted on unmount: respects reduced motion and avoids leaked ScrollTriggers.
