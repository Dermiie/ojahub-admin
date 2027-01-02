import { RouterProvider } from "react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import router from "./routes";
import { setAuthHandlers } from "./api/api";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "./components/ui/sonner";

const LOGIN = "/login";

setAuthHandlers({
  onUnauthorized: () => {
    // Forget every cached admin screen, then go to sign in
    queryClient.clear();

    const { pathname, search } = window.location;
    if (pathname === LOGIN || pathname === "/verify-admin") return; // stops loops

    const here = pathname + search;
    router.navigate(`${LOGIN}?redirectTo=${encodeURIComponent(here)}`, {
      replace: true,
    });
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
}
