import { useState } from "react";
import { toast } from "sonner";
import { Sprite } from "@/components/sprite";
import { MoveNote } from "@/components/status";
import { Button, ErrorNote, Field } from "@/components/ui";
import { useCopy } from "@/lib/i18n";
import { needsMove } from "@/lib/pokopia/format";
import likesData from "@/lib/pokopia/likes.json";
import { createHabitat, saveAssignment } from "@/lib/pokopia/server";
import type { HabitatRow, LocationRow, PokemonRow } from "@/lib/pokopia/types";
import { useRefreshWorld } from "@/lib/pokopia/use-world";

export function AssignmentEditor({
  pokemon,
  habitats,
  locations,
  onCancel,
  onSaved,
}: {
  pokemon: PokemonRow;
  habitats: HabitatRow[];
  locations: LocationRow[];
  onCancel: () => void;
  onSaved?: () => void;
}) {
  const refresh = useRefreshWorld();
  const [habitatId, setHabitatId] = useState(pokemon.habitatId ?? "");
  const [locationId, setLocationId] = useState(pokemon.locationId ?? "");
  const [creating, setCreating] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftDescription, setDraftDescription] = useState("");
  const [draftLocation, setDraftLocation] = useState("");
  const [saving, setSaving] = useState(false);
  const [creatingHabitat, setCreatingHabitat] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const copy = useCopy();
  const { m } = copy;

  const dirty = (habitatId || "") !== (pokemon.habitatId ?? "") || (locationId || "") !== (pokemon.locationId ?? "");
  const mismatch = needsMove(habitatId || null, locationId || null, habitats);
  const likes = likesData[pokemon.name as keyof typeof likesData];
  const idealKey = likes?.ideal as keyof typeof m.likes.kinds | undefined;
  const ideal = idealKey ? m.likes.kinds[idealKey] : null;

  async function onCreateHabitat() {
    setError(null);
    if (!draftName.trim()) {
      setError(m.common.enterHabitatName);
      return;
    }
    setCreatingHabitat(true);
    try {
      const created = await createHabitat({
        data: {
          name: draftName,
          description: draftDescription,
          locationId: draftLocation || null,
        },
      });
      await refresh();
      setHabitatId(created.id);
      setCreating(false);
      setDraftName("");
      setDraftDescription("");
      setDraftLocation("");
      toast.success(m.editor.createdHint);
    } catch (err) {
      setError(copy.error(err));
    } finally {
      setCreatingHabitat(false);
    }
  }

  async function onSave() {
    setError(null);
    setSaving(true);
    try {
      await saveAssignment({
        data: {
          pokemonId: pokemon.id,
          habitatId: habitatId || null,
          locationId: locationId || null,
        },
      });
      await refresh();
      toast.success(m.editor.saved(pokemon.name));
      onSaved?.();
    } catch (err) {
      setError(copy.error(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3">
        <Sprite src={pokemon.imageUrl} name={pokemon.name} className="h-16 w-16" />
        <div>
          <p className="font-display text-2xl leading-tight">{pokemon.name}</p>
          <p className="text-sm text-muted">{copy.dex(pokemon.pokedexNumber)}</p>
          {ideal ? (
            <div className="mt-2 max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">{m.likes.ideal}</p>
              <p className="font-semibold">{ideal.name}</p>
              <p className="text-sm leading-relaxed text-muted">{ideal.description}</p>
              <p className="mt-2 text-xs font-semibold tracking-wide text-muted uppercase">{m.likes.favorites}</p>
              {likes.favorites.length ? (
                <ul className="mt-1 flex flex-wrap gap-1.5">
                  {likes.favorites.map((favorite) => (
                    <li key={favorite} className="rounded-full bg-paper-deep px-2.5 py-1 text-xs font-semibold text-ink">
                      {favorite}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted">{m.likes.none}</p>
              )}
            </div>
          ) : null}
          {mismatch ? <div className="mt-2"><MoveNote /></div> : null}
        </div>
      </div>

      {error ? <ErrorNote>{error}</ErrorNote> : null}

      <Field label={m.common.habitat} hint={m.editor.habitatHint}>
        <select className="control" value={habitatId} onChange={(event) => setHabitatId(event.target.value)}>
          <option value="">{m.common.noHabitat}</option>
          {habitats.map((habitat) => (
            <option key={habitat.id} value={habitat.id}>
              {habitat.name}
            </option>
          ))}
        </select>
      </Field>

      {creating ? (
        <div className="space-y-3 rounded-lg bg-paper p-4">
          <p className="text-sm font-semibold">{m.editor.newHabitat}</p>
          <Field label={m.editor.habitatName}>
            <input className="control" value={draftName} maxLength={80} onChange={(event) => setDraftName(event.target.value)} />
          </Field>
          <Field label={m.common.description}>
            <textarea className="control min-h-24" value={draftDescription} maxLength={2000} onChange={(event) => setDraftDescription(event.target.value)} />
          </Field>
          <Field label={m.common.gameLocation} hint={m.editor.draftLocationHint}>
            <select className="control" value={draftLocation} onChange={(event) => setDraftLocation(event.target.value)}>
              <option value="">{m.common.noLocation}</option>
              {locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {copy.place(location.id, location.name)}
                </option>
              ))}
            </select>
          </Field>
          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={onCreateHabitat} disabled={creatingHabitat}>
              {creatingHabitat ? m.editor.creating : m.habitats.save}
            </Button>
            <Button type="button" variant="secondary" onClick={() => setCreating(false)}>
              {m.common.close}
            </Button>
          </div>
        </div>
      ) : (
        <Button type="button" variant="secondary" onClick={() => setCreating(true)}>
          {m.editor.createNew}
        </Button>
      )}

      <Field label={m.common.gameLocation} hint={m.editor.locationHint}>
        <select className="control" value={locationId} onChange={(event) => setLocationId(event.target.value)}>
          <option value="">{m.common.noLocation}</option>
          {locations.map((location) => (
            <option key={location.id} value={location.id}>
              {copy.place(location.id, location.name)}
            </option>
          ))}
        </select>
      </Field>

      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={onSave} disabled={saving}>
          {saving ? m.common.saving : m.common.save}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            if (dirty) toast(m.common.changesDiscarded);
            onCancel();
          }}
        >
          {m.common.cancel}
        </Button>
      </div>
    </div>
  );
}
