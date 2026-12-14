import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Check the public route path without mounting the app in jsdom.
describe("App routing", () => {
  it("matches the portfolio route under its GitHub Pages base path", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      basepath: "/elmonayer-portfolio",
    });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.buildLocation({ to: "/" }).href).toBe("/elmonayer-portfolio/");
  });
});
