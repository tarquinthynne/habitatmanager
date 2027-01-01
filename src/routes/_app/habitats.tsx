import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { DataGate } from "@/components/data-gate";
import { PageHeader } from "@/components/shell";
import { Button, ConfirmDialog, EmptyState, ErrorNote, Field, Modal } from "@/components/ui";
import { useCopy } from "@/lib/i18n";
import { createHabitat, deleteHabitat } from "@/lib/pokopia/server";
import type { HabitatRow, WorldData } from "@/lib/pokopia/types";
import { useRefreshWorld } from "@/lib/pokopia/use-world";

export const Route = createFileRoute("/_app/habitats")({
  component: HabitatsPage,
});

function HabitatsPage() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  if (path.startsWith("/habitats/") && path.length > "/habitats/".length) return <Outlet />;
  return (
    <DataGate>
      {(world) => <HabitatsBody world={world} />}
    </DataGate>
  );
}

function HabitatsBody({ world }: { world: WorldData }) {
  const refresh = useRefreshWorld();
  const [creating, setCreating] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<HabitatRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const copy = useCopy();
  const { m } = copy;

  return (
    <div>
      <PageHeader
        title={m.habitats.title}
        description={m.habitats.description}
        actions={
          <Button type="button" onClick={() => setCreating(true)}>
            {m.habitats.create}
          </Button>
        }
      />
      {world.habitats.length === 0 ? (
        <EmptyState title={m.habitats.emptyTitle} body={m.habitats.emptyBody} />
      ) : (
        <div className="grid gap-3">
          {world.habitats.map((habitat) => {
            const count = world.pokemon.filter((pokemon) => pokemon.habitatId === habitat.id).length;
            return (
              <article key={habitat.id} className="rounded-xl bg-card p-5 shadow-card">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-2xl">{habitat.name}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {habitat.description || m.common.noDescriptionYet}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-moss">{m.habitats.count(count)}</p>
                </div>
                <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-muted">{m.common.gameLocation}</dt>
                    <dd>{copy.location(world.locations, habitat.locationId)}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">{m.common.created}</dt>
                    <dd>{copy.when(habitat.createdAt)}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">{m.common.lastModified}</dt>
                    <dd>{copy.when(habitat.updatedAt)}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">{m.habitats.habitatId}</dt>
                    <dd className="truncate font-mono text-xs">{habitat.id}</dd>
                  </div>
                </dl>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    to="/habitats/$habitatId"
                    params={{ habitatId: habitat.id }}
                    className="inline-flex h-11 items-center rounded-md bg-moss px-4 text-sm font-semibold text-card"
                  >
                    {m.common.open}
                  </Link>
                  <Button type="button" variant="danger" onClick={() => setPendingDelete(habitat)}>
                    {m.common.delete}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
      <CreateHabitatDialog open={creating} locations={world.locations} onOpenChange={setCreating} onCreated={refresh} />
      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
        title={pendingDelete ? m.habitats.deleteTitle(pendingDelete.name) : m.habitats.deleteFallback}
        confirmLabel={m.habitats.deleteConfirm}
        pending={deleting}
        body={
          pendingDelete ? (
            <DeleteCopy habitat={pendingDelete} count={world.pokemon.filter((pokemon) => pokemon.habitatId === pendingDelete.id).length} />
          ) : (
            ""
          )
        }
        onConfirm={async () => {
          if (!pendingDelete) return;
          setDeleting(true);
          try {
            await deleteHabitat({ data: { id: pendingDelete.id } });
            await refresh();
            toast.success(m.habitats.deleted(pendingDelete.name));
            setPendingDelete(null);
          } catch (error) {
            toast.error(copy.error(error, m.habitats.deleteFailed));
          } finally {
            setDeleting(false);
          }
        }}
      />
    </div>
  );
}

function DeleteCopy({ habitat, count }: { habitat: HabitatRow; count: number }) {
  const { m } = useCopy();
  if (count === 0) return <>{m.habitats.deleteEmpty(habitat.name)}</>;
  return <>{m.habitats.deleteSome(habitat.name, count)}</>;
}

function CreateHabitatDialog({
  open,
  onOpenChange,
  locations,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  locations: WorldData["locations"];
  onCreated: () => Promise<unknown>;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [locationId, setLocationId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const copy = useCopy();
  const { m } = copy;

  async function save() {
    setError(null);
    if (!name.trim()) {
      setError(m.common.enterHabitatName);
      return;
    }
    setPending(true);
    try {
      await createHabitat({
        data: { name, description, locationId: locationId || null },
      });
      await onCreated();
      toast.success(m.habitats.created(name.trim()));
      setName("");
      setDescription("");
      setLocationId("");
      onOpenChange(false);
    } catch (err) {
      setError(copy.error(err, m.habitats.createFailed));
    } finally {
      setPending(false);
    }
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange} title={m.habitats.createTitle} description={m.habitats.createBody}>
      <div className="space-y-3">
        {error ? <ErrorNote>{error}</ErrorNote> : null}
        <Field label={m.common.name}>
          <input className="control" value={name} maxLength={80} onChange={(event) => setName(event.target.value)} />
        </Field>
        <Field label={m.common.description}>
          <textarea className="control min-h-28" value={description} maxLength={2000} onChange={(event) => setDescription(event.target.value)} />
        </Field>
        <Field label={m.common.gameLocation} hint={m.habitats.locationHint}>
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
          <Button type="button" onClick={save} disabled={pending}>
            {pending ? m.common.saving : m.habitats.save}
          </Button>
          <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
            {m.common.cancel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
