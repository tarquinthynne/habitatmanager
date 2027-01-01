import { x as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AssignmentEditor } from "./assignment-editor-3s-7ztOV.mjs";
import { t as DataGate } from "./data-gate-K9Zgzabm.mjs";
import { n as PageHeader } from "./shell-COTCC-N5.mjs";
import { t as MoveNote } from "./status-K-ZSrVbB.mjs";
import { r as EmptyState } from "./ui-Dt5fPoQ6.mjs";
import { c as useCopy, f as needsMove, n as Route$1 } from "./router-DZcdNTIv.mjs";
import { r as emptyPokemonSearch } from "./types-dVK9fIrd.mjs";
import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/pokemon._pokemonId-CmubcZ4x.js
var import_jsx_runtime = require_jsx_runtime();
function PokemonDetailPage() {
	const { pokemonId } = Route$1.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataGate, { children: (world) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PokemonDetail, {
		world,
		pokemonId
	}) });
}
function PokemonDetail({ world, pokemonId }) {
	const navigate = useNavigate();
	const copy = useCopy();
	const { m } = copy;
	const pokemon = world.pokemon.find((item) => item.id === pokemonId);
	if (!pokemon) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: m.pokemon.notFoundTitle,
		body: m.pokemon.notFoundBody
	});
	const habitat = world.habitats.find((item) => item.id === pokemon.habitatId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: pokemon.name,
			description: m.pokemon.description,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				search: emptyPokemonSearch,
				className: "inline-flex h-11 items-center text-sm font-semibold text-moss",
				children: m.common.backToPokemon
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 rounded-xl bg-card p-5 text-sm shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: m.pokemon.currentHabitat(copy.habitat(world.habitats, pokemon.habitatId)) }),
				habitat?.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-muted",
					children: habitat.description
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1",
					children: m.pokemon.currentLocation(copy.location(world.locations, pokemon.locationId))
				}),
				needsMove(pokemon.habitatId, pokemon.locationId, world.habitats) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoveNote, {})
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-xl bg-card p-5 shadow-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssignmentEditor, {
				pokemon,
				habitats: world.habitats,
				locations: world.locations,
				onCancel: () => navigate({
					to: "/",
					search: emptyPokemonSearch
				})
			}, `${pokemon.id}-${pokemon.habitatId ?? ""}-${pokemon.locationId ?? ""}`)
		})
	] });
}
export { PokemonDetailPage as component };
