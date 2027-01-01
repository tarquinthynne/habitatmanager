import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as DataGate } from "./data-gate-K9Zgzabm.mjs";
import { n as PageHeader } from "./shell-COTCC-N5.mjs";
import { t as Sprite } from "./sprite-Bj46aG1j.mjs";
import { r as EmptyState } from "./ui-Dt5fPoQ6.mjs";
import { c as useCopy, r as Route$2 } from "./router-DZcdNTIv.mjs";
import { r as emptyPokemonSearch } from "./types-dVK9fIrd.mjs";
import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/locations._locationId-CR2dPmPM.js
var import_jsx_runtime = require_jsx_runtime();
function LocationDetailPage() {
	const { locationId } = Route$2.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataGate, { children: (world) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationDetail, {
		world,
		locationId
	}) });
}
function LocationDetail({ world, locationId }) {
	const copy = useCopy();
	const { m } = copy;
	const location = world.locations.find((item) => item.id === locationId);
	if (!location) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: m.locations.notFoundTitle,
		body: m.locations.notFoundBody
	});
	const pokemon = world.pokemon.filter((item) => item.locationId === location.id);
	const habitats = world.habitats.filter((item) => item.locationId === location.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: copy.place(location.id, location.name),
			description: m.locations.detailDescription,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/locations",
				className: "inline-flex h-11 items-center text-sm font-semibold text-moss",
				children: m.common.allLocations
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-5 flex flex-wrap gap-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				search: {
					...emptyPokemonSearch,
					location: location.id
				},
				className: "inline-flex h-11 items-center rounded-md bg-moss px-4 text-sm font-semibold text-card",
				children: m.locations.filterList
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl bg-card p-5 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl",
					children: m.locations.pokemonHeading(pokemon.length)
				}), pokemon.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: m.locations.nonePokemon
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 max-h-[32rem] divide-y divide-line overflow-y-auto",
					children: pokemon.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprite, {
							src: item.imageUrl,
							name: item.name,
							className: "h-10 w-10"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/pokemon/$pokemonId",
							params: { pokemonId: item.id },
							className: "font-semibold",
							children: item.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: copy.dex(item.pokedexNumber)
						})] })]
					}, item.id))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl bg-card p-5 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl",
					children: m.locations.habitatsHeading(habitats.length)
				}), habitats.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: m.locations.noneHabitats
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 divide-y divide-line",
					children: habitats.map((habitat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/habitats/$habitatId",
							params: { habitatId: habitat.id },
							className: "font-semibold",
							children: habitat.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: habitat.description || m.common.noDescription
						})]
					}, habitat.id))
				})]
			})]
		})
	] });
}
export { LocationDetailPage as component };
