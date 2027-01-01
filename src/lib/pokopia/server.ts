import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import type { BackupFile, WorldData } from "./types";
import { LOCATIONS } from "./types";

const DATABASE_VERSION = "schema-1";
const FORMAT = "pokopia-habitat-manager" as const;

type CatalogueFile = {
  version: string;
  note: string;
  pokemon: Array<{
    id: string;
    name: string;
    pokedexNumber: number | null;
    sourceCategory: "Base Game" | "Bubbly Basin";
    imageUrl: string | null;
    sortIndex: number;
  }>;
};

type Sql = Awaited<ReturnType<typeof import("@/lib/db").getSql>>;

let cataloguePromise: Promise<CatalogueFile> | null = null;
let ensuredVersion: string | null = null;

function loadCatalogue() {
  cataloguePromise ??= import("./catalogue.json").then((mod) => {
    const data = ("default" in mod ? mod.default : mod) as CatalogueFile;
    return data;
  });
  return cataloguePromise;
}

function iso(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string" && value) {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return d.toISOString();
  }
  return new Date().toISOString();
}

function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function cleanId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

async function ensureWorld(sql: Sql) {
  const catalogue = await loadCatalogue();
  if (ensuredVersion === catalogue.version) return catalogue;
  const locationValues = LOCATIONS.map(
    (location, index) => ({
      id: location.id,
      name: location.name,
      sort_order: index + 1,
    }),
  );
  await sql`
    insert into locations (id, name, is_predefined, sort_order)
    select id, name, true, sort_order
    from jsonb_to_recordset(${JSON.stringify(locationValues)}::jsonb) as x(
      id text, name text, sort_order int
    )
    on conflict (id) do update set
      name = excluded.name,
      is_predefined = true,
      sort_order = excluded.sort_order
  `;
  const payload = JSON.stringify(
    catalogue.pokemon.map((pokemon) => ({
      id: pokemon.id,
      name: pokemon.name,
      pokedex_number: pokemon.pokedexNumber,
      source_category: pokemon.sourceCategory,
      image_url: pokemon.imageUrl,
      sort_index: pokemon.sortIndex,
    })),
  );
  await sql`
    insert into pokemon (id, name, pokedex_number, source_category, image_url, sort_index)
    select id, name, pokedex_number, source_category, image_url, sort_index
    from jsonb_to_recordset(${payload}::jsonb) as x(
      id text,
      name text,
      pokedex_number int,
      source_category text,
      image_url text,
      sort_index int
    )
    on conflict (id) do update set
      name = excluded.name,
      pokedex_number = excluded.pokedex_number,
      source_category = excluded.source_category,
      image_url = excluded.image_url,
      sort_index = excluded.sort_index,
      updated_at = now()
  `;
  await sql`
    insert into app_meta (key, value)
    values ('catalogue_version', ${catalogue.version})
    on conflict (key) do update set value = excluded.value
  `;
  ensuredVersion = catalogue.version;
  return catalogue;
}

type PokemonDb = {
  id: string;
  name: string;
  pokedex_number: number | null;
  source_category: "Base Game" | "Bubbly Basin";
  image_url: string | null;
  sort_index: number;
  habitat_id: string | null;
  location_id: string | null;
};

type HabitatDb = {
  id: string;
  name: string;
  description: string;
  location_id: string | null;
  created_at: unknown;
  updated_at: unknown;
};

type LocationDb = {
  id: string;
  name: string;
  is_predefined: boolean;
  sort_order: number;
};

