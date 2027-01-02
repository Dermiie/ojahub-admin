import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router";
import AdminLayout from "@/components/layout/admin-layout";
import ErrorBoundary from "@/components/provider/error-boundary";
import LoadErrorBoundary from "@/components/provider/load-error-boundary";

// Pages load only when opened (lazy), the same way as the trader app.
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({
  Component: (await load()).default,
});

// Guards (guestLoader / adminLoader) are added in task 5.
const router = createBrowserRouter([
  {
    ErrorBoundary,
    HydrateFallback: () => null,
    children: [
      {
        path: "login",
        children: [
          { index: true, lazy: page(() => import("@/features/auth/login")) },
          {
            path: "verify-admin",
            lazy: page(() => import("@/features/auth/login/verify-admin")),
          },
        ],
      },
      {
        Component: AdminLayout,
        children: [
          {
            // Inside the layout, so the header stays when a page fails
            ErrorBoundary: LoadErrorBoundary,
            children: [
              { index: true, lazy: page(() => import("@/features/overview")) },
              {
                path: "traders",
                lazy: page(() => import("@/features/traders")),
              },
              {
                path: "traders/:traderId",
                lazy: page(() => import("@/features/traders/detail/layout")),
                children: [
                  {
                    index: true,
                    lazy: page(
                      () => import("@/features/traders/detail/overview"),
                    ),
                  },
                  {
                    path: "money",
                    lazy: page(() => import("@/features/traders/detail/money")),
                  },
                  {
                    path: "activity",
                    lazy: page(
                      () => import("@/features/traders/detail/activity"),
                    ),
                  },
                  {
                    path: "messages",
                    lazy: page(
                      () => import("@/features/traders/detail/messages"),
                    ),
                  },
                  {
                    path: "notes",
                    lazy: page(() => import("@/features/traders/detail/notes")),
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);

export default router;
