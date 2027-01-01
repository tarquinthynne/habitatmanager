import { format } from "date-fns";
import { enUS, pl } from "date-fns/locale";
import type { HabitatRow, PokemonRow, PokemonSearch, SortKey } from "./types";

export function dexLabel(n: number | null, missing = "No Pokédex number"): string {
  if (n == null) return missing;
  return `#${String(n).padStart(3, "0")}`;
}

export function formatWhen(iso: string, locale: "en" | "pl" = "en", unknown = "Unknown date"): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return unknown;
  return format(d, "d MMM yyyy, HH:mm", { locale: locale === "pl" ? pl : enUS });
}

export function habitatName(
  habitats: HabitatRow[],
  id: string | null,
  labels: { none: string; unknown: string } = {
    none: "No habitat assigned",
    unknown: "Unknown habitat",
  },
): string {
  if (!id) return labels.none;
  return habitats.find((h) => h.id === id)?.name ?? labels.unknown;
}

export function locationName(
  locations: { id: string; name: string }[],
  id: string | null,
  labels: { none: string; unknown: string } = {
    none: "No location assigned",
    unknown: "Unknown location",
  },
  translate?: (id: string, name: string) => string,
): string {
  if (!id) return labels.none;
  const found = locations.find((l) => l.id === id);
  if (!found) return labels.unknown;
  return translate ? translate(found.id, found.name) : found.name;
}

export function needsMove(
  habitatId: string | null,
  pokemonLocationId: string | null,
  habitats: { id: string; locationId: string | null }[],
): boolean {
  if (!habitatId) return false;
  const habitat = habitats.find((item) => item.id === habitatId);
  if (!habitat?.locationId) return false;
  return habitat.locationId !== pokemonLocationId;
}

export function filterPokemon(list: PokemonRow[], search: PokemonSearch): PokemonRow[] {
  const q = search.q.trim().toLowerCase();
  return list.filter((p) => {
    if (q && !p.name.toLowerCase().includes(q)) return false;
    if (search.habitatStatus === "with" && !p.habitatId) return false;
    if (search.habitatStatus === "without" && p.habitatId) return false;
    if (search.locationStatus === "with" && !p.locationId) return false;
    if (search.locationStatus === "without" && p.locationId) return false;
    if (search.location && p.locationId !== search.location) return false;
    if (search.habitat && p.habitatId !== search.habitat) return false;
    return true;
  });
}

export function sortPokemon(
  list: PokemonRow[],
  sort: SortKey,
  habitats: HabitatRow[],
  locations: { id: string; sortOrder: number; name: string }[],
): PokemonRow[] {
  const locOrder = new Map(locations.map((l) => [l.id, l.sortOrder]));
  const habitatLabel = (id: string | null) =>
    (id ? habitats.find((h) => h.id === id)?.name : "") ?? "";
  const copy = [...list];
  copy.sort((a, b) => {
    if (sort === "name-desc") return b.name.localeCompare(a.name) || a.sortIndex - b.sortIndex;
    if (sort === "location") {
      const ao = a.locationId ? (locOrder.get(a.locationId) ?? 50) : 99;
      const bo = b.locationId ? (locOrder.get(b.locationId) ?? 50) : 99;
      return ao - bo || a.name.localeCompare(b.name);
    }
    if (sort === "habitat-first") {
      const ah = a.habitatId ? 0 : 1;
      const bh = b.habitatId ? 0 : 1;
      return ah - bh || habitatLabel(a.habitatId).localeCompare(habitatLabel(b.habitatId)) || a.name.localeCompare(b.name);
    }
    if (sort === "no-habitat-first") {
      const ah = a.habitatId ? 1 : 0;
      const bh = b.habitatId ? 1 : 0;
      return ah - bh || a.name.localeCompare(b.name);
    }
    return a.name.localeCompare(b.name) || a.sortIndex - b.sortIndex;
  });
  return copy;
}

export function groupLabel(
  pokemon: PokemonRow,
  sort: SortKey,
  locations: { id: string; name: string }[],
  labels: { none: string; unknown: string },
  translate?: (id: string, name: string) => string,
): string | null {
  if (sort === "location") return locationName(locations, pokemon.locationId, labels, translate);
  return null;
}
