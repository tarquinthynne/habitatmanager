import { a as Route$8, c as useCopy, d as groupLabel, f as needsMove, o as parseSearch, p as sortPokemon, u as filterPokemon } from "./_ssr/router-DZcdNTIv.mjs";
import { x as useNavigate, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as DataGate } from "./_ssr/data-gate-K9Zgzabm.mjs";
import { a as cn, n as PageHeader } from "./_ssr/shell-COTCC-N5.mjs";
import { t as Sprite } from "./_ssr/sprite-Bj46aG1j.mjs";
import { n as StatusPill, t as MoveNote } from "./_ssr/status-K-ZSrVbB.mjs";
import { r as EmptyState, s as Pagination } from "./_ssr/ui-Dt5fPoQ6.mjs";
import { n as SORTS } from "./_ssr/types-dVK9fIrd.mjs";
import { _ as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/_app-BYxCE2js.js
var import_jsx_runtime = require_jsx_runtime();
function PokemonPage() {
	const search = Route$8.useSearch();
	const navigate = useNavigate();
	function update(patch) {
		navigate({
			to: "/",
			search: {
				...search,
				...patch,
				page: patch.page ?? 1
			}
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataGate, { children: (world) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PokemonBody, {
		world,
		search,
		update,
		reset: () => navigate({
			to: "/",
			search: parseSearch({})
		})
	}) });
}
function PokemonBody({ world, search, update, reset }) {
	const copy = useCopy();
	const { m } = copy;
	const filtered = sortPokemon(filterPokemon(world.pokemon, search), search.sort, world.habitats, world.locations);
	const pages = Math.max(1, Math.ceil(filtered.length / 40));
	const page = Math.min(search.page, pages);
	const slice = filtered.slice((page - 1) * 40, page * 40);
	let previousGroup = null;
	const locationLabels = {
		none: m.common.noLocationAssigned,
		unknown: m.common.unknownLocation
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: m.list.title,
			description: m.list.description
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: m.list.total,
					value: world.stats.totalPokemon
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: m.list.withHabitats,
					value: world.stats.withHabitat
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: m.list.withoutHabitats,
					value: world.stats.withoutHabitat
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: m.list.withLocations,
					value: world.stats.withLocation
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: m.list.habitatsCreated,
					value: world.stats.totalHabitats
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 space-y-3 rounded-xl bg-card p-4 shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm font-medium",
					children: [m.list.searchLabel, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "control mt-1.5",
						value: search.q,
						placeholder: m.list.searchPlaceholder,
						onChange: (event) => update({ q: event.target.value })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm font-medium",
					children: [m.list.sort, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: "control mt-1.5",
						value: search.sort,
						onChange: (event) => update({ sort: event.target.value }),
						children: SORTS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: key,
							children: m.list.sorts[key]
						}, key))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FilterRow, {
					label: m.list.habitatFilter,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: search.habitatStatus === "all",
							onClick: () => update({ habitatStatus: "all" }),
							children: m.list.allPokemon
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: search.habitatStatus === "with",
							onClick: () => update({ habitatStatus: "with" }),
							children: m.list.withHabitat
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: search.habitatStatus === "without",
							onClick: () => update({ habitatStatus: "without" }),
							children: m.list.withoutHabitat
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FilterRow, {
					label: m.list.locationStatus,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: search.locationStatus === "all",
							onClick: () => update({ locationStatus: "all" }),
							children: m.list.anyLocation
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: search.locationStatus === "with",
							onClick: () => update({ locationStatus: "with" }),
							children: m.list.withLocation
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							active: search.locationStatus === "without",
							onClick: () => update({ locationStatus: "without" }),
							children: m.list.withoutLocation
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-medium",
						children: [m.common.gameLocation, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "control mt-1.5",
							value: search.location,
							onChange: (event) => update({ location: event.target.value }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: m.common.allLocations
							}), world.locations.map((location) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: location.id,
								children: copy.place(location.id, location.name)
							}, location.id))]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm font-medium",
						children: [m.common.habitat, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "control mt-1.5",
							value: search.habitat,
							onChange: (event) => update({ habitat: event.target.value }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: m.common.allHabitats
							}), world.habitats.map((habitat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: habitat.id,
								children: habitat.name
							}, habitat.id))]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-sm font-semibold text-moss",
					onClick: reset,
					children: m.list.clear
				})
			]
		}),
		filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: m.list.emptyTitle,
			body: m.list.emptyBody
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-2",
			children: slice.map((pokemon) => {
				const group = groupLabel(pokemon, search.sort, world.locations, locationLabels, copy.place);
				const showGroup = Boolean(group && group !== previousGroup);
				previousGroup = group;
				const habitat = world.habitats.find((item) => item.id === pokemon.habitatId);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [showGroup ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "px-1 pt-3 pb-1 text-lg",
					children: group
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/pokemon/$pokemonId",
					params: { pokemonId: pokemon.id },
					className: "flex gap-3 rounded-lg bg-card p-3 shadow-card hover:bg-paper",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprite, {
						src: pokemon.imageUrl,
						name: pokemon.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold",
									children: pokemon.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: copy.dex(pokemon.pokedexNumber)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex flex-wrap gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
									kind: "habitat",
									assigned: Boolean(pokemon.habitatId),
									text: pokemon.habitatId ? m.common.habitatAssigned : m.common.noHabitatAssigned
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
									kind: "location",
									assigned: Boolean(pokemon.locationId),
									text: pokemon.locationId ? m.common.locationAssigned : m.common.noLocationAssigned
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-ink",
								children: m.list.habitatLine(copy.habitat(world.habitats, pokemon.habitatId))
							}),
							habitat?.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "line-clamp-2 text-sm text-muted",
								children: habitat.description
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-ink",
								children: m.list.locationLine(copy.location(world.locations, pokemon.locationId))
							}),
							needsMove(pokemon.habitatId, pokemon.locationId, world.habitats) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoveNote, {})
							}) : null
						]
					})]
				})] }, pokemon.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pagination, {
				page,
				pages,
				total: filtered.length,
				pageSize: 40,
				onPage: (next) => update({ page: next })
			})
		})
	] });
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg bg-card px-4 py-3 shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 font-display text-3xl tabular-nums text-ink",
			children: value
		})]
	});
}
function FilterRow({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mb-1.5 text-xs font-semibold text-muted",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-2",
		children
	})] });
}
function Chip({ active, children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("h-11 rounded-full px-3 text-sm font-semibold", active ? "bg-moss text-card" : "border border-line bg-paper text-ink"),
		children
	});
}
export { PokemonPage as component };
