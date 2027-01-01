import { o as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as exportBackup, o as exportCsv, s as importBackup, t as DataGate, u as useRefreshWorld } from "./data-gate-K9Zgzabm.mjs";
import { n as PageHeader } from "./shell-COTCC-N5.mjs";
import { i as ErrorNote, n as ConfirmDialog, t as Button } from "./ui-Dt5fPoQ6.mjs";
import { c as useCopy, s as LanguageSwitch } from "./router-DZcdNTIv.mjs";
// node_modules/.nitro/vite/services/ssr/assets/settings-BnGak61E.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SettingsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataGate, { children: (world) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsBody, { world }) });
}
function download(filename, contents, type) {
	const blob = new Blob([contents], { type });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.click();
	URL.revokeObjectURL(url);
}
function SettingsBody({ world }) {
	const refresh = useRefreshWorld();
	const [errors, setErrors] = (0, import_react.useState)([]);
	const [pendingFile, setPendingFile] = (0, import_react.useState)(null);
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [importing, setImporting] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const copy = useCopy();
	const { m } = copy;
	async function onExportJson() {
		setBusy("json");
		try {
			const backup = await exportBackup();
			download("pokopia-habitat-backup.json", JSON.stringify(backup, null, 2), "application/json");
			toast.success(m.settings.jsonDone);
		} catch (error) {
			toast.error(copy.error(error, m.settings.exportFailed));
		} finally {
			setBusy(null);
		}
	}
	async function onExportCsv() {
		setBusy("csv");
		try {
			const file = await exportCsv();
			download(file.filename, file.csv, "text/csv");
			toast.success(m.settings.csvDone);
		} catch (error) {
			toast.error(copy.error(error, m.settings.exportFailed));
		} finally {
			setBusy(null);
		}
	}
	async function onFile(file) {
		setErrors([]);
		setPreview(null);
		setPendingFile(null);
		if (!file) return;
		let payload;
		try {
			payload = JSON.parse(await file.text());
		} catch {
			setErrors([m.settings.badJson]);
			return;
		}
		try {
			const result = await importBackup({ data: {
				payload,
				commit: false
			} });
			if (!result.ok) {
				setErrors(result.errors);
				return;
			}
			setPendingFile(payload);
			setPreview({
				habitats: result.habitats,
				assignments: result.assignments
			});
		} catch (error) {
			setErrors([copy.error(error, m.settings.checkFailed)]);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: m.settings.title,
			description: m.settings.description
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mb-4 rounded-xl bg-card p-5 shadow-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl",
					children: m.lang.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 max-w-xl text-sm text-muted",
					children: m.lang.hint
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageSwitch, {})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-xl bg-card p-5 shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl",
					children: m.settings.catalogue
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 grid gap-4 text-sm sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: m.settings.records
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-display text-3xl tabular-nums",
							children: world.catalogue.total
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: m.settings.databaseVersion
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-semibold",
							children: world.catalogue.databaseVersion
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: m.settings.catalogueVersion
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-semibold",
							children: world.catalogue.version
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: m.settings.status
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "font-semibold",
							children: m.settings.statusValue
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm leading-relaxed text-muted",
					children: m.settings.note
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-4 rounded-xl bg-card p-5 shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl",
					children: m.settings.export
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: m.settings.exportBody
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						onClick: onExportJson,
						disabled: busy !== null,
						children: busy === "json" ? m.settings.exporting : m.settings.exportJson
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "secondary",
						onClick: onExportCsv,
						disabled: busy !== null,
						children: busy === "csv" ? m.settings.exporting : m.settings.exportCsv
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-4 rounded-xl bg-card p-5 shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl",
					children: m.settings.import
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm leading-relaxed text-muted",
					children: m.settings.importBody
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block text-sm font-medium",
					children: [m.settings.jsonFile, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "mt-1.5 block w-full text-sm",
						type: "file",
						accept: "application/json,.json",
						onChange: (event) => onFile(event.target.files?.[0])
					})]
				}),
				errors.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ErrorNote, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold",
						children: m.settings.notApplied
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-1 list-disc pl-4",
						children: errors.map((error) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: m.errors[error] ?? error }, error))
					})] })
				}) : null,
				preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm",
					children: m.settings.ready(preview.habitats, preview.assignments, world.stats.totalHabitats)
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: Boolean(preview && pendingFile),
			onOpenChange: (open) => {
				if (!open) {
					setPreview(null);
					setPendingFile(null);
				}
			},
			title: m.settings.confirmTitle,
			confirmLabel: m.settings.confirmLabel,
			pending: importing,
			body: preview ? m.settings.confirmBody(world.stats.totalHabitats, preview.habitats, preview.assignments) : "",
			onConfirm: async () => {
				if (!pendingFile) return;
				setImporting(true);
				try {
					const result = await importBackup({ data: {
						payload: pendingFile,
						commit: true
					} });
					if (!result.ok) {
						setErrors(result.errors);
						setPreview(null);
						setPendingFile(null);
						return;
					}
					await refresh();
					toast.success(m.settings.imported);
					setPreview(null);
					setPendingFile(null);
				} catch (error) {
					toast.error(copy.error(error, m.settings.importFailed));
				} finally {
					setImporting(false);
				}
			}
		})
	] });
}
export { SettingsPage as component };
