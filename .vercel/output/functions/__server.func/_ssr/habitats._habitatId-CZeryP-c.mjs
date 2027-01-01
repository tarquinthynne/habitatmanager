import { o as __toESM } from "../_runtime.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as saveAssignment, l as updateHabitat, n as assignPokemonToHabitat, t as DataGate, u as useRefreshWorld } from "./data-gate-K9Zgzabm.mjs";
import { n as PageHeader } from "./shell-COTCC-N5.mjs";
import { t as Sprite } from "./sprite-Bj46aG1j.mjs";
import { t as MoveNote } from "./status-K-ZSrVbB.mjs";
import { a as Field, i as ErrorNote, r as EmptyState, t as Button } from "./ui-Dt5fPoQ6.mjs";
import { c as useCopy, f as needsMove, i as Route$3 } from "./router-DZcdNTIv.mjs";
// node_modules/.nitro/vite/services/ssr/assets/habitats._habitatId-CZeryP-c.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HabitatDetailPage() {
	const { habitatId } = Route$3.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataGate, { children: (world) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HabitatDetail, {
		world,
		habitatId
	}, habitatId) });
}
function HabitatDetail({ world, habitatId }) {
	const habitat = world.habitats.find((item) => item.id === habitatId);
	const refresh = useRefreshWorld();
	const assigned = world.pokemon.filter((pokemon) => pokemon.habitatId === habitatId);
	const [name, setName] = (0, import_react.useState)(habitat?.name ?? "");
	const [description, setDescription] = (0, import_react.useState)(habitat?.description ?? "");
	const [locationId, setLocationId] = (0, import_react.useState)(habitat?.locationId ?? "");
	const [error, setError] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [assigning, setAssigning] = (0, import_react.useState)(false);
	const copy = useCopy();
	const { m } = copy;
	const available = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return world.pokemon.filter((pokemon) => !pokemon.habitatId && (!q || pokemon.name.toLowerCase().includes(q)));
	}, [world.pokemon, query]);
	if (!habitat) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: m.habitats.notFoundTitle,
		body: m.habitats.notFoundBody
	});
	const dirty = name !== habitat.name || description !== habitat.description || (locationId || null) !== habitat.locationId;
	async function saveHabitat() {
		setError(null);
		if (!name.trim()) {
			setError(m.common.enterHabitatName);
			return;
		}
		setSaving(true);
		try {
			await updateHabitat({ data: {
				id: habitatId,
				name,
				description,
				locationId: locationId || null
			} });
			await refresh();
			toast.success(m.habitats.updated);
		} catch (err) {
			setError(copy.error(err, m.habitats.updateFailed));
		} finally {
			setSaving(false);
		}
	}
	async function addSelected() {
		setAssigning(true);
		try {
			const result = await assignPokemonToHabitat({ data: {
				habitatId,
				pokemonIds: selected
			} });
			await refresh();
			setSelected([]);
			toast.success(result.skipped ? m.habitats.assignedSkipped(result.assigned, result.skipped) : m.habitats.assigned(result.assigned));
		} catch (err) {
			toast.error(copy.error(err, m.habitats.assignFailed));
		} finally {
			setAssigning(false);
		}
	}
	async function removePokemon(pokemonId, pokemonName, currentLocation) {
		try {
			await saveAssignment({ data: {
				pokemonId,
				habitatId: null,
				locationId: currentLocation
			} });
			await refresh();
			toast.success(m.habitats.removed(pokemonName, habitat?.name ?? ""));
		} catch (err) {
			toast.error(copy.error(err, m.habitats.removeFailed));
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: habitat.name,
			description: m.habitats.detailDescription,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/habitats",
				className: "inline-flex h-11 items-center text-sm font-semibold text-moss",
				children: m.common.allHabitats
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-xl bg-card p-5 shadow-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl",
				children: m.habitats.details
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-3",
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
						hint: m.habitats.locationEditHint,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "control",
							value: locationId ?? "",
							onChange: (event) => setLocationId(event.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: m.common.noLocation
							}), world.locations.map((location) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: location.id,
								children: copy.place(location.id, location.name)
							}, location.id))]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid gap-2 text-sm sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: m.habitats.assignedLabel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-semibold tabular-nums",
								children: assigned.length
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: m.common.created
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: copy.when(habitat.createdAt) })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: m.common.lastModified
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: copy.when(habitat.updatedAt) })] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: saveHabitat,
							disabled: saving || !dirty,
							children: saving ? m.common.saving : m.habitats.save
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							onClick: () => {
								setName(habitat.name);
								setDescription(habitat.description);
								setLocationId(habitat.locationId ?? "");
								setError(null);
								toast(m.common.habitatEditsDiscarded);
							},
							children: m.common.cancel
						})]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-5 rounded-xl bg-card p-5 shadow-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl",
				children: m.habitats.assignedTitle
			}), assigned.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: m.habitats.noneAssigned
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line",
				children: assigned.map((pokemon) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-3 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprite, {
							src: pokemon.imageUrl,
							name: pokemon.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pokemon/$pokemonId",
									params: { pokemonId: pokemon.id },
									className: "font-semibold",
									children: pokemon.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted",
									children: [
										copy.dex(pokemon.pokedexNumber),
										" · ",
										m.habitats.locationShort(copy.location(world.locations, pokemon.locationId))
									]
								}),
								needsMove(pokemon.habitatId, pokemon.locationId, world.habitats) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoveNote, {}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 px-2 text-sm font-semibold text-danger",
							onClick: () => removePokemon(pokemon.id, pokemon.name, pokemon.locationId),
							children: m.common.remove
						})
					]
				}, pokemon.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-5 rounded-xl bg-card p-5 shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl",
					children: m.habitats.addTitle
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: m.habitats.addBody
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 block text-sm font-medium",
					children: [m.common.search, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "control mt-1.5",
						value: query,
						onChange: (event) => setQuery(event.target.value),
						placeholder: m.habitats.searchUnassigned
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							onClick: () => setSelected(available.map((pokemon) => pokemon.id)),
							disabled: !available.length,
							children: m.habitats.selectShown
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							onClick: () => setSelected([]),
							disabled: !selected.length,
							children: m.habitats.clearSelection
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: addSelected,
							disabled: !selected.length || assigning,
							children: assigning ? m.habitats.assigning : m.habitats.assignSelected(selected.length)
						})
					]
				}),
				available.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: m.habitats.noneMatch
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 max-h-96 divide-y divide-line overflow-y-auto",
					children: available.map((pokemon) => {
						const checked = selected.includes(pokemon.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex min-h-11 items-center gap-3 py-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									className: "h-4 w-4 accent-moss",
									checked,
									onChange: () => setSelected((current) => checked ? current.filter((id) => id !== pokemon.id) : [...current, pokemon.id])
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprite, {
									src: pokemon.imageUrl,
									name: pokemon.name,
									className: "h-10 w-10"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-semibold",
										children: pokemon.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-muted",
										children: copy.dex(pokemon.pokedexNumber)
									})]
								})
							]
						}) }, pokemon.id);
					})
				})
			]
		})
	] });
}
export { HabitatDetailPage as component };
