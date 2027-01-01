import { i as ErrorNote } from "./ui-Dt5fPoQ6.mjs";
import { l as useI18n } from "./router-DZcdNTIv.mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-B71ViyoZ.mjs";
import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/data-gate-K9Zgzabm.js
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var fetchWorld = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("5fa4c5fe536776655d343dbfc97b7d51d70cbcccb912281a3f431596175f47c7"));
var createHabitat = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("2f584914b6d7bb481131df9bb58384a033dd9a630c4867add320cc2e96da3cda"));
var updateHabitat = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("62d553e58c2b65a990200658e07def6d7b14e3f7e84ac0b81688e3e49baa7486"));
var deleteHabitat = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("ca77ec4587bb52572c2e061eb9551651129d2c2b036319374989b5a164f38d19"));
var saveAssignment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("b85fd593730240e4d55f24602df5357868abd241355e16f39b40becc9335a9fb"));
var assignPokemonToHabitat = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("678ddea7ed835574f3d3e9ea5c75749d7e385c3575b7b0407ac5a60c83670761"));
var importBackup = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("1e86195a0348daee32263735f32e55533b491021e743ee01b5efc7e9878efa5f"));
var exportBackup = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("b1ec94d6d14d0f3cd05e48877516ca75ca5408acefe35011f38dd441dafa0747"));
var exportCsv = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("60fde97e9dd42e397174c17c65429b21b15e1407b24ad20bb8549de2ff253674"));
function useWorld() {
	return useQuery({
		queryKey: ["world"],
		queryFn: () => fetchWorld()
	});
}
function useRefreshWorld() {
	const client = useQueryClient();
	return () => client.invalidateQueries({ queryKey: ["world"] });
}
function DataGate({ children }) {
	const query = useWorld();
	const { m } = useI18n();
	if (query.isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: m.common.loadingWorld
	});
	if (query.isError || !query.data) {
		const message = query.error instanceof Error ? query.error.message : "";
		const text = message === "Unauthorized" || !message ? message === "Unauthorized" ? m.common.sessionExpired : m.common.catalogueFailed : m.errors[message] ?? message;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorNote, { children: text });
	}
	return children(query.data);
}
export { exportBackup as a, saveAssignment as c, deleteHabitat as i, updateHabitat as l, assignPokemonToHabitat as n, exportCsv as o, createHabitat as r, importBackup as s, DataGate as t, useRefreshWorld as u };
