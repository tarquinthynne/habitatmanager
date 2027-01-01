import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { DataGate } from "@/components/data-gate";
import { PageHeader } from "@/components/shell";
import { Sprite } from "@/components/sprite";
import { MoveNote, StatusPill } from "@/components/status";
import { EmptyState, Pagination } from "@/components/ui";
import { filterPokemon, groupLabel, needsMove, sortPokemon } from "@/lib/pokopia/format";
import { useCopy } from "@/lib/i18n";
import {
  PAGE_SIZE,
  SORTS,
  type HabitatFilter,
  type LocationFilter,
  type PokemonSearch,
  type SortKey,
} from "@/lib/pokopia/types";
import { cn } from "@/lib/utils";

function parseSearch(search: Record<string, unknown>): PokemonSearch {
  const sort = SORTS.includes(search.sort as SortKey) ? (search.sort as SortKey) : "name-asc";
  const habitatStatus: HabitatFilter =
    search.habitatStatus === "with" || search.habitatStatus === "without" ? search.habitatStatus : "all";
  const locationStatus: LocationFilter =
    search.locationStatus === "with" || search.locationStatus === "without" ? search.locationStatus : "all";
  const pageNumber = Number(search.page);
  return {
    q: typeof search.q === "string" ? search.q : "",
    sort,
    habitatStatus,
    locationStatus,
    location: typeof search.location === "string" ? search.location : "",
    habitat: typeof search.habitat === "string" ? search.habitat : "",
    page: Number.isFinite(pageNumber) && pageNumber > 0 ? Math.floor(pageNumber) : 1,
  };
}

export const Route = createFileRoute("/_app/")({
  validateSearch: parseSearch,
  component: PokemonPage,
});

function PokemonPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();

  function update(patch: Partial<PokemonSearch>) {
    navigate({
      to: "/",
      search: {
        ...search,
        ...patch,
        page: patch.page ?? 1,
      },
    });
  }

  return (
    <DataGate>
      {(world) => <PokemonBody world={world} search={search} update={update} reset={() => navigate({ to: "/", search: parseSearch({}) })} />}
    </DataGate>
  );
}

