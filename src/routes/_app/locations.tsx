import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { DataGate } from "@/components/data-gate";
import { PageHeader } from "@/components/shell";
import { useCopy } from "@/lib/i18n";
import type { WorldData } from "@/lib/pokopia/types";

export const Route = createFileRoute("/_app/locations")({
  component: LocationsPage,
});

function LocationsPage() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  if (path.startsWith("/locations/") && path.length > "/locations/".length) return <Outlet />;
  return (
    <DataGate>
      {(world) => <LocationsBody world={world} />}
    </DataGate>
  );
}

function LocationsBody({ world }: { world: WorldData }) {
  const { m, place } = useCopy();
  return (
    <div>
      <PageHeader title={m.locations.title} description={m.locations.description} />
      <div className="grid gap-3 sm:grid-cols-2">
        {world.locations.map((location) => {
          const pokemonCount = world.pokemon.filter((pokemon) => pokemon.locationId === location.id).length;
          const habitatCount = world.habitats.filter((habitat) => habitat.locationId === location.id).length;
          return (
            <article key={location.id} className="rounded-xl bg-card p-5 shadow-card">
              <h2 className="text-2xl">{place(location.id, location.name)}</h2>
              <p className="mt-1 text-xs font-semibold text-moss">{m.locations.predefined}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-muted">{m.common.pokemon}</dt>
                  <dd className="font-display text-3xl tabular-nums">{pokemonCount}</dd>
                </div>
                <div>
                  <dt className="text-muted">{m.nav.habitats}</dt>
                  <dd className="font-display text-3xl tabular-nums">{habitatCount}</dd>
                </div>
              </dl>
              <Link
                to="/locations/$locationId"
                params={{ locationId: location.id }}
                className="mt-4 inline-flex h-11 items-center text-sm font-semibold text-moss"
              >
                {m.locations.view}
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
