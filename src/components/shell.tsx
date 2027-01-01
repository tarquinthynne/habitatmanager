import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { Leaf, ListChecks, Map, Menu, Settings, Trees, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { UserButton } from "@/lib/auth/gates";
import { LanguageSwitch, useI18n } from "@/lib/i18n";
import { emptyPokemonSearch } from "@/lib/pokopia/types";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "pokemon", icon: Leaf, match: (path: string) => path === "/" || path.startsWith("/pokemon") },
  { to: "/assignments", label: "assignments", icon: ListChecks, match: (path: string) => path.startsWith("/assignments") },
  { to: "/habitats", label: "habitats", icon: Trees, match: (path: string) => path.startsWith("/habitats") },
  { to: "/locations", label: "locations", icon: Map, match: (path: string) => path.startsWith("/locations") },
  { to: "/settings", label: "settings", icon: Settings, match: (path: string) => path.startsWith("/settings") },
] as const;

function NavLinks({ path, onNavigate }: { path: string; onNavigate?: () => void }) {
  const { m } = useI18n();
  return (
    <nav className="flex flex-col gap-1" aria-label={m.nav.main}>
      {NAV.map((item) => {
        const active = item.match(path);
        const Icon = item.icon;
        return (
          <Link
            key={item.to}
            to={item.to}
            search={item.to === "/" ? emptyPokemonSearch : undefined}
            onClick={onNavigate}
            className={cn(
              "flex h-11 items-center gap-3 rounded-md px-3 text-sm font-semibold",
              active ? "bg-moss text-card" : "text-ink hover:bg-paper-deep",
            )}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {m.nav[item.label]}
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  const { m } = useI18n();
  return (
    <div className="px-2">
      <p className="text-xs font-semibold tracking-wide text-moss uppercase">{m.brand.kicker}</p>
      <p className="font-display text-2xl leading-none text-ink">{m.brand.title}</p>
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const { m } = useI18n();

  return (
    <div className="min-h-screen bg-paper text-ink lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col gap-6 border-r border-line bg-card px-4 py-5 lg:flex">
        <Brand />
        <NavLinks path={path} />
        <div className="mt-auto space-y-4 border-t border-line pt-4">
          <LanguageSwitch />
          <UserButton />
        </div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-card/95 px-4 backdrop-blur lg:hidden">
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button type="button" className="inline-flex h-11 items-center gap-2 rounded-md px-2 text-sm font-semibold" aria-label={m.nav.openMenu}>
                <Menu className="h-5 w-5" aria-hidden />
                {m.nav.menu}
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-40 bg-ink/40" />
              <Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-[min(18rem,88vw)] flex-col gap-6 bg-card px-4 py-5 shadow-card focus:outline-none">
                <div className="flex items-start justify-between gap-3">
                  <Brand />
                  <Dialog.Close className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-paper-deep" aria-label={m.nav.closeMenu}>
                    <X className="h-5 w-5" />
                  </Dialog.Close>
                </div>
                <NavLinks path={path} onNavigate={() => setOpen(false)} />
                <div className="mt-auto space-y-4 border-t border-line pt-4">
                  <LanguageSwitch />
                  <UserButton />
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          <p className="min-w-0 truncate font-display text-lg">{m.brand.title}</p>
          <div className="ml-auto">
            <LanguageSwitch />
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 sm:py-7">{children}</main>
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div className="max-w-2xl">
        <h1 className="text-3xl text-ink sm:text-4xl">{title}</h1>
        {description ? <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}

export function LoadingScreen({ label }: { label: string }) {
  const { m } = useI18n();
  return (
    <div className="grid min-h-screen place-items-center bg-paper px-6 text-ink">
      <div className="w-full max-w-sm">
        <p className="text-xs font-semibold tracking-wide text-moss uppercase">{m.brand.kicker}</p>
        <h1 className="mt-1 text-4xl">{m.brand.title}</h1>
        <p className="mt-3 text-sm text-muted">{label}</p>
        <div className="mt-6 space-y-3" aria-hidden>
          <div className="h-11 rounded-md bg-paper-deep" />
          <div className="h-28 rounded-lg bg-card shadow-card" />
          <div className="h-28 rounded-lg bg-card shadow-card" />
        </div>
      </div>
    </div>
  );
}