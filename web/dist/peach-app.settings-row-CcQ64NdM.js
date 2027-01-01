(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "91e919c2-1e45-4817-bdcc-1747a752831a", e._sentryDebugIdIdentifier = "sentry-dbid-91e919c2-1e45-4817-bdcc-1747a752831a");
	} catch {}
})();
import { cx as e, require_jsx_runtime as t } from "./peach-app.js";
// src/react/components/settings-row.tsx
var n = t(), r = "flex min-h-13 w-full items-center justify-between gap-4 border-b border-separator-border py-2.5 pr-2.5 last:border-b-0";
function i({ label: t, description: i, icon: a, children: o, className: s, ...c }) {
	let l = /* @__PURE__ */ (0, n.jsxs)("div", {
		className: "flex min-w-0 flex-col",
		children: [/* @__PURE__ */ (0, n.jsx)("p", {
			className: "text-body-regular text-text-primary",
			children: t
		}), i ? /* @__PURE__ */ (0, n.jsx)("p", {
			className: "text-body-2-regular text-text-secondary",
			children: i
		}) : null]
	});
	return /* @__PURE__ */ (0, n.jsxs)("div", {
		...c,
		className: e(r, s),
		children: [a ? /* @__PURE__ */ (0, n.jsxs)("div", {
			className: "flex min-w-0 items-center gap-3",
			children: [a, l]
		}) : l, o]
	});
}
export { r as SETTINGS_ROW, i as SettingsRow };

//# debugId=91e919c2-1e45-4817-bdcc-1747a752831a