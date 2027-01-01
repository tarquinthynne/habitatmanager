import { o as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as cn } from "./shell-COTCC-N5.mjs";
// node_modules/.nitro/vite/services/ssr/assets/sprite-Bj46aG1j.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Sprite({ src, name, className }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	if (!src || failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("grid h-12 w-12 shrink-0 place-items-center rounded-md bg-paper-deep text-sm font-semibold text-moss", className),
		"aria-hidden": true,
		children: name.slice(0, 1)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt: "",
		loading: "lazy",
		onError: () => setFailed(true),
		className: cn("h-12 w-12 shrink-0 object-contain", className)
	});
}
export { Sprite as t };
