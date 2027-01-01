import { createFileRoute, Outlet } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { LoadingScreen, Shell } from "@/components/shell";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  const { user, isPending } = useCurrentUserState();
  const [mounted, setMounted] = useState(false);
  const { m } = useI18n();
  useEffect(() => setMounted(true), []);

  if (!mounted || isPending) return <LoadingScreen label={m.common.checkingSession} />;
  if (!user) return <RedirectToSignIn />;
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}
