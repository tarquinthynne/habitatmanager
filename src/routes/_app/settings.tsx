import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { DataGate } from "@/components/data-gate";
import { PageHeader } from "@/components/shell";
import { Button, ConfirmDialog, ErrorNote } from "@/components/ui";
import { LanguageSwitch, useCopy } from "@/lib/i18n";
import { exportBackup, exportCsv, importBackup } from "@/lib/pokopia/server";
import type { WorldData } from "@/lib/pokopia/types";
import { useRefreshWorld } from "@/lib/pokopia/use-world";

export const Route = createFileRoute("/_app/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <DataGate>
      {(world) => <SettingsBody world={world} />}
    </DataGate>
  );
}

function download(filename: string, contents: string, type: string) {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function SettingsBody({ world }: { world: WorldData }) {
  const refresh = useRefreshWorld();
  const [errors, setErrors] = useState<string[]>([]);
  const [pendingFile, setPendingFile] = useState<unknown>(null);
  const [preview, setPreview] = useState<{ habitats: number; assignments: number } | null>(null);
  const [importing, setImporting] = useState(false);
  const [busy, setBusy] = useState<"json" | "csv" | null>(null);
  const copy = useCopy();
  const { m } = copy;

  async function onExportJson() {
    setBusy("json");
    try {
      const backup = await exportBackup();
      download(
        "pokopia-habitat-backup.json",
        JSON.stringify(backup, null, 2),
        "application/json",
      );
      toast.success(m.settings.jsonDone);
    } catch (error) {
      toast.error(copy.error(error, m.settings.exportFailed));
    } finally {
      setBusy(null);
    }
  }

  async function onExportCsv() {
    setBusy("csv");
    try {
      const file = await exportCsv();
      download(file.filename, file.csv, "text/csv");
      toast.success(m.settings.csvDone);
    } catch (error) {
      toast.error(copy.error(error, m.settings.exportFailed));
    } finally {
      setBusy(null);
    }
  }

  async function onFile(file: File | undefined) {
    setErrors([]);
    setPreview(null);
    setPendingFile(null);
    if (!file) return;
    let payload: unknown;
    try {
      payload = JSON.parse(await file.text());
    } catch {
      setErrors([m.settings.badJson]);
      return;
    }
    try {
      const result = await importBackup({ data: { payload, commit: false } });
      if (!result.ok) {
        setErrors(result.errors);
        return;
      }
      setPendingFile(payload);
      setPreview({ habitats: result.habitats, assignments: result.assignments });
    } catch (error) {
      setErrors([copy.error(error, m.settings.checkFailed)]);
    }
  }

  return (
    <div>
      <PageHeader title={m.settings.title} description={m.settings.description} />

      <section className="mb-4 rounded-xl bg-card p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl">{m.lang.label}</h2>
            <p className="mt-1 max-w-xl text-sm text-muted">{m.lang.hint}</p>
          </div>
          <LanguageSwitch />
        </div>
      </section>
      <section className="rounded-xl bg-card p-5 shadow-card">
        <h2 className="text-xl">{m.settings.catalogue}</h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted">{m.settings.records}</dt>
            <dd className="font-display text-3xl tabular-nums">{world.catalogue.total}</dd>
          </div>
          <div>
            <dt className="text-muted">{m.settings.databaseVersion}</dt>
            <dd className="font-semibold">{world.catalogue.databaseVersion}</dd>
          </div>
          <div>
            <dt className="text-muted">{m.settings.catalogueVersion}</dt>
            <dd className="font-semibold">{world.catalogue.version}</dd>
          </div>
          <div>
            <dt className="text-muted">{m.settings.status}</dt>
            <dd className="font-semibold">{m.settings.statusValue}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-muted">{m.settings.note}</p>
      </section>

      <section className="mt-4 rounded-xl bg-card p-5 shadow-card">
        <h2 className="text-xl">{m.settings.export}</h2>
        <p className="mt-1 text-sm text-muted">{m.settings.exportBody}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" onClick={onExportJson} disabled={busy !== null}>
            {busy === "json" ? m.settings.exporting : m.settings.exportJson}
          </Button>
          <Button type="button" variant="secondary" onClick={onExportCsv} disabled={busy !== null}>
            {busy === "csv" ? m.settings.exporting : m.settings.exportCsv}
          </Button>
        </div>
      </section>

      <section className="mt-4 rounded-xl bg-card p-5 shadow-card">
        <h2 className="text-xl">{m.settings.import}</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted">{m.settings.importBody}</p>
        <label className="mt-4 block text-sm font-medium">
          {m.settings.jsonFile}
          <input
            className="mt-1.5 block w-full text-sm"
            type="file"
            accept="application/json,.json"
            onChange={(event) => onFile(event.target.files?.[0])}
          />
        </label>
        {errors.length ? (
          <div className="mt-3">
            <ErrorNote>
              <span className="font-semibold">{m.settings.notApplied}</span>
              <ul className="mt-1 list-disc pl-4">
                {errors.map((error) => (
                  <li key={error}>{m.errors[error] ?? error}</li>
                ))}
              </ul>
            </ErrorNote>
          </div>
        ) : null}
        {preview ? (
          <p className="mt-3 text-sm">
            {m.settings.ready(preview.habitats, preview.assignments, world.stats.totalHabitats)}
          </p>
        ) : null}
      </section>

      <ConfirmDialog
        open={Boolean(preview && pendingFile)}
        onOpenChange={(open) => {
          if (!open) {
            setPreview(null);
            setPendingFile(null);
          }
        }}
        title={m.settings.confirmTitle}
        confirmLabel={m.settings.confirmLabel}
        pending={importing}
        body={
          preview
            ? m.settings.confirmBody(world.stats.totalHabitats, preview.habitats, preview.assignments)
            : ""
        }
        onConfirm={async () => {
          if (!pendingFile) return;
          setImporting(true);
          try {
            const result = await importBackup({ data: { payload: pendingFile, commit: true } });
            if (!result.ok) {
              setErrors(result.errors);
              setPreview(null);
              setPendingFile(null);
              return;
            }
            await refresh();
            toast.success(m.settings.imported);
            setPreview(null);
            setPendingFile(null);
          } catch (error) {
            toast.error(copy.error(error, m.settings.importFailed));
          } finally {
            setImporting(false);
          }
        }}
      />
    </div>
  );
}
