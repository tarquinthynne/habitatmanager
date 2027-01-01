import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AssignmentEditor } from "@/components/assignment-editor";
import { DataGate } from "@/components/data-gate";
import { PageHeader } from "@/components/shell";
import { MoveNote } from "@/components/status";
import { EmptyState } from "@/components/ui";
import { useCopy } from "@/lib/i18n";
import { needsMove } from "@/lib/pokopia/format";
import { emptyPokemonSearch, type WorldData } from "@/lib/pokopia/types";

export const Route = createFileRoute("/_app/pokemon/$pokemonId")({
  component: PokemonDetailPage,
});

function PokemonDetailPage() {
  const { pokemonId } = Route.useParams();
  return (
    <DataGate>
      {(world) => <PokemonDetail world={world} pokemonId={pokemonId} />}
    </DataGate>
  );
}

function PokemonDetail({ world, pokemonId }: { world: WorldData; pokemonId: string }) {
  const navigate = useNavigate();
  const copy = useCopy();
  const { m } = copy;
  const pokemon = world.pokemon.find((item) => item.id === pokemonId);
  if (!pokemon) {
    return <EmptyState title={m.pokemon.notFoundTitle} body={m.pokemon.notFoundBody} />;
  }
  const habitat = world.habitats.find((item) => item.id === pokemon.habitatId);

  return (
    <div>
      <PageHeader
        title={pokemon.name}
        description={m.pokemon.description}
        actions={
          <Link to="/" search={emptyPokemonSearch} className="inline-flex h-11 items-center text-sm font-semibold text-moss">
            {m.common.backToPokemon}
          </Link>
        }
      />
      <div className="mb-4 rounded-xl bg-card p-5 text-sm shadow-card">
        <p>{m.pokemon.currentHabitat(copy.habitat(world.habitats, pokemon.habitatId))}</p>
        {habitat?.description ? <p className="mt-1 text-muted">{habitat.description}</p> : null}
        <p className="mt-1">{m.pokemon.currentLocation(copy.location(world.locations, pokemon.locationId))}</p>
        {needsMove(pokemon.habitatId, pokemon.locationId, world.habitats) ? <div className="mt-2"><MoveNote /></div> : null}
      </div>
      <div className="rounded-xl bg-card p-5 shadow-card">
        <AssignmentEditor
          key={`${pokemon.id}-${pokemon.habitatId ?? ""}-${pokemon.locationId ?? ""}`}
          pokemon={pokemon}
          habitats={world.habitats}
          locations={world.locations}
          onCancel={() => navigate({ to: "/", search: emptyPokemonSearch })}
        />
      </div>
    </div>
  );
}
