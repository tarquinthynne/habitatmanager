import { createFileRoute, Link } from "@tanstack/react-router";
import { DataGate } from "@/components/data-gate";
import { PageHeader } from "@/components/shell";
import { Sprite } from "@/components/sprite";
import { EmptyState } from "@/components/ui";
import { useCopy } from "@/lib/i18n";
import { emptyPokemonSearch, type WorldData } from "@/lib/pokopia/types";

export const Route = createFileRoute("/_app/locations/$locationId")({
  component: LocationDetailPage,
});

function LocationDetailPage() {
  const { locationId } = Route.useParams();
  return (
    <DataGate>
      {(world) => <LocationDetail world={world} locationId={locationId} />}
    </DataGate>
  );
}

function LocationDetail({ world, locationId }: { world: WorldData; locationId: string }) {
  const copy = useCopy();
  const { m } = copy;
  const location = world.locations.find((item) => item.id === locationId);
  if (!location) {
    return <EmptyState title={m.locations.notFoundTitle} body={m.locations.notFoundBody} />;
  }
  const pokemon = world.pokemon.filter((item) => item.locationId === location.id);
  const habitats = world.habitats.filter((item) => item.locationId === location.id);

  return (
    <div>
      <PageHeader
        title={copy.place(location.id, location.name)}
        description={m.locations.detailDescription}
        actions={
          <Link to="/locations" className="inline-flex h-11 items-center text-sm font-semibold text-moss">
            {m.common.allLocations}
          </Link>
        }
      />
      <div className="mb-5 flex flex-wrap gap-3">
        <Link
          to="/"
          search={{
            ...emptyPokemonSearch,
            location: location.id,
          }}
          className="inline-flex h-11 items-center rounded-md bg-moss px-4 text-sm font-semibold text-card"
        >
          {m.locations.filterList}
        </Link>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl bg-card p-5 shadow-card">
          <h2 className="text-xl">{m.locations.pokemonHeading(pokemon.length)}</h2>
          {pokemon.length === 0 ? (
            <p className="mt-2 text-sm text-muted">{m.locations.nonePokemon}</p>
          ) : (
            <ul className="mt-3 max-h-[32rem] divide-y divide-line overflow-y-auto">
              {pokemon.map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-2">
                  <Sprite src={item.imageUrl} name={item.name} className="h-10 w-10" />
                  <div>
                    <Link to="/pokemon/$pokemonId" params={{ pokemonId: item.id }} className="font-semibold">
                      {item.name}
                    </Link>
                    <p className="text-xs text-muted">{copy.dex(item.pokedexNumber)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="rounded-xl bg-card p-5 shadow-card">
          <h2 className="text-xl">{m.locations.habitatsHeading(habitats.length)}</h2>
          {habitats.length === 0 ? (
            <p className="mt-2 text-sm text-muted">{m.locations.noneHabitats}</p>
          ) : (
            <ul className="mt-3 divide-y divide-line">
              {habitats.map((habitat) => (
                <li key={habitat.id} className="py-3">
                  <Link to="/habitats/$habitatId" params={{ habitatId: habitat.id }} className="font-semibold">
                    {habitat.name}
                  </Link>
                  <p className="text-sm text-muted">{habitat.description || m.common.noDescription}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
