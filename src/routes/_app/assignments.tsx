import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AssignmentEditor } from "@/components/assignment-editor";
import { DataGate } from "@/components/data-gate";
import { PageHeader } from "@/components/shell";
import { MoveNote } from "@/components/status";
import { Modal, Pagination } from "@/components/ui";
import { needsMove } from "@/lib/pokopia/format";
import { PAGE_SIZE, type PokemonRow, type WorldData } from "@/lib/pokopia/types";
import { useCopy } from "@/lib/i18n";

export const Route = createFileRoute("/_app/assignments")({
  component: AssignmentsPage,
});

function AssignmentsPage() {
  return (
    <DataGate>
      {(world) => <AssignmentsBody world={world} />}
    </DataGate>
  );
}

function AssignmentsBody({ world }: { world: WorldData }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<PokemonRow | null>(null);
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return world.pokemon.filter((pokemon) => !q || pokemon.name.toLowerCase().includes(q));
  }, [world.pokemon, query]);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const safePage = Math.min(page, pages);
  const slice = rows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const current = editing ? world.pokemon.find((pokemon) => pokemon.id === editing.id) ?? editing : null;
  const copy = useCopy();
  const { m } = copy;

  return (
    <div>
      <PageHeader title={m.assignments.title} description={m.assignments.description} />
      <label className="mb-4 block text-sm font-medium">
        {m.list.searchLabel}
        <input
          className="control mt-1.5"
          value={query}
          placeholder={m.assignments.searchPlaceholder}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
        />
      </label>
      <div className="overflow-x-auto rounded-xl bg-card shadow-card">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-line text-xs font-semibold text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">{m.common.pokemon}</th>
              <th className="px-4 py-3 font-semibold">{m.common.habitat}</th>
              <th className="px-4 py-3 font-semibold">{m.common.location}</th>
              <th className="px-4 py-3 font-semibold">{m.common.action}</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((pokemon) => (
              <tr key={pokemon.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3 font-semibold">
                  {pokemon.name}
                  {needsMove(pokemon.habitatId, pokemon.locationId, world.habitats) ? <MoveNote /> : null}
                </td>
                <td className="px-4 py-3">{copy.habitat(world.habitats, pokemon.habitatId)}</td>
                <td className="px-4 py-3">{copy.location(world.locations, pokemon.locationId)}</td>
                <td className="px-4 py-3">
                  <button type="button" className="h-11 font-semibold text-moss" onClick={() => setEditing(pokemon)}>
                    {m.common.edit}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4">
        <Pagination page={safePage} pages={pages} total={rows.length} pageSize={PAGE_SIZE} onPage={setPage} />
      </div>
      <Modal
        open={Boolean(current)}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
        title={m.assignments.modalTitle}
        description={m.assignments.modalBody}
      >
        {current ? (
          <AssignmentEditor
            key={`${current.id}-${current.habitatId ?? ""}-${current.locationId ?? ""}`}
            pokemon={current}
            habitats={world.habitats}
            locations={world.locations}
            onCancel={() => setEditing(null)}
            onSaved={() => setEditing(null)}
          />
        ) : null}
      </Modal>
    </div>
  );
}
