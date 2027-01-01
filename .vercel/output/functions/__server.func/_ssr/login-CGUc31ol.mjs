import { o as __toESM } from "../_runtime.mjs";
import { b as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as signIn, t as authClient } from "./client-LM-FwMph.mjs";
import { t as GROK_PROVIDERS } from "./server-D8_Yg_4c.mjs";
import { o as useCurrentUserState, t as LoadingScreen } from "./shell-COTCC-N5.mjs";
import { a as Field, i as ErrorNote, t as Button } from "./ui-Dt5fPoQ6.mjs";
import { l as useI18n, s as LanguageSwitch } from "./router-DZcdNTIv.mjs";
import { r as emptyPokemonSearch } from "./types-dVK9fIrd.mjs";
// node_modules/.nitro/vite/services/ssr/assets/login-CGUc31ol.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const { user, isPending } = useCurrentUserState();
	const [mode, setMode] = (0, import_react.useState)("sign-in");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	const { m } = useI18n();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingScreen, { label: m.common.checkingSession });
	if (user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		to: "/",
		search: emptyPokemonSearch
	});
	async function onSubmit(event) {
		event.preventDefault();
		setError(null);
		if (!email.trim() || password.length < 8) {
			setError(m.login.invalid);
			return;
		}
		if (mode === "create" && !name.trim()) {
			setError(m.login.needName);
			return;
		}
		setPending(true);
		try {
			const result = mode === "create" ? await authClient.signUp.email({
				name: name.trim(),
				email: email.trim(),
				password,
				callbackURL: "/"
			}) : await authClient.signIn.email({
				email: email.trim(),
				password,
				callbackURL: "/"
			});
			if (result.error) {
				setError(result.error.message || m.login.failedCheck);
				setPending(false);
			}
		} catch (err) {
			setError(err instanceof Error ? err.message : m.login.failed);
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-paper px-4 py-10 text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-xl bg-card p-6 shadow-card sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-wide text-moss uppercase",
						children: m.brand.kicker
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1 text-4xl",
						children: m.brand.title
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageSwitch, {})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: m.login.intro
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-6 space-y-3",
					onSubmit,
					children: [
						mode === "create" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: m.common.name,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "control",
								value: name,
								onChange: (event) => setName(event.target.value),
								autoComplete: "name"
							})
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: m.login.email,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "control",
								type: "email",
								value: email,
								onChange: (event) => setEmail(event.target.value),
								autoComplete: "email"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: m.login.password,
							hint: m.login.passwordHint,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "control",
								type: "password",
								value: password,
								onChange: (event) => setPassword(event.target.value),
								autoComplete: mode === "create" ? "new-password" : "current-password"
							})
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorNote, { children: error }) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "w-full",
							disabled: pending,
							children: pending ? m.common.pleaseWait : mode === "create" ? m.login.create : m.login.signIn
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-3 text-sm font-semibold text-moss",
					onClick: () => {
						setMode(mode === "create" ? "sign-in" : "create");
						setError(null);
					},
					children: mode === "create" ? m.login.haveAccount : m.login.newHere
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-5 h-px bg-line" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: GROK_PROVIDERS.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "secondary",
						className: "w-full",
						onClick: () => signIn(provider.providerId, { callbackURL: "/" }),
						children: m.login.continueWith(provider.label)
					}, provider.providerId))
				})
			]
		})
	});
}
export { LoginPage as component };
