(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "a80aee29-c062-407b-8853-6b079f7c43bf", e._sentryDebugIdIdentifier = "sentry-dbid-a80aee29-c062-407b-8853-6b079f7c43bf");
	} catch {}
})();
import { $7705c033048f6da7$export$353f5b6fc5456de1 as e, Chip as t, cx as n, require_jsx_runtime as r } from "./peach-app.js";
// src/react/components/status-count.tsx
var i = r(), a = {
	rose: "hover:ring-status-rose-text/40",
	yellow: "hover:ring-status-yellow-text/40"
};
function o({ children: r, label: o, controls: s, onPress: c, color: l = "rose", className: u = "" }) {
	return /* @__PURE__ */ (0, i.jsx)(e, {
		"aria-label": o,
		"aria-controls": s,
		onPress: c,
		className: n("inline-flex shrink-0 cursor-pointer rounded-md outline-none hover:ring-1", a[l], "focus-visible:ring-2 focus-visible:ring-border-focus-ring", u),
		children: /* @__PURE__ */ (0, i.jsx)(t, {
			variant: "caption",
			color: l,
			children: r
		})
	});
}
export { o as StatusCount };

//# debugId=a80aee29-c062-407b-8853-6b079f7c43bf