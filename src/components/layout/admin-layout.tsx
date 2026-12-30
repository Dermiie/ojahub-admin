import { Outlet, ScrollRestoration, useNavigation } from "react-router";
import AdminHeader from "./admin-header";

export default function AdminLayout() {
  const navigation = useNavigation();
  return (
    <div className="min-h-dvh bg-background-main">
      <AdminHeader />
      {navigation.state === "loading" && (
        <div
          role="status"
          aria-label="Loading"
          className="h-1 animate-pulse bg-primary-base"
        />
      )}
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-8 lg:py-12 xl:px-0">
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
