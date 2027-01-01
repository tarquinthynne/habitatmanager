import { o as __toESM } from "./_runtime.mjs";
import { h as Outlet } from "./_libs/@tanstack/react-router+[...].mjs";
import { _ as require_jsx_runtime, v as require_react } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as Shell, o as useCurrentUserState, r as RedirectToSignIn, t as LoadingScreen } from "./_ssr/shell-COTCC-N5.mjs";
import { l as useI18n } from "./_ssr/router-DZcdNTIv.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_app-CITOHKA2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AppLayout() {
	const { user, isPending } = useCurrentUserState();
	const [mounted, setMounted] = (0, import_react.useState)(false);
	const { m } = useI18n();
	(0, import_react.useEffect)(() => setMounted(true), []);
	if (!mounted || isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingScreen, { label: m.common.checkingSession });
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) });
}
export { AppLayout as component };
