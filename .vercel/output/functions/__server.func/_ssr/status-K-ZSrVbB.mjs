import { a as cn } from "./shell-COTCC-N5.mjs";
import { l as useI18n } from "./router-DZcdNTIv.mjs";
import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/status-K-ZSrVbB.js
var import_jsx_runtime = require_jsx_runtime();
function MoveNote() {
	const { m } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm font-semibold text-danger",
		children: m.common.movePokemon
	});
}
function StatusPill({ kind, assigned, text }) {
	const tone = kind === "habitat" ? assigned ? "bg-habitat-soft text-habitat" : "bg-missing-soft text-missing" : assigned ? "bg-location-soft text-location" : "bg-open-soft text-open";
	const dot = kind === "habitat" ? assigned ? "bg-habitat" : "bg-missing" : assigned ? "bg-location" : "bg-open";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", tone),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("h-1.5 w-1.5 shrink-0 rounded-full", dot),
			"aria-hidden": true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "truncate",
			children: text
		})]
	});
}
export { StatusPill as n, MoveNote as t };