async function readWorld(sql: Sql, userId: string): Promise<WorldData> {
  const catalogue = await ensureWorld(sql);
  const [pokemonRows, habitatRows, locationRows] = await Promise.all([
    sql<PokemonDb>`
      select
        p.id,
        p.name,
        p.pokedex_number,
        p.source_category,
        p.image_url,
        p.sort_index,
        a.habitat_id,
        a.location_id
      from pokemon p
      left join assignments a
        on a.pokemon_id = p.id and a.user_id = ${userId}
      order by p.sort_index asc
    `,
    sql<HabitatDb>`
      select id, name, description, location_id, created_at, updated_at
      from habitats
      where user_id = ${userId}
      order by created_at asc, name asc
    `,
    sql<LocationDb>`
      select id, name, is_predefined, sort_order
      from locations
      order by sort_order asc
    `,
  ]);
  const pokemon = pokemonRows.map((row) => ({
    id: row.id,
    name: row.name,
    pokedexNumber: row.pokedex_number,
    sourceCategory: row.source_category,
    imageUrl: row.image_url,
    sortIndex: row.sort_index,
    habitatId: row.habitat_id,
    locationId: row.location_id,
  }));
  const habitats = habitatRows.map((row) => ({
    id: row.id,
    name: row.name,
    description: row.description,
    locationId: row.location_id,
    createdAt: iso(row.created_at),
    updatedAt: iso(row.updated_at),
  }));
  const locations = locationRows.map((row) => ({
    id: row.id,
    name: row.name,
    isPredefined: Boolean(row.is_predefined),
    sortOrder: row.sort_order,
  }));
  const withHabitat = pokemon.filter((row) => row.habitatId).length;
  const withLocation = pokemon.filter((row) => row.locationId).length;
  const baseCount = pokemon.filter((row) => row.sourceCategory === "Base Game").length;
  const basinCount = pokemon.filter((row) => row.sourceCategory === "Bubbly Basin").length;
  return {
    catalogue: {
      version: catalogue.version,
      databaseVersion: DATABASE_VERSION,
      total: pokemon.length,
      baseCount,
      basinCount,
      note: catalogue.note,
    },
    locations,
    habitats,
    pokemon,
    stats: {
      totalPokemon: pokemon.length,
      withHabitat,
      withoutHabitat: pokemon.length - withHabitat,
      withLocation,
      totalHabitats: habitats.length,
    },
  };
}

async function assertPokemon(sql: Sql, pokemonId: string) {
  const rows = await sql<{ id: string }>`select id from pokemon where id = ${pokemonId}`;
  if (!rows.length) throw new Error("That Pokémon is not in the catalogue.");
}

async function assertHabitat(sql: Sql, userId: string, habitatId: string | null) {
  if (!habitatId) return;
  const rows = await sql<{ id: string }>`
    select id from habitats where id = ${habitatId} and user_id = ${userId}
  `;
  if (!rows.length) throw new Error("That habitat does not exist in your database.");
}

async function assertLocation(sql: Sql, locationId: string | null) {
  if (!locationId) return;
  const rows = await sql<{ id: string }>`select id from locations where id = ${locationId}`;
  if (!rows.length) throw new Error("That location is not available.");
}

type HabitatInput = {
  name: string;
  description: string;
  locationId: string | null;
};

function readHabitatInput(input: unknown): HabitatInput {
  const body = (input ?? {}) as Record<string, unknown>;
  const name = cleanText(body.name, 80);
  if (!name) throw new Error("Enter a habitat name.");
  const description = cleanText(body.description, 2000);
  const locationId = cleanId(body.locationId);
  return { name, description, locationId };
}

export const fetchWorld = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<WorldData> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    return readWorld(sql, context.userId);
  });

export const createHabitat = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => input)
  .handler(async ({ context, data }) => {
    const input = readHabitatInput(data);
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureWorld(sql);
    await assertLocation(sql, input.locationId);
    const id = crypto.randomUUID();
    const rows = await sql<HabitatDb>`
      insert into habitats (id, user_id, name, description, location_id)
      values (${id}, ${context.userId}, ${input.name}, ${input.description}, ${input.locationId})
      returning id, name, description, location_id, created_at, updated_at
    `;
    const row = rows[0];
    if (!row) throw new Error("The habitat could not be created.");
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      locationId: row.location_id,
      createdAt: iso(row.created_at),
      updatedAt: iso(row.updated_at),
    };
  });

export const updateHabitat = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => input)
  .handler(async ({ context, data }) => {
    const body = (data ?? {}) as Record<string, unknown>;
    const id = cleanId(body.id);
    if (!id) throw new Error("Missing habitat.");
    const input = readHabitatInput(data);
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureWorld(sql);
    await assertLocation(sql, input.locationId);
    const rows = await sql<{ id: string }>`
      update habitats
      set name = ${input.name},
          description = ${input.description},
          location_id = ${input.locationId},
          updated_at = now()
      where id = ${id} and user_id = ${context.userId}
      returning id
    `;
    if (!rows.length) throw new Error("That habitat does not exist in your database.");
    return { id };
  });

