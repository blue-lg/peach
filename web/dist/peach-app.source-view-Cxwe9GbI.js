(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "a30bf99e-e2d1-435c-af77-24083e52f943", e._sentryDebugIdIdentifier = "sentry-dbid-a30bf99e-e2d1-435c-af77-24083e52f943");
	} catch {}
})();
import { Button as e, Chip as t, ColumnFilterAvatar as n, MarkImage as r, Wt as i, __toESM as a, authorAvatar as o, authorInitial as s, authorPortrait as c, cx as l, errorHeadline as u, isBroken as d, require_jsx_runtime as f, require_react as p, sourceIconUrl as m, statusText as h, t as g } from "./peach-app.js";
// src/react/follow-manage/source-view.tsx
var _ = /* @__PURE__ */ a(p(), 1), v = f();
function y({ provider: e }) {
	return /* @__PURE__ */ (0, v.jsx)(r, { src: m(e) });
}
function b({ name: e }) {
	return /* @__PURE__ */ (0, v.jsx)("span", {
		className: "text-body-2-regular wrap-anywhere text-text-secondary",
		title: g("follow:feedSources.aliasTitle", { alias: e }),
		children: e
	});
}
function x({ group: e, name: t, small: r = !1 }) {
	let { src: i, fallback: a } = o(e), [u, d] = (0, _.useState)(0), f = c(e);
	if (f) return /* @__PURE__ */ (0, v.jsx)(n, {
		person: f,
		kind: "creator",
		size: r ? "small" : "medium"
	});
	let p = [i, a].filter(Boolean)[u];
	return p ? /* @__PURE__ */ (0, v.jsx)("img", {
		src: p,
		alt: "",
		width: r ? 24 : 32,
		height: r ? 24 : 32,
		loading: "lazy",
		referrerPolicy: "no-referrer",
		onError: () => d(u + 1),
		className: l(r ? "size-6" : "size-8", "shrink-0 rounded-full bg-media-placeholder object-cover")
	}) : /* @__PURE__ */ (0, v.jsx)("span", {
		title: g("follow:sourceView.noAvatar"),
		className: l("inline-grid shrink-0 place-items-center rounded-full bg-media-placeholder text-caption-1-semibold text-text-secondary", r ? "size-6" : "size-8"),
		children: s(t)
	});
}
function S({ source: e }) {
	let n = !e.enabled || e.history_exhausted ? "gray" : d(e) ? "rose" : e.enabled && e.last_status === "ok" ? "lime" : e.enabled ? "yellow" : "gray";
	return /* @__PURE__ */ (0, v.jsx)(t, {
		variant: "caption",
		color: n,
		children: h(e)
	});
}
function C({ source: e }) {
	return /* @__PURE__ */ (0, v.jsxs)("a", {
		href: e.url,
		target: "_blank",
		rel: "noopener noreferrer",
		title: g("follow:sourceView.openSource"),
		className: "max-w-full min-w-0 self-start text-body-medium wrap-anywhere text-text-primary underline-offset-2 hover:underline",
		children: [/* @__PURE__ */ (0, v.jsx)("span", {
			"data-external-link-label": "",
			children: e.label
		}), /* @__PURE__ */ (0, v.jsx)(i, {
			"aria-hidden": !0,
			className: "size-(--icon-inline) shrink-0"
		})]
	});
}
function w({ text: t, prefix: n = "" }) {
	let r = (0, _.useRef)(null), [i, a] = (0, _.useState)(!1), [o, s] = (0, _.useState)(!1), c = u(t);
	(0, _.useLayoutEffect)(() => {
		let e = r.current;
		if (!e || i) return;
		let t = () => s(e.scrollWidth > e.clientWidth + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [c, i]);
	let d = o || c !== String(t || "").trim();
	return /* @__PURE__ */ (0, v.jsxs)("span", {
		className: "flex min-w-0 max-w-full flex-col items-start gap-0.5",
		children: [/* @__PURE__ */ (0, v.jsxs)("small", {
			ref: r,
			"data-error-line": "",
			className: l("max-w-full text-caption-1-regular text-text-secondary", i ? "whitespace-pre-line wrap-anywhere" : "block truncate"),
			children: [n, i ? t : c]
		}), d ? /* @__PURE__ */ (0, v.jsx)(e, {
			variant: "ghost",
			size: "small",
			"data-error-line-toggle": "",
			"data-error-details-toggle": "",
			"aria-expanded": i,
			className: "-ml-2",
			onClick: () => a(!i),
			children: g(i ? "follow:sourceView.hideDetails" : "follow:sourceView.showDetails")
		}) : null]
	});
}
export { x as AuthorAvatar, w as ErrorLine, b as FeedPageAlias, y as SourceIcon, C as SourceLink, S as StatusBadge };

//# debugId=a30bf99e-e2d1-435c-af77-24083e52f943