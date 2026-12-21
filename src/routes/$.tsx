import { createFileRoute } from "@tanstack/react-router";
import { NotFoundComponent } from "~/components/shared/not-found";

// Catch-all for unmatched URLs (e.g. direct server hits, which never reach
// the router's notFound handling). Client-side unmatched navigation is
// covered by the root route's notFoundComponent.
export const Route = createFileRoute("/$")({
  component: NotFoundComponent,
});