export const deleteHabitat = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => input)
  .handler(async ({ context, data }) => {
    const id = cleanId((data as { id?: unknown } | null)?.id);
    if (!id) throw new Error("Missing habitat.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureWorld(sql);
    const rows = await sql<{ id: string }>`
      delete from habitats
      where id = ${id} and user_id = ${context.userId}
      returning id
    `;
    if (!rows.length) throw new Error("That habitat does not exist in your database.");
    await sql`
      delete from assignments
      where user_id = ${context.userId}
        and habitat_id is null
        and location_id is null
    `;
    return { id };
  });

type AssignmentInput = {
  pokemonId: string;
  habitatId: string | null;
  locationId: string | null;
};

function readAssignment(input: unknown): AssignmentInput {
  const body = (input ?? {}) as Record<string, unknown>;
  const pokemonId = cleanId(body.pokemonId);
  if (!pokemonId) throw new Error("Missing Pokémon.");
  return {
    pokemonId,
    habitatId: cleanId(body.habitatId),
    locationId: cleanId(body.locationId),
  };
}

async function writeAssignment(sql: Sql, userId: string, input: AssignmentInput) {
  await assertPokemon(sql, input.pokemonId);
  await assertHabitat(sql, userId, input.habitatId);
  await assertLocation(sql, input.locationId);
  if (!input.habitatId && !input.locationId) {
    await sql`
      delete from assignments
      where user_id = ${userId} and pokemon_id = ${input.pokemonId}
    `;
    return;
  }
  await sql`
    insert into assignments (user_id, pokemon_id, habitat_id, location_id)
    values (${userId}, ${input.pokemonId}, ${input.habitatId}, ${input.locationId})
    on conflict (user_id, pokemon_id) do update set
      habitat_id = excluded.habitat_id,
      location_id = excluded.location_id,
      updated_at = now()
  `;
}

export const saveAssignment = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => input)
  .handler(async ({ context, data }) => {
    const input = readAssignment(data);
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureWorld(sql);
    await writeAssignment(sql, context.userId, input);
    return { ok: true as const };
  });

export const assignPokemonToHabitat = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => input)
  .handler(async ({ context, data }) => {
    const body = (data ?? {}) as { habitatId?: unknown; pokemonIds?: unknown };
    const habitatId = cleanId(body.habitatId);
    if (!habitatId) throw new Error("Missing habitat.");
    const ids = Array.isArray(body.pokemonIds)
      ? [...new Set(body.pokemonIds.map(cleanId).filter((id): id is string => Boolean(id)))]
      : [];
    if (!ids.length) throw new Error("Select at least one Pokémon.");
    if (ids.length > 400) throw new Error("Too many Pokémon were selected at once.");
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureWorld(sql);
    await assertHabitat(sql, context.userId, habitatId);
    const idJson = JSON.stringify(ids);
    const known = await sql<{ id: string; habitat_id: string | null }>`
      select p.id, a.habitat_id
      from pokemon p
      left join assignments a
        on a.pokemon_id = p.id and a.user_id = ${context.userId}
      where p.id in (select value from jsonb_array_elements_text(${idJson}::jsonb))
    `;
    const knownIds = new Set(known.map((row) => row.id));
    const missing = ids.filter((id) => !knownIds.has(id));
    if (missing.length) throw new Error("One or more selected Pokémon are not in the catalogue.");
    const free = known.filter((row) => !row.habitat_id).map((row) => row.id);
    const skipped = known.filter((row) => row.habitat_id).length;
    if (free.length) {
      const freeJson = JSON.stringify(free);
      await sql`
        insert into assignments (user_id, pokemon_id, habitat_id, location_id)
        select ${context.userId}, p.id, ${habitatId}, a.location_id
        from pokemon p
        left join assignments a
          on a.pokemon_id = p.id and a.user_id = ${context.userId}
        where p.id in (select value from jsonb_array_elements_text(${freeJson}::jsonb))
          and a.habitat_id is null
        on conflict (user_id, pokemon_id) do update set
          habitat_id = excluded.habitat_id,
          updated_at = now()
        where assignments.habitat_id is null
      `;
    }
    return { assigned: free.length, skipped };
  });

