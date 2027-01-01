export const LOCATIONS = [
  { id: "withered-wastelands", name: "Withered Wastelands" },
  { id: "bleak-beach", name: "Bleak Beach" },
  { id: "rocky-ridges", name: "Rocky Ridges" },
  { id: "sparkling-skylands", name: "Sparkling Skylands" },
  { id: "palette-town", name: "Palette Town" },
  { id: "bubbly-basin", name: "Bubbly Basin" },
] as const;

export type SourceCategory = "Base Game" | "Bubbly Basin";

export type LocationRow = {
  id: string;
  name: string;
  isPredefined: boolean;
  sortOrder: number;
};

export type HabitatRow = {
  id: string;
  name: string;
  description: string;
  locationId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PokemonRow = {
  id: string;
  name: string;
  pokedexNumber: number | null;
  sourceCategory: SourceCategory;
  imageUrl: string | null;
  sortIndex: number;
  habitatId: string | null;
  locationId: string | null;
};

export type CatalogueStatus = {
  version: string;
  databaseVersion: string;
  total: number;
  baseCount: number;
  basinCount: number;
  note: string;
};

export type WorldStats = {
  totalPokemon: number;
  withHabitat: number;
  withoutHabitat: number;
  withLocation: number;
  totalHabitats: number;
};

export type WorldData = {
  catalogue: CatalogueStatus;
  locations: LocationRow[];
  habitats: HabitatRow[];
  pokemon: PokemonRow[];
  stats: WorldStats;
};

export type BackupFile = {
  format: "pokopia-habitat-manager";
  formatVersion: 1;
  exportedAt: string;
  catalogueVersion: string;
  databaseVersion: string;
  locations: { id: string; name: string }[];
  habitats: {
    id: string;
    name: string;
    description: string;
    locationId: string | null;
    createdAt: string;
    updatedAt: string;
  }[];
  assignments: {
    pokemonId: string;
    pokemonName?: string;
    habitatId: string | null;
    locationId: string | null;
  }[];
};

export const SORTS = [
  "name-asc",
  "name-desc",
  "location",
  "habitat-first",
  "no-habitat-first",
] as const;

export type SortKey = (typeof SORTS)[number];

export type HabitatFilter = "all" | "with" | "without";
export type LocationFilter = "all" | "with" | "without";

export type PokemonSearch = {
  q: string;
  sort: SortKey;
  habitatStatus: HabitatFilter;
  locationStatus: LocationFilter;
  location: string;
  habitat: string;
  page: number;
};

export const PAGE_SIZE = 40;

export const emptyPokemonSearch: PokemonSearch = {
  q: "",
  sort: "name-asc",
  habitatStatus: "all",
  locationStatus: "all",
  location: "",
  habitat: "",
  page: 1,
};
