(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "b053e5c2-25a2-4814-ba11-ee7d670e7af9", e._sentryDebugIdIdentifier = "sentry-dbid-b053e5c2-25a2-4814-ba11-ee7d670e7af9");
	} catch {}
})();
import { DOWNLOADS_KEY as e, DOWNLOADS_URL as t, ImageWithFallback as n, ModalFrame as r, ModalHeader as i, QueryErrorNote as a, WantMagnets as o, apiGet as s, cardClass as c, entityDisplayName as l, joinList as u, require_jsx_runtime as d, t as f, useEntityNames as p, useQuery as m } from "./peach-app.js";
// src/react/jav/jav-batch-resources.tsx
var h = d();
function g({ item: e }) {
	p();
	let t = e.performerRefs?.length ? u(e.performerRefs.map((e) => l("performer", e.name, e.id))) : e.performers, r = e.studio ? l("studio", e.studio) : "";
	return /* @__PURE__ */ (0, h.jsxs)("div", {
		className: "flex min-w-0 items-start gap-3 sm:gap-4",
		children: [/* @__PURE__ */ (0, h.jsxs)("div", {
			className: "relative flex aspect-card-cover w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-media-placeholder sm:w-32",
			children: [/* @__PURE__ */ (0, h.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: f("catalog:shared.noCover")
			}), e.cover ? /* @__PURE__ */ (0, h.jsx)(n, {
				src: e.cover,
				alt: "",
				loading: "lazy",
				referrerPolicy: "no-referrer",
				className: "absolute inset-0 size-full object-cover"
			}) : null]
		}), /* @__PURE__ */ (0, h.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-1",
			children: [
				/* @__PURE__ */ (0, h.jsx)("h3", {
					className: "text-headline-medium text-text-primary wrap-anywhere",
					children: e.code
				}),
				e.title ? /* @__PURE__ */ (0, h.jsx)("p", {
					className: "line-clamp-2 text-body-2-regular text-text-primary",
					title: e.title,
					children: e.title
				}) : null,
				t ? /* @__PURE__ */ (0, h.jsx)("p", {
					className: "text-body-2-medium text-text-primary wrap-anywhere",
					children: t
				}) : null,
				r || e.release_date ? /* @__PURE__ */ (0, h.jsx)("p", {
					className: "text-caption-1-regular text-text-secondary wrap-anywhere",
					children: [r, e.release_date].filter(Boolean).join(" · ")
				}) : null
			]
		})]
	});
}
function _({ items: n, close: l, readOnly: u, receipt: d }) {
	let p = m({
		queryKey: e,
		queryFn: ({ signal: e }) => s(`${t}?limit=50`, e),
		enabled: !!n
	}), _ = p.data?.providers.find((e) => e.configured)?.key || "";
	return /* @__PURE__ */ (0, h.jsxs)(r, {
		isOpen: !!n,
		onOpenChange: (e) => {
			e || l();
		},
		width: "collections",
		children: [/* @__PURE__ */ (0, h.jsx)(i, {
			title: /* @__PURE__ */ (0, h.jsx)("span", {
				"data-copy-key": "jav.resources.title",
				children: f("catalog:javBatch.title")
			}),
			meta: /* @__PURE__ */ (0, h.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: f("catalog:countLabel.works", { count: n?.length || 0 })
			}),
			closeLabel: f("catalog:javBatch.close"),
			onClose: l
		}), /* @__PURE__ */ (0, h.jsxs)("div", {
			"data-modal-body": "",
			"data-modal-content": "",
			className: "flex min-w-0 flex-col gap-4 overflow-y-auto",
			children: [p.error ? /* @__PURE__ */ (0, h.jsx)(a, {
				titleKey: "manage:cloudDownloadDialog.settingsLoadFailed",
				query: p
			}) : null, n?.map((e) => /* @__PURE__ */ (0, h.jsxs)("section", {
				"aria-label": e.code,
				className: c({
					radius: "plain",
					padding: "none",
					className: "flex shrink-0 flex-col gap-4 p-3 sm:p-4"
				}),
				children: [/* @__PURE__ */ (0, h.jsx)(g, { item: e }), /* @__PURE__ */ (0, h.jsx)(o, {
					want: {
						id: e.id,
						code: e.code,
						title: e.title,
						release_date: e.release_date || null
					},
					queryUrl: `/api/jav/resources?code=${encodeURIComponent(e.code)}`,
					eager: !0,
					compact: !0,
					readOnly: u,
					downloads: p.data,
					provider: _,
					toast: d
				})]
			}, e.id + ":" + e.code))]
		})]
	});
}
export { _ as JavBatchResources };

//# debugId=b053e5c2-25a2-4814-ba11-ee7d670e7af9