type PreparedImport = {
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
    habitatId: string | null;
    locationId: string | null;
  }[];
};

async function prepareImport(sql: Sql, payload: unknown): Promise<
  | { ok: false; errors: string[] }
  | { ok: true; prepared: PreparedImport }
> {
  const errors: string[] = [];
  if (!payload || typeof payload !== "object") {
    return { ok: false, errors: ["The file is not a JSON object."] };
  }
  const body = payload as Record<string, unknown>;
  if (body.format !== FORMAT) {
    errors.push("This file is not a Pokopia Habitat Manager backup.");
  }
  if (body.formatVersion !== 1) {
    errors.push("Unsupported backup version. Export a new file from this app.");
  }
  if (!Array.isArray(body.habitats)) errors.push("The backup is missing a habitats list.");
  if (!Array.isArray(body.assignments)) errors.push("The backup is missing an assignments list.");
  if (errors.length) return { ok: false, errors };

  const habitatsIn = body.habitats as unknown[];
  const assignmentsIn = body.assignments as unknown[];
  if (habitatsIn.length > 2000) errors.push("The backup has too many habitats.");
  if (assignmentsIn.length > 2000) errors.push("The backup has too many assignments.");

  const locationRows = await sql<{ id: string }>`select id from locations`;
  const pokemonRows = await sql<{ id: string }>`select id from pokemon`;
  const locationIds = new Set(locationRows.map((row) => row.id));
  const pokemonIds = new Set(pokemonRows.map((row) => row.id));

  const seenHabitatIds = new Set<string>();
  const idMap = new Map<string, string>();
  const habitats: PreparedImport["habitats"] = [];
  habitatsIn.forEach((item, index) => {
    if (!item || typeof item !== "object") {
      errors.push(`Habitat ${index + 1} is not an object.`);
      return;
    }
    const row = item as Record<string, unknown>;
    const originalId = cleanId(row.id) ?? `row-${index + 1}`;
    if (seenHabitatIds.has(originalId)) {
      errors.push(`Habitat id "${originalId}" is duplicated.`);
      return;
    }
    seenHabitatIds.add(originalId);
    const name = typeof row.name === "string" ? row.name.trim() : "";
    if (!name) errors.push(`Habitat ${index + 1} needs a name.`);
    if (name.length > 80) errors.push(`Habitat "${name.slice(0, 40)}" has a name longer than 80 characters.`);
    const description = typeof row.description === "string" ? row.description.trim() : "";
    if (description.length > 2000) errors.push(`Habitat "${name || index + 1}" has a description longer than 2000 characters.`);
    const locationId = cleanId(row.locationId);
    if (locationId && !locationIds.has(locationId)) {
      errors.push(`Habitat "${name || originalId}" uses an unknown location.`);
    }
    const createdAt = iso(row.createdAt);
    const updatedAt = iso(row.updatedAt);
    const id = crypto.randomUUID();
    idMap.set(originalId, id);
    habitats.push({
      id,
      name: name.slice(0, 80),
      description: description.slice(0, 2000),
      locationId,
      createdAt,
      updatedAt,
    });
  });

  const seenPokemon = new Set<string>();
  const assignments: PreparedImport["assignments"] = [];
  assignmentsIn.forEach((item, index) => {
    if (!item || typeof item !== "object") {
      errors.push(`Assignment ${index + 1} is not an object.`);
      return;
    }
    const row = item as Record<string, unknown>;
    const pokemonId = cleanId(row.pokemonId);
    if (!pokemonId || !pokemonIds.has(pokemonId)) {
      errors.push(`Assignment ${index + 1} refers to an unknown Pokémon.`);
      return;
    }
    if (seenPokemon.has(pokemonId)) {
      errors.push(`Pokémon "${pokemonId}" is assigned more than once in the backup.`);
      return;
    }
    seenPokemon.add(pokemonId);
    const rawHabitat = cleanId(row.habitatId);
    let habitatId: string | null = null;
    if (rawHabitat) {
      const mapped = idMap.get(rawHabitat);
      if (!mapped) {
        errors.push(`Assignment for "${pokemonId}" refers to a habitat that is not in the backup.`);
      } else {
        habitatId = mapped;
      }
    }
    const locationId = cleanId(row.locationId);
    if (locationId && !locationIds.has(locationId)) {
      errors.push(`Assignment for "${pokemonId}" uses an unknown location.`);
    }
    if (habitatId || locationId) {
      assignments.push({ pokemonId, habitatId, locationId });
    }
  });

  if (errors.length) return { ok: false, errors: errors.slice(0, 20) };
  return { ok: true, prepared: { habitats, assignments } };
}

