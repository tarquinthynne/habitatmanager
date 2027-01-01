import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { DataGate } from "@/components/data-gate";
import { PageHeader } from "@/components/shell";
import { Sprite } from "@/components/sprite";
import { MoveNote } from "@/components/status";
import { Button, EmptyState, ErrorNote, Field } from "@/components/ui";
import { useCopy } from "@/lib/i18n";
import { needsMove } from "@/lib/pokopia/format";
import { assignPokemonToHabitat, saveAssignment, updateHabitat } from "@/lib/pokopia/server";
import type { WorldData } from "@/lib/pokopia/types";
import { useRefreshWorld } from "@/lib/pokopia/use-world";

export const Route = createFileRoute("/_app/habitats/$habitatId")({
  component: HabitatDetailPage,
});

function HabitatDetailPage() {
  const { habitatId } = Route.useParams();
  return (
    <DataGate>
      {(world) => <HabitatDetail key={habitatId} world={world} habitatId={habitatId} />}
    </DataGate>
  );
}

function HabitatDetail({ world, habitatId }: { world: WorldData; habitatId: string }) {
  const habitat = world.habitats.find((item) => item.id === habitatId);
  const refresh = useRefreshWorld();
  const assigned = world.pokemon.filter((pokemon) => pokemon.habitatId === habitatId);
  const [name, setName] = useState(habitat?.name ?? "");
  const [description, setDescription] = useState(habitat?.description ?? "");
  const [locationId, setLocationId] = useState(habitat?.locationId ?? "");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [assigning, setAssigning] = useState(false);
  const copy = useCopy();
  const { m } = copy;

  const available = useMemo(() => {
    const q = query.trim().toLowerCase();
    return world.pokemon.filter((pokemon) => !pokemon.habitatId && (!q || pokemon.name.toLowerCase().includes(q)));
  }, [world.pokemon, query]);

  if (!habitat) {
    return <EmptyState title={m.habitats.notFoundTitle} body={m.habitats.notFoundBody} />;
  }

  const dirty =
    name !== habitat.name || description !== habitat.description || (locationId || null) !== habitat.locationId;

  async function saveHabitat() {
    setError(null);
    if (!name.trim()) {
      setError(m.common.enterHabitatName);
      return;
    }
    setSaving(true);
    try {
      await updateHabitat({
        data: { id: habitatId, name, description, locationId: locationId || null },
      });
      await refresh();
      toast.success(m.habitats.updated);
    } catch (err) {
      setError(copy.error(err, m.habitats.updateFailed));
    } finally {
      setSaving(false);
    }
  }

  async function addSelected() {
    setAssigning(true);
    try {
      const result = await assignPokemonToHabitat({ data: { habitatId, pokemonIds: selected } });
      await refresh();
      setSelected([]);
      toast.success(
        result.skipped ? m.habitats.assignedSkipped(result.assigned, result.skipped) : m.habitats.assigned(result.assigned),
      );
    } catch (err) {
      toast.error(copy.error(err, m.habitats.assignFailed));
    } finally {
      setAssigning(false);
    }
  }

  async function removePokemon(pokemonId: string, pokemonName: string, currentLocation: string | null) {
    try {
      await saveAssignment({
        data: { pokemonId, habitatId: null, locationId: currentLocation },
      });
      await refresh();
      toast.success(m.habitats.removed(pokemonName, habitat?.name ?? ""));
    } catch (err) {
      toast.error(copy.error(err, m.habitats.removeFailed));
    }
  }

  return (
    <div>
      <PageHeader
        title={habitat.name}
        description={m.habitats.detailDescription}
        actions={
          <Link to="/habitats" className="inline-flex h-11 items-center text-sm font-semibold text-moss">
            {m.common.allHabitats}
          </Link>
        }
      />
      <section className="rounded-xl bg-card p-5 shadow-card">
        <h2 className="text-xl">{m.habitats.details}</h2>
        <div className="mt-4 space-y-3">
          {error ? <ErrorNote>{error}</ErrorNote> : null}
          <Field label={m.common.name}>
            <input className="control" value={name} maxLength={80} onChange={(event) => setName(event.target.value)} />
          </Field>
          <Field label={m.common.description}>
            <textarea className="control min-h-28" value={description} maxLength={2000} onChange={(event) => setDescription(event.target.value)} />
          </Field>
          <Field label={m.common.gameLocation} hint={m.habitats.locationEditHint}>
            <select className="control" value={locationId ?? ""} onChange={(event) => setLocationId(event.target.value)}>
              <option value="">{m.common.noLocation}</option>
              {world.locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {copy.place(location.id, location.name)}
                </option>
              ))}
            </select>
          </Field>
          <dl className="grid gap-2 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-muted">{m.habitats.assignedLabel}</dt>
              <dd className="font-semibold tabular-nums">{assigned.length}</dd>
            </div>
            <div>
              <dt className="text-muted">{m.common.created}</dt>
              <dd>{copy.when(habitat.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-muted">{m.common.lastModified}</dt>
              <dd>{copy.when(habitat.updatedAt)}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={saveHabitat} disabled={saving || !dirty}>
              {saving ? m.common.saving : m.habitats.save}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setName(habitat.name);
                setDescription(habitat.description);
                setLocationId(habitat.locationId ?? "");
                setError(null);
                toast(m.common.habitatEditsDiscarded);
              }}
            >
              {m.common.cancel}
            </Button>
          </div>
        </div>
      </section>

      <section className="mt-5 rounded-xl bg-card p-5 shadow-card">
        <h2 className="text-xl">{m.habitats.assignedTitle}</h2>
        {assigned.length === 0 ? (
          <p className="mt-2 text-sm text-muted">{m.habitats.noneAssigned}</p>
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {assigned.map((pokemon) => (
              <li key={pokemon.id} className="flex items-center gap-3 py-3">
                <Sprite src={pokemon.imageUrl} name={pokemon.name} />
                <div className="min-w-0 flex-1">
                  <Link to="/pokemon/$pokemonId" params={{ pokemonId: pokemon.id }} className="font-semibold">
                    {pokemon.name}
                  </Link>
                  <p className="text-xs text-muted">
                    {copy.dex(pokemon.pokedexNumber)} · {m.habitats.locationShort(copy.location(world.locations, pokemon.locationId))}
                  </p>
                  {needsMove(pokemon.habitatId, pokemon.locationId, world.habitats) ? <MoveNote /> : null}
                </div>
                <button
                  type="button"
                  className="h-11 px-2 text-sm font-semibold text-danger"
                  onClick={() => removePokemon(pokemon.id, pokemon.name, pokemon.locationId)}
                >
                  {m.common.remove}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-5 rounded-xl bg-card p-5 shadow-card">
        <h2 className="text-xl">{m.habitats.addTitle}</h2>
        <p className="mt-1 text-sm text-muted">{m.habitats.addBody}</p>
        <label className="mt-3 block text-sm font-medium">
          {m.common.search}
          <input className="control mt-1.5" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={m.habitats.searchUnassigned} />
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setSelected(available.map((pokemon) => pokemon.id))}
            disabled={!available.length}
          >
            {m.habitats.selectShown}
          </Button>
          <Button type="button" variant="secondary" onClick={() => setSelected([])} disabled={!selected.length}>
            {m.habitats.clearSelection}
          </Button>
          <Button type="button" onClick={addSelected} disabled={!selected.length || assigning}>
            {assigning ? m.habitats.assigning : m.habitats.assignSelected(selected.length)}
          </Button>
        </div>
        {available.length === 0 ? (
          <p className="mt-4 text-sm text-muted">{m.habitats.noneMatch}</p>
        ) : (
          <ul className="mt-3 max-h-96 divide-y divide-line overflow-y-auto">
            {available.map((pokemon) => {
              const checked = selected.includes(pokemon.id);
              return (
                <li key={pokemon.id}>
                  <label className="flex min-h-11 items-center gap-3 py-2">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-moss"
                      checked={checked}
                      onChange={() =>
                        setSelected((current) =>
                          checked ? current.filter((id) => id !== pokemon.id) : [...current, pokemon.id],
                        )
                      }
                    />
                    <Sprite src={pokemon.imageUrl} name={pokemon.name} className="h-10 w-10" />
                    <span className="min-w-0">
                      <span className="block font-semibold">{pokemon.name}</span>
                      <span className="block text-xs text-muted">{copy.dex(pokemon.pokedexNumber)}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
