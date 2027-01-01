import { l as useI18n } from "./router-DZcdNTIv.mjs";
import { a as cn } from "./shell-COTCC-N5.mjs";
import { _ as require_jsx_runtime, a as AlertDialogOverlay, c as Dialog, d as DialogDescription, f as DialogOverlay, i as AlertDialogDescription, m as DialogTitle, n as AlertDialogCancel, o as AlertDialogPortal, p as DialogPortal, r as AlertDialogContent, s as AlertDialogTitle, t as AlertDialog, u as DialogContent } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/ui-Dt5fPoQ6.js
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = {
	primary: "bg-moss text-card hover:bg-moss-deep",
	secondary: "border border-line bg-card text-ink hover:bg-paper-deep",
	danger: "bg-danger text-card hover:opacity-90",
	ghost: "bg-transparent text-ink hover:bg-paper-deep"
};
function Button({ variant = "primary", className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: cn("inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50", buttonVariants[variant], className),
		...props
	});
}
function Field({ label, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1.5 text-sm font-medium text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
			children,
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs font-normal text-muted",
				children: hint
			}) : null
		]
	});
}
function Modal({ open, onOpenChange, title, description, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-40 bg-ink/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "fixed top-1/2 left-1/2 z-50 max-h-[min(92vh,880px)] w-[min(640px,calc(100%-1.5rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl bg-card p-5 shadow-card focus:outline-none sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-display text-2xl text-ink",
					children: title
				}),
				description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "mt-1 text-sm text-muted",
					children: description
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "sr-only",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5",
					children
				})
			]
		})] })
	});
}
function ConfirmDialog({ open, onOpenChange, title, body, confirmLabel, pending, onConfirm }) {
	const { m } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, { className: "fixed inset-0 z-40 bg-ink/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, {
			className: "fixed top-1/2 left-1/2 z-50 w-[min(480px,calc(100%-1.5rem))] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-card p-5 shadow-card focus:outline-none sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, {
					className: "font-display text-2xl text-ink",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							type: "button",
							children: m.common.cancel
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "danger",
						type: "button",
						disabled: pending,
						onClick: onConfirm,
						children: pending ? m.common.working : confirmLabel
					})]
				})
			]
		})] })
	});
}
function Pagination({ page, pages, total, pageSize, onPage }) {
	const { m } = useI18n();
	const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
	const end = Math.min(total, page * pageSize);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: m.common.showing(start, end, total)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					type: "button",
					disabled: page <= 1,
					onClick: () => onPage(page - 1),
					children: m.common.previous
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-16 text-center text-sm text-muted",
					children: [
						page,
						" / ",
						Math.max(pages, 1)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					type: "button",
					disabled: page >= pages,
					onClick: () => onPage(page + 1),
					children: m.common.next
				})
			]
		})]
	});
}
function EmptyState({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-dashed border-line bg-card px-5 py-10 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl text-ink",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted",
			children: body
		})]
	});
}
function ErrorNote({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "rounded-md bg-danger-soft px-3 py-2 text-sm text-danger",
		role: "alert",
		children
	});
}
export { Field as a, ErrorNote as i, ConfirmDialog as n, Modal as o, EmptyState as r, Pagination as s, Button as t };