export const importBackup = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => input)
  .handler(async ({ context, data }) => {
    const body = (data ?? {}) as { payload?: unknown; commit?: unknown };
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await ensureWorld(sql);
    const prepared = await prepareImport(sql, body.payload);
    if (!prepared.ok) return prepared;
    const summary = {
      habitats: prepared.prepared.habitats.length,
      assignments: prepared.prepared.assignments.length,
    };
    if (!body.commit) return { ok: true as const, commit: false as const, ...summary };
    const habitatsJson = JSON.stringify(
      prepared.prepared.habitats.map((habitat) => ({
        id: habitat.id,
        name: habitat.name,
        description: habitat.description,
        location_id: habitat.locationId,
        created_at: habitat.createdAt,
        updated_at: habitat.updatedAt,
      })),
    );
    const assignmentsJson = JSON.stringify(
      prepared.prepared.assignments.map((assignment) => ({
        pokemon_id: assignment.pokemonId,
        habitat_id: assignment.habitatId,
        location_id: assignment.locationId,
      })),
    );
    await sql`select replace_user_pokopia(${context.userId}, ${habitatsJson}::jsonb, ${assignmentsJson}::jsonb)`;
    return { ok: true as const, commit: true as const, ...summary };
  });

export const exportBackup = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<BackupFile> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const world = await readWorld(sql, context.userId);
    const nameById = new Map(world.pokemon.map((pokemon) => [pokemon.id, pokemon.name]));
    return {
      format: FORMAT,
      formatVersion: 1,
      exportedAt: new Date().toISOString(),
      catalogueVersion: world.catalogue.version,
      databaseVersion: DATABASE_VERSION,
      locations: world.locations.map((location) => ({ id: location.id, name: location.name })),
      habitats: world.habitats,
      assignments: world.pokemon
        .filter((pokemon) => pokemon.habitatId || pokemon.locationId)
        .map((pokemon) => ({
          pokemonId: pokemon.id,
          pokemonName: nameById.get(pokemon.id),
          habitatId: pokemon.habitatId,
          locationId: pokemon.locationId,
        })),
    };
  });

function csvCell(value: string) {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export const exportCsv = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const world = await readWorld(sql, context.userId);
    const habitats = new Map(world.habitats.map((habitat) => [habitat.id, habitat]));
    const locations = new Map(world.locations.map((location) => [location.id, location.name]));
    const header = [
      "Pokemon ID",
      "Name",
      "Pokedex Number",
      "Habitat",
      "Habitat Description",
      "Habitat Location",
      "Pokemon Location",
    ];
    const lines = [header.join(",")];
    for (const pokemon of world.pokemon) {
      const habitat = pokemon.habitatId ? habitats.get(pokemon.habitatId) : undefined;
      const row = [
        pokemon.id,
        pokemon.name,
        pokemon.pokedexNumber == null ? "" : String(pokemon.pokedexNumber),
        habitat?.name ?? "",
        habitat?.description ?? "",
        habitat?.locationId ? (locations.get(habitat.locationId) ?? "") : "",
        pokemon.locationId ? (locations.get(pokemon.locationId) ?? "") : "",
      ];
      lines.push(row.map(csvCell).join(","));
    }
    return {
      filename: "pokopia-pokemon.csv",
      csv: `\uFEFF${lines.join("\n")}`,
    };
  });
