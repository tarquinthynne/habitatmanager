import { o as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as AssignmentEditor } from "./assignment-editor-3s-7ztOV.mjs";
import { t as DataGate } from "./data-gate-K9Zgzabm.mjs";
import { n as PageHeader } from "./shell-COTCC-N5.mjs";
import { t as MoveNote } from "./status-K-ZSrVbB.mjs";
import { o as Modal, s as Pagination } from "./ui-Dt5fPoQ6.mjs";
import { c as useCopy, f as needsMove } from "./router-DZcdNTIv.mjs";
// node_modules/.nitro/vite/services/ssr/assets/assignments-BIZVzYC_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AssignmentsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataGate, { children: (world) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssignmentsBody, { world }) });
}
function AssignmentsBody({ world }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const [page, setPage] = (0, import_react.useState)(1);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const rows = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return world.pokemon.filter((pokemon) => !q || pokemon.name.toLowerCase().includes(q));
	}, [world.pokemon, query]);
	const pages = Math.max(1, Math.ceil(rows.length / 40));
	const safePage = Math.min(page, pages);
	const slice = rows.slice((safePage - 1) * 40, safePage * 40);
	const current = editing ? world.pokemon.find((pokemon) => pokemon.id === editing.id) ?? editing : null;
	const copy = useCopy();
	const { m } = copy;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: m.assignments.title,
			description: m.assignments.description
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mb-4 block text-sm font-medium",
			children: [m.list.searchLabel, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "control mt-1.5",
				value: query,
				placeholder: m.assignments.searchPlaceholder,
				onChange: (event) => {
					setQuery(event.target.value);
					setPage(1);
				}
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto rounded-xl bg-card shadow-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[640px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "border-b border-line text-xs font-semibold text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: m.common.pokemon
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: m.common.habitat
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: m.common.location
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-4 py-3 font-semibold",
							children: m.common.action
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: slice.map((pokemon) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-line last:border-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-3 font-semibold",
							children: [pokemon.name, needsMove(pokemon.habitatId, pokemon.locationId, world.habitats) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoveNote, {}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: copy.habitat(world.habitats, pokemon.habitatId)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: copy.location(world.locations, pokemon.locationId)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 font-semibold text-moss",
								onClick: () => setEditing(pokemon),
								children: m.common.edit
							})
						})
					]
				}, pokemon.id)) })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pagination, {
				page: safePage,
				pages,
				total: rows.length,
				pageSize: 40,
				onPage: setPage
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			open: Boolean(current),
			onOpenChange: (open) => {
				if (!open) setEditing(null);
			},
			title: m.assignments.modalTitle,
			description: m.assignments.modalBody,
			children: current ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssignmentEditor, {
				pokemon: current,
				habitats: world.habitats,
				locations: world.locations,
				onCancel: () => setEditing(null),
				onSaved: () => setEditing(null)
			}, `${current.id}-${current.habitatId ?? ""}-${current.locationId ?? ""}`) : null
		})
	] });
}
export { AssignmentsPage as component };
