import { o as __toESM } from "../_runtime.mjs";
import { f as useRouterState, h as Outlet, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as deleteHabitat, r as createHabitat, t as DataGate, u as useRefreshWorld } from "./data-gate-K9Zgzabm.mjs";
import { n as PageHeader } from "./shell-COTCC-N5.mjs";
import { a as Field, i as ErrorNote, n as ConfirmDialog, o as Modal, r as EmptyState, t as Button } from "./ui-Dt5fPoQ6.mjs";
import { c as useCopy } from "./router-DZcdNTIv.mjs";
// node_modules/.nitro/vite/services/ssr/assets/habitats-BlKiTlfR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HabitatsPage() {
	const path = useRouterState({ select: (state) => state.location.pathname });
	if (path.startsWith("/habitats/") && path.length > 10) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataGate, { children: (world) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HabitatsBody, { world }) });
}
function HabitatsBody({ world }) {
	const refresh = useRefreshWorld();
	const [creating, setCreating] = (0, import_react.useState)(false);
	const [pendingDelete, setPendingDelete] = (0, import_react.useState)(null);
	const [deleting, setDeleting] = (0, import_react.useState)(false);
	const copy = useCopy();
	const { m } = copy;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: m.habitats.title,
			description: m.habitats.description,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				onClick: () => setCreating(true),
				children: m.habitats.create
			})
		}),
		world.habitats.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: m.habitats.emptyTitle,
			body: m.habitats.emptyBody
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3",
			children: world.habitats.map((habitat) => {
				const count = world.pokemon.filter((pokemon) => pokemon.habitatId === habitat.id).length;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-xl bg-card p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl",
									children: habitat.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm leading-relaxed text-muted",
									children: habitat.description || m.common.noDescriptionYet
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-moss",
								children: m.habitats.count(count)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 grid gap-2 text-sm sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: m.common.gameLocation
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: copy.location(world.locations, habitat.locationId) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: m.common.created
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: copy.when(habitat.createdAt) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: m.common.lastModified
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: copy.when(habitat.updatedAt) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: m.habitats.habitatId
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "truncate font-mono text-xs",
									children: habitat.id
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/habitats/$habitatId",
								params: { habitatId: habitat.id },
								className: "inline-flex h-11 items-center rounded-md bg-moss px-4 text-sm font-semibold text-card",
								children: m.common.open
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "danger",
								onClick: () => setPendingDelete(habitat),
								children: m.common.delete
							})]
						})
					]
				}, habitat.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateHabitatDialog, {
			open: creating,
			locations: world.locations,
			onOpenChange: setCreating,
			onCreated: refresh
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: Boolean(pendingDelete),
			onOpenChange: (open) => {
				if (!open) setPendingDelete(null);
			},
			title: pendingDelete ? m.habitats.deleteTitle(pendingDelete.name) : m.habitats.deleteFallback,
			confirmLabel: m.habitats.deleteConfirm,
			pending: deleting,
			body: pendingDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeleteCopy, {
				habitat: pendingDelete,
				count: world.pokemon.filter((pokemon) => pokemon.habitatId === pendingDelete.id).length
			}) : "",
			onConfirm: async () => {
				if (!pendingDelete) return;
				setDeleting(true);
				try {
					await deleteHabitat({ data: { id: pendingDelete.id } });
					await refresh();
					toast.success(m.habitats.deleted(pendingDelete.name));
					setPendingDelete(null);
				} catch (error) {
					toast.error(copy.error(error, m.habitats.deleteFailed));
				} finally {
					setDeleting(false);
				}
			}
		})
	] });
}
function DeleteCopy({ habitat, count }) {
	const { m } = useCopy();
	if (count === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: m.habitats.deleteEmpty(habitat.name) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: m.habitats.deleteSome(habitat.name, count) });
}
function CreateHabitatDialog({ open, onOpenChange, locations, onCreated }) {
	const [name, setName] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [locationId, setLocationId] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	const copy = useCopy();
	const { m } = copy;
	async function save() {
		setError(null);
		if (!name.trim()) {
			setError(m.common.enterHabitatName);
			return;
		}
		setPending(true);
		try {
			await createHabitat({ data: {
				name,
				description,
				locationId: locationId || null
			} });
			await onCreated();
			toast.success(m.habitats.created(name.trim()));
			setName("");
			setDescription("");
			setLocationId("");
			onOpenChange(false);
		} catch (err) {
			setError(copy.error(err, m.habitats.createFailed));
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open,
		onOpenChange,
		title: m.habitats.createTitle,
		description: m.habitats.createBody,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorNote, { children: error }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: m.common.name,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "control",
						value: name,
						maxLength: 80,
						onChange: (event) => setName(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: m.common.description,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: "control min-h-28",
						value: description,
						maxLength: 2e3,
						onChange: (event) => setDescription(event.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: m.common.gameLocation,
					hint: m.habitats.locationHint,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "control",
						value: locationId,
						onChange: (event) => setLocationId(event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: m.common.noLocation
						}), locations.map((location) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: location.id,
							children: copy.place(location.id, location.name)
						}, location.id))]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						onClick: save,
						disabled: pending,
						children: pending ? m.common.saving : m.habitats.save
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "secondary",
						onClick: () => onOpenChange(false),
						children: m.common.cancel
					})]
				})
			]
		})
	});
}
export { HabitatsPage as component };
