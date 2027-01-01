import { f as useRouterState, h as Outlet, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as DataGate } from "./data-gate-K9Zgzabm.mjs";
import { n as PageHeader } from "./shell-COTCC-N5.mjs";
import { c as useCopy } from "./router-DZcdNTIv.mjs";
import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/locations-CwkVyW-j.js
var import_jsx_runtime = require_jsx_runtime();
function LocationsPage() {
	const path = useRouterState({ select: (state) => state.location.pathname });
	if (path.startsWith("/locations/") && path.length > 11) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataGate, { children: (world) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationsBody, { world }) });
}
function LocationsBody({ world }) {
	const { m, place } = useCopy();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: m.locations.title,
		description: m.locations.description
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-3 sm:grid-cols-2",
		children: world.locations.map((location) => {
			const pokemonCount = world.pokemon.filter((pokemon) => pokemon.locationId === location.id).length;
			const habitatCount = world.habitats.filter((habitat) => habitat.locationId === location.id).length;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-xl bg-card p-5 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: place(location.id, location.name)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs font-semibold text-moss",
						children: m.locations.predefined
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-4 grid grid-cols-2 gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: m.common.pokemon
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-display text-3xl tabular-nums",
							children: pokemonCount
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: m.nav.habitats
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-display text-3xl tabular-nums",
							children: habitatCount
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/locations/$locationId",
						params: { locationId: location.id },
						className: "mt-4 inline-flex h-11 items-center text-sm font-semibold text-moss",
						children: m.locations.view
					})
				]
			}, location.id);
		})
	})] });
}
export { LocationsPage as component };