function PokemonBody({
  world,
  search,
  update,
  reset,
}: {
  world: import("@/lib/pokopia/types").WorldData;
  search: PokemonSearch;
  update: (patch: Partial<PokemonSearch>) => void;
  reset: () => void;
}) {
  const copy = useCopy();
  const { m } = copy;
  const filtered = sortPokemon(filterPokemon(world.pokemon, search), search.sort, world.habitats, world.locations);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(search.page, pages);
  const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  let previousGroup: string | null = null;
  const locationLabels = { none: m.common.noLocationAssigned, unknown: m.common.unknownLocation };

  return (
    <div>
      <PageHeader title={m.list.title} description={m.list.description} />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Stat label={m.list.total} value={world.stats.totalPokemon} />
        <Stat label={m.list.withHabitats} value={world.stats.withHabitat} />
        <Stat label={m.list.withoutHabitats} value={world.stats.withoutHabitat} />
        <Stat label={m.list.withLocations} value={world.stats.withLocation} />
        <Stat label={m.list.habitatsCreated} value={world.stats.totalHabitats} />
      </div>

      <div className="mb-4 space-y-3 rounded-xl bg-card p-4 shadow-card">
        <label className="block text-sm font-medium">
          {m.list.searchLabel}
          <input
            className="control mt-1.5"
            value={search.q}
            placeholder={m.list.searchPlaceholder}
            onChange={(event) => update({ q: event.target.value })}
          />
        </label>
        <label className="block text-sm font-medium">
          {m.list.sort}
          <select className="control mt-1.5" value={search.sort} onChange={(event) => update({ sort: event.target.value as SortKey })}>
            {SORTS.map((key) => (
              <option key={key} value={key}>
                {m.list.sorts[key]}
              </option>
            ))}
          </select>
        </label>
        <FilterRow label={m.list.habitatFilter}>
          <Chip active={search.habitatStatus === "all"} onClick={() => update({ habitatStatus: "all" })}>
            {m.list.allPokemon}
          </Chip>
          <Chip active={search.habitatStatus === "with"} onClick={() => update({ habitatStatus: "with" })}>
            {m.list.withHabitat}
          </Chip>
          <Chip active={search.habitatStatus === "without"} onClick={() => update({ habitatStatus: "without" })}>
            {m.list.withoutHabitat}
          </Chip>
        </FilterRow>
        <FilterRow label={m.list.locationStatus}>
          <Chip active={search.locationStatus === "all"} onClick={() => update({ locationStatus: "all" })}>
            {m.list.anyLocation}
          </Chip>
          <Chip active={search.locationStatus === "with"} onClick={() => update({ locationStatus: "with" })}>
            {m.list.withLocation}
          </Chip>
          <Chip active={search.locationStatus === "without"} onClick={() => update({ locationStatus: "without" })}>
            {m.list.withoutLocation}
          </Chip>
        </FilterRow>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-medium">
            {m.common.gameLocation}
            <select className="control mt-1.5" value={search.location} onChange={(event) => update({ location: event.target.value })}>
              <option value="">{m.common.allLocations}</option>
              {world.locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {copy.place(location.id, location.name)}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            {m.common.habitat}
            <select className="control mt-1.5" value={search.habitat} onChange={(event) => update({ habitat: event.target.value })}>
              <option value="">{m.common.allHabitats}</option>
              {world.habitats.map((habitat) => (
                <option key={habitat.id} value={habitat.id}>
                  {habitat.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button type="button" className="text-sm font-semibold text-moss" onClick={reset}>
          {m.list.clear}
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title={m.list.emptyTitle} body={m.list.emptyBody} />
      ) : (
        <div className="space-y-2">
          {slice.map((pokemon) => {
            const group = groupLabel(pokemon, search.sort, world.locations, locationLabels, copy.place);
            const showGroup = Boolean(group && group !== previousGroup);
            previousGroup = group;
            const habitat = world.habitats.find((item) => item.id === pokemon.habitatId);
            return (
              <div key={pokemon.id}>
                {showGroup ? <h2 className="px-1 pt-3 pb-1 text-lg">{group}</h2> : null}
                <Link
                  to="/pokemon/$pokemonId"
                  params={{ pokemonId: pokemon.id }}
                  className="flex gap-3 rounded-lg bg-card p-3 shadow-card hover:bg-paper"
                >
                  <Sprite src={pokemon.imageUrl} name={pokemon.name} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <p className="font-semibold">{pokemon.name}</p>
                      <p className="text-xs text-muted">{copy.dex(pokemon.pokedexNumber)}</p>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <StatusPill
                        kind="habitat"
                        assigned={Boolean(pokemon.habitatId)}
                        text={pokemon.habitatId ? m.common.habitatAssigned : m.common.noHabitatAssigned}
                      />
                      <StatusPill
                        kind="location"
                        assigned={Boolean(pokemon.locationId)}
                        text={pokemon.locationId ? m.common.locationAssigned : m.common.noLocationAssigned}
                      />
                    </div>
                    <p className="mt-2 text-sm text-ink">{m.list.habitatLine(copy.habitat(world.habitats, pokemon.habitatId))}</p>
                    {habitat?.description ? <p className="line-clamp-2 text-sm text-muted">{habitat.description}</p> : null}
                    <p className="text-sm text-ink">{m.list.locationLine(copy.location(world.locations, pokemon.locationId))}</p>
                    {needsMove(pokemon.habitatId, pokemon.locationId, world.habitats) ? <div className="mt-1"><MoveNote /></div> : null}
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}
      <div className="mt-4">
        <Pagination page={page} pages={pages} total={filtered.length} pageSize={PAGE_SIZE} onPage={(next) => update({ page: next })} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-card px-4 py-3 shadow-card">
      <p className="text-xs font-semibold text-muted">{label}</p>
      <p className="mt-1 font-display text-3xl tabular-nums text-ink">{value}</p>
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-semibold text-muted">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-11 rounded-full px-3 text-sm font-semibold",
        active ? "bg-moss text-card" : "border border-line bg-paper text-ink",
      )}
    >
      {children}
    </button>
  );
}