(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "531c8ed7-6630-49e3-9585-238f930db276", e._sentryDebugIdIdentifier = "sentry-dbid-531c8ed7-6630-49e3-9585-238f930db276");
	} catch {}
})();
import { Button as e, __toESM as t, cardClass as n, cx as r, readableErrorHeadline as i, require_jsx_runtime as a, require_react as o, t as s, useOverlayScrollbar as c } from "./peach-app.js";
// src/react/activity/error-excerpt.tsx
var l = /* @__PURE__ */ t(o(), 1), u = a();
function d({ children: e, label: t, id: r }) {
	let i = c();
	return /* @__PURE__ */ (0, u.jsx)("div", {
		"data-error-details": "",
		className: n({
			bordered: "soft",
			radius: "surface",
			padding: "none",
			className: "relative w-full min-w-0 overflow-hidden bg-background-tertiary-default"
		}),
		children: /* @__PURE__ */ (0, u.jsx)("div", {
			ref: i,
			id: r,
			role: "region",
			"aria-label": t,
			tabIndex: 0,
			className: "max-h-80 overflow-y-auto overscroll-contain p-3 text-body-2-regular whitespace-pre-line wrap-anywhere text-text-primary",
			children: e
		})
	});
}
function f({ text: t, className: n = "" }) {
	let [a, o] = (0, l.useState)(!1), c = (0, l.useId)(), f = String(t || "").trim(), p = i(f);
	if (!p) return null;
	let m = p !== f;
	return /* @__PURE__ */ (0, u.jsxs)("div", {
		"data-error-excerpt": "",
		className: r("flex min-w-0 max-w-full flex-col items-start gap-1", n),
		children: [a ? /* @__PURE__ */ (0, u.jsx)(d, {
			id: c,
			label: s("manage:errorExcerpt.fullDetails"),
			children: f
		}) : /* @__PURE__ */ (0, u.jsx)("p", {
			className: "w-full wrap-anywhere",
			children: p
		}), m ? /* @__PURE__ */ (0, u.jsx)(e, {
			variant: "ghost",
			size: "small",
			"data-error-details-toggle": "",
			className: "-ml-2",
			"aria-expanded": a,
			"aria-controls": a ? c : void 0,
			onClick: () => o(!a),
			children: s(a ? "manage:errorExcerpt.hideDetails" : "manage:errorExcerpt.showDetails")
		}) : null]
	});
}
export { d as ErrorDetails, f as ErrorExcerpt };

//# debugId=531c8ed7-6630-49e3-9585-238f930db276