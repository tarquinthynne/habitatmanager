import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-B71ViyoZ.mjs";
import { t as LOCATIONS } from "./types-dVK9fIrd.mjs";
// node_modules/.nitro/vite/services/ssr/assets/server-DjO9QDZV.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var DATABASE_VERSION = "schema-1";
var FORMAT = "pokopia-habitat-manager";
var cataloguePromise = null;
var ensuredVersion = null;
function loadCatalogue() {
	cataloguePromise ??= import("./catalogue-rZqQ8vNU.mjs").then((mod) => {
		return "default" in mod ? mod.default : mod;
	});
	return cataloguePromise;
}
function iso(value) {
	if (value instanceof Date) return value.toISOString();
	if (typeof value === "string" && value) {
		const d = new Date(value);
		if (!Number.isNaN(d.getTime())) return d.toISOString();
	}
	return (/* @__PURE__ */ new Date()).toISOString();
}
function cleanText(value, max) {
	if (typeof value !== "string") return "";
	return value.trim().slice(0, max);
}
function cleanId(value) {
	if (typeof value !== "string") return null;
	const trimmed = value.trim();
	return trimmed ? trimmed : null;
}
async function ensureWorld(sql) {
	const catalogue = await loadCatalogue();
	if (ensuredVersion === catalogue.version) return catalogue;
	const locationValues = LOCATIONS.map((location, index) => ({
		id: location.id,
		name: location.name,
		sort_order: index + 1
	}));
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
	await sql`
    insert into pokemon (id, name, pokedex_number, source_category, image_url, sort_index)
    select id, name, pokedex_number, source_category, image_url, sort_index
    from jsonb_to_recordset(${JSON.stringify(catalogue.pokemon.map((pokemon) => ({
		id: pokemon.id,
		name: pokemon.name,
		pokedex_number: pokemon.pokedexNumber,
		source_category: pokemon.sourceCategory,
		image_url: pokemon.imageUrl,
		sort_index: pokemon.sortIndex
	})))}::jsonb) as x(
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
async function readWorld(sql, userId) {
	const catalogue = await ensureWorld(sql);
	const [pokemonRows, habitatRows, locationRows] = await Promise.all([
		sql`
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
		sql`
      select id, name, description, location_id, created_at, updated_at
      from habitats
      where user_id = ${userId}
      order by created_at asc, name asc
    `,
		sql`
      select id, name, is_predefined, sort_order
      from locations
      order by sort_order asc
    `
	]);
	const pokemon = pokemonRows.map((row) => ({
		id: row.id,
		name: row.name,
		pokedexNumber: row.pokedex_number,
		sourceCategory: row.source_category,
		imageUrl: row.image_url,
		sortIndex: row.sort_index,
		habitatId: row.habitat_id,
		locationId: row.location_id
	}));
	const habitats = habitatRows.map((row) => ({
		id: row.id,
		name: row.name,
		description: row.description,
		locationId: row.location_id,
		createdAt: iso(row.created_at),
		updatedAt: iso(row.updated_at)
	}));
	const locations = locationRows.map((row) => ({
		id: row.id,
		name: row.name,
		isPredefined: Boolean(row.is_predefined),
		sortOrder: row.sort_order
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
			note: catalogue.note
		},
		locations,
		habitats,
		pokemon,
		stats: {
			totalPokemon: pokemon.length,
			withHabitat,
			withoutHabitat: pokemon.length - withHabitat,
			withLocation,
			totalHabitats: habitats.length
		}
	};
}
async function assertPokemon(sql, pokemonId) {
	if (!(await sql`select id from pokemon where id = ${pokemonId}`).length) throw new Error("That Pokémon is not in the catalogue.");
}
async function assertHabitat(sql, userId, habitatId) {
	if (!habitatId) return;
	if (!(await sql`
    select id from habitats where id = ${habitatId} and user_id = ${userId}
  `).length) throw new Error("That habitat does not exist in your database.");
}
async function assertLocation(sql, locationId) {
	if (!locationId) return;
	if (!(await sql`select id from locations where id = ${locationId}`).length) throw new Error("That location is not available.");
}
function readHabitatInput(input) {
	const body = input ?? {};
	const name = cleanText(body.name, 80);
	if (!name) throw new Error("Enter a habitat name.");
	return {
		name,
		description: cleanText(body.description, 2e3),
		locationId: cleanId(body.locationId)
	};
}
var fetchWorld_createServerFn_handler = createServerRpc({
	id: "5fa4c5fe536776655d343dbfc97b7d51d70cbcccb912281a3f431596175f47c7",
	name: "fetchWorld",
	filename: "src/lib/pokopia/server.ts"
}, (opts) => fetchWorld.__executeServer(opts));
var fetchWorld = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(fetchWorld_createServerFn_handler, async ({ context }) => {
	const { getSql } = await import("./db-Bj7mbSH2.mjs").then((n) => n.t).then((n) => n.t);
	return readWorld(await getSql(), context.userId);
});
var createHabitat_createServerFn_handler = createServerRpc({
	id: "2f584914b6d7bb481131df9bb58384a033dd9a630c4867add320cc2e96da3cda",
	name: "createHabitat",
	filename: "src/lib/pokopia/server.ts"
}, (opts) => createHabitat.__executeServer(opts));
var createHabitat = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createHabitat_createServerFn_handler, async ({ context, data }) => {
	const input = readHabitatInput(data);
	const { getSql } = await import("./db-Bj7mbSH2.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	await ensureWorld(sql);
	await assertLocation(sql, input.locationId);
	const row = (await sql`
      insert into habitats (id, user_id, name, description, location_id)
      values (${crypto.randomUUID()}, ${context.userId}, ${input.name}, ${input.description}, ${input.locationId})
      returning id, name, description, location_id, created_at, updated_at
    `)[0];
	if (!row) throw new Error("The habitat could not be created.");
	return {
		id: row.id,
		name: row.name,
		description: row.description,
		locationId: row.location_id,
		createdAt: iso(row.created_at),
		updatedAt: iso(row.updated_at)
	};
});
var updateHabitat_createServerFn_handler = createServerRpc({
	id: "62d553e58c2b65a990200658e07def6d7b14e3f7e84ac0b81688e3e49baa7486",
	name: "updateHabitat",
	filename: "src/lib/pokopia/server.ts"
}, (opts) => updateHabitat.__executeServer(opts));
var updateHabitat = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(updateHabitat_createServerFn_handler, async ({ context, data }) => {
	const id = cleanId((data ?? {}).id);
	if (!id) throw new Error("Missing habitat.");
	const input = readHabitatInput(data);
	const { getSql } = await import("./db-Bj7mbSH2.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	await ensureWorld(sql);
	await assertLocation(sql, input.locationId);
	if (!(await sql`
      update habitats
      set name = ${input.name},
          description = ${input.description},
          location_id = ${input.locationId},
          updated_at = now()
      where id = ${id} and user_id = ${context.userId}
      returning id
    `).length) throw new Error("That habitat does not exist in your database.");
	return { id };
});
var deleteHabitat_createServerFn_handler = createServerRpc({
	id: "ca77ec4587bb52572c2e061eb9551651129d2c2b036319374989b5a164f38d19",
	name: "deleteHabitat",
	filename: "src/lib/pokopia/server.ts"
}, (opts) => deleteHabitat.__executeServer(opts));
var deleteHabitat = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(deleteHabitat_createServerFn_handler, async ({ context, data }) => {
	const id = cleanId(data?.id);
	if (!id) throw new Error("Missing habitat.");
	const { getSql } = await import("./db-Bj7mbSH2.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	await ensureWorld(sql);
	if (!(await sql`
      delete from habitats
      where id = ${id} and user_id = ${context.userId}
      returning id
    `).length) throw new Error("That habitat does not exist in your database.");
	await sql`
      delete from assignments
      where user_id = ${context.userId}
        and habitat_id is null
        and location_id is null
    `;
	return { id };
});
function readAssignment(input) {
	const body = input ?? {};
	const pokemonId = cleanId(body.pokemonId);
	if (!pokemonId) throw new Error("Missing Pokémon.");
	return {
		pokemonId,
		habitatId: cleanId(body.habitatId),
		locationId: cleanId(body.locationId)
	};
}
async function writeAssignment(sql, userId, input) {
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
var saveAssignment_createServerFn_handler = createServerRpc({
	id: "b85fd593730240e4d55f24602df5357868abd241355e16f39b40becc9335a9fb",
	name: "saveAssignment",
	filename: "src/lib/pokopia/server.ts"
}, (opts) => saveAssignment.__executeServer(opts));
var saveAssignment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(saveAssignment_createServerFn_handler, async ({ context, data }) => {
	const input = readAssignment(data);
	const { getSql } = await import("./db-Bj7mbSH2.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	await ensureWorld(sql);
	await writeAssignment(sql, context.userId, input);
	return { ok: true };
});
var assignPokemonToHabitat_createServerFn_handler = createServerRpc({
	id: "678ddea7ed835574f3d3e9ea5c75749d7e385c3575b7b0407ac5a60c83670761",
	name: "assignPokemonToHabitat",
	filename: "src/lib/pokopia/server.ts"
}, (opts) => assignPokemonToHabitat.__executeServer(opts));
var assignPokemonToHabitat = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(assignPokemonToHabitat_createServerFn_handler, async ({ context, data }) => {
	const body = data ?? {};
	const habitatId = cleanId(body.habitatId);
	if (!habitatId) throw new Error("Missing habitat.");
	const ids = Array.isArray(body.pokemonIds) ? [...new Set(body.pokemonIds.map(cleanId).filter((id) => Boolean(id)))] : [];
	if (!ids.length) throw new Error("Select at least one Pokémon.");
	if (ids.length > 400) throw new Error("Too many Pokémon were selected at once.");
	const { getSql } = await import("./db-Bj7mbSH2.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	await ensureWorld(sql);
	await assertHabitat(sql, context.userId, habitatId);
	const idJson = JSON.stringify(ids);
	const known = await sql`
      select p.id, a.habitat_id
      from pokemon p
      left join assignments a
        on a.pokemon_id = p.id and a.user_id = ${context.userId}
      where p.id in (select value from jsonb_array_elements_text(${idJson}::jsonb))
    `;
	const knownIds = new Set(known.map((row) => row.id));
	if (ids.filter((id) => !knownIds.has(id)).length) throw new Error("One or more selected Pokémon are not in the catalogue.");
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
	return {
		assigned: free.length,
		skipped
	};
});
async function prepareImport(sql, payload) {
	const errors = [];
	if (!payload || typeof payload !== "object") return {
		ok: false,
		errors: ["The file is not a JSON object."]
	};
	const body = payload;
	if (body.format !== FORMAT) errors.push("This file is not a Pokopia Habitat Manager backup.");
	if (body.formatVersion !== 1) errors.push("Unsupported backup version. Export a new file from this app.");
	if (!Array.isArray(body.habitats)) errors.push("The backup is missing a habitats list.");
	if (!Array.isArray(body.assignments)) errors.push("The backup is missing an assignments list.");
	if (errors.length) return {
		ok: false,
		errors
	};
	const habitatsIn = body.habitats;
	const assignmentsIn = body.assignments;
	if (habitatsIn.length > 2e3) errors.push("The backup has too many habitats.");
	if (assignmentsIn.length > 2e3) errors.push("The backup has too many assignments.");
	const locationRows = await sql`select id from locations`;
	const pokemonRows = await sql`select id from pokemon`;
	const locationIds = new Set(locationRows.map((row) => row.id));
	const pokemonIds = new Set(pokemonRows.map((row) => row.id));
	const seenHabitatIds = /* @__PURE__ */ new Set();
	const idMap = /* @__PURE__ */ new Map();
	const habitats = [];
	habitatsIn.forEach((item, index) => {
		if (!item || typeof item !== "object") {
			errors.push(`Habitat ${index + 1} is not an object.`);
			return;
		}
		const row = item;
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
		if (description.length > 2e3) errors.push(`Habitat "${name || index + 1}" has a description longer than 2000 characters.`);
		const locationId = cleanId(row.locationId);
		if (locationId && !locationIds.has(locationId)) errors.push(`Habitat "${name || originalId}" uses an unknown location.`);
		const createdAt = iso(row.createdAt);
		const updatedAt = iso(row.updatedAt);
		const id = crypto.randomUUID();
		idMap.set(originalId, id);
		habitats.push({
			id,
			name: name.slice(0, 80),
			description: description.slice(0, 2e3),
			locationId,
			createdAt,
			updatedAt
		});
	});
	const seenPokemon = /* @__PURE__ */ new Set();
	const assignments = [];
	assignmentsIn.forEach((item, index) => {
		if (!item || typeof item !== "object") {
			errors.push(`Assignment ${index + 1} is not an object.`);
			return;
		}
		const row = item;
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
		let habitatId = null;
		if (rawHabitat) {
			const mapped = idMap.get(rawHabitat);
			if (!mapped) errors.push(`Assignment for "${pokemonId}" refers to a habitat that is not in the backup.`);
			else habitatId = mapped;
		}
		const locationId = cleanId(row.locationId);
		if (locationId && !locationIds.has(locationId)) errors.push(`Assignment for "${pokemonId}" uses an unknown location.`);
		if (habitatId || locationId) assignments.push({
			pokemonId,
			habitatId,
			locationId
		});
	});
	if (errors.length) return {
		ok: false,
		errors: errors.slice(0, 20)
	};
	return {
		ok: true,
		prepared: {
			habitats,
			assignments
		}
	};
}
var importBackup_createServerFn_handler = createServerRpc({
	id: "1e86195a0348daee32263735f32e55533b491021e743ee01b5efc7e9878efa5f",
	name: "importBackup",
	filename: "src/lib/pokopia/server.ts"
}, (opts) => importBackup.__executeServer(opts));
var importBackup = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(importBackup_createServerFn_handler, async ({ context, data }) => {
	const body = data ?? {};
	const { getSql } = await import("./db-Bj7mbSH2.mjs").then((n) => n.t).then((n) => n.t);
	const sql = await getSql();
	await ensureWorld(sql);
	const prepared = await prepareImport(sql, body.payload);
	if (!prepared.ok) return prepared;
	const summary = {
		habitats: prepared.prepared.habitats.length,
		assignments: prepared.prepared.assignments.length
	};
	if (!body.commit) return {
		ok: true,
		commit: false,
		...summary
	};
	const habitatsJson = JSON.stringify(prepared.prepared.habitats.map((habitat) => ({
		id: habitat.id,
		name: habitat.name,
		description: habitat.description,
		location_id: habitat.locationId,
		created_at: habitat.createdAt,
		updated_at: habitat.updatedAt
	})));
	const assignmentsJson = JSON.stringify(prepared.prepared.assignments.map((assignment) => ({
		pokemon_id: assignment.pokemonId,
		habitat_id: assignment.habitatId,
		location_id: assignment.locationId
	})));
	await sql`select replace_user_pokopia(${context.userId}, ${habitatsJson}::jsonb, ${assignmentsJson}::jsonb)`;
	return {
		ok: true,
		commit: true,
		...summary
	};
});
var exportBackup_createServerFn_handler = createServerRpc({
	id: "b1ec94d6d14d0f3cd05e48877516ca75ca5408acefe35011f38dd441dafa0747",
	name: "exportBackup",
	filename: "src/lib/pokopia/server.ts"
}, (opts) => exportBackup.__executeServer(opts));
var exportBackup = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(exportBackup_createServerFn_handler, async ({ context }) => {
	const { getSql } = await import("./db-Bj7mbSH2.mjs").then((n) => n.t).then((n) => n.t);
	const world = await readWorld(await getSql(), context.userId);
	const nameById = new Map(world.pokemon.map((pokemon) => [pokemon.id, pokemon.name]));
	return {
		format: FORMAT,
		formatVersion: 1,
		exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
		catalogueVersion: world.catalogue.version,
		databaseVersion: DATABASE_VERSION,
		locations: world.locations.map((location) => ({
			id: location.id,
			name: location.name
		})),
		habitats: world.habitats,
		assignments: world.pokemon.filter((pokemon) => pokemon.habitatId || pokemon.locationId).map((pokemon) => ({
			pokemonId: pokemon.id,
			pokemonName: nameById.get(pokemon.id),
			habitatId: pokemon.habitatId,
			locationId: pokemon.locationId
		}))
	};
});
function csvCell(value) {
	if (/[",\n]/.test(value)) return `"${value.replace(/"/g, "\"\"")}"`;
	return value;
}
var exportCsv_createServerFn_handler = createServerRpc({
	id: "60fde97e9dd42e397174c17c65429b21b15e1407b24ad20bb8549de2ff253674",
	name: "exportCsv",
	filename: "src/lib/pokopia/server.ts"
}, (opts) => exportCsv.__executeServer(opts));
var exportCsv = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(exportCsv_createServerFn_handler, async ({ context }) => {
	const { getSql } = await import("./db-Bj7mbSH2.mjs").then((n) => n.t).then((n) => n.t);
	const world = await readWorld(await getSql(), context.userId);
	const habitats = new Map(world.habitats.map((habitat) => [habitat.id, habitat]));
	const locations = new Map(world.locations.map((location) => [location.id, location.name]));
	const lines = [[
		"Pokemon ID",
		"Name",
		"Pokedex Number",
		"Habitat",
		"Habitat Description",
		"Habitat Location",
		"Pokemon Location"
	].join(",")];
	for (const pokemon of world.pokemon) {
		const habitat = pokemon.habitatId ? habitats.get(pokemon.habitatId) : void 0;
		const row = [
			pokemon.id,
			pokemon.name,
			pokemon.pokedexNumber == null ? "" : String(pokemon.pokedexNumber),
			habitat?.name ?? "",
			habitat?.description ?? "",
			habitat?.locationId ? locations.get(habitat.locationId) ?? "" : "",
			pokemon.locationId ? locations.get(pokemon.locationId) ?? "" : ""
		];
		lines.push(row.map(csvCell).join(","));
	}
	return {
		filename: "pokopia-pokemon.csv",
		csv: `\uFEFF${lines.join("\n")}`
	};
});
export { assignPokemonToHabitat_createServerFn_handler, createHabitat_createServerFn_handler, deleteHabitat_createServerFn_handler, exportBackup_createServerFn_handler, exportCsv_createServerFn_handler, fetchWorld_createServerFn_handler, importBackup_createServerFn_handler, saveAssignment_createServerFn_handler, updateHabitat_createServerFn_handler };
