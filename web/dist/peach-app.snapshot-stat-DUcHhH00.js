(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "39573293-178d-4836-89f9-8852520c0473", e._sentryDebugIdIdentifier = "sentry-dbid-39573293-178d-4836-89f9-8852520c0473");
	} catch {}
})();
import { $d1116acdf220c2da$export$35a3bebf7ef2d934 as e, Bc as t, Chip as n, Gd as r, Od as i, Pa as a, SF as o, Tooltip as s, TooltipTrigger as c, __toESM as l, a2 as u, c3 as d, cx as f, p1 as p, pZ as m, q9 as h, require_jsx_runtime as g, require_react as _, uc as v, useTemplateCopy as y, ya as b } from "./peach-app.js";
// src/react/boardui/components/application/dashboard/stat-cards.tsx
var x = /* @__PURE__ */ l(_(), 1), S = g(), C = [
	{
		icon: t,
		label: "Customers",
		value: "14,592",
		delta: "+5.3%",
		deltaColor: "lime"
	},
	{
		icon: o,
		label: "Unit sold",
		value: "385",
		delta: "-2.1%",
		deltaColor: "rose"
	},
	{
		icon: i,
		label: "Orders",
		value: "1,394",
		delta: "0.00%",
		deltaColor: "neutral"
	},
	{
		icon: h,
		label: "Support tickets",
		value: "708",
		delta: "+12.8%",
		deltaColor: "lime"
	}
], w = [
	{
		icon: d,
		label: "Total revenue",
		value: "$152,313.92",
		delta: "16%",
		deltaColor: "lime",
		tone: "blue",
		hint: "Gross revenue across every channel this month, before refunds. The change is against the same days last month."
	},
	{
		icon: r,
		label: "Total orders",
		value: "25,162",
		delta: "20%",
		deltaColor: "lime",
		tone: "orange",
		hint: "Checkouts completed this month, repeat purchases included. The change is against the same days last month."
	},
	{
		icon: v,
		label: "New customers",
		value: "3,847",
		delta: "8.1%",
		deltaColor: "lime",
		tone: "purple",
		hint: "People who bought for the first time this month. The change is against the same days last month."
	},
	{
		icon: m,
		label: "Refunds",
		value: "$4,209.44",
		delta: "2.4%",
		deltaColor: "rose",
		tone: "pink",
		hint: "Value of orders refunded this month. Down is good here, so the change reads in red when refunds rise."
	}
], T = {
	blue: "from-blue-500 to-blue-600",
	orange: "from-orange-400 to-orange-500",
	purple: "from-purple-500 to-purple-600",
	pink: "from-pink-500 to-pink-600",
	sky: "from-sky-400 to-sky-500",
	emerald: "from-emerald-500 to-emerald-600"
}, E = {
	lime: {
		icon: u,
		className: "text-status-lime-text",
		pill: "bg-status-lime-background"
	},
	rose: {
		icon: p,
		className: "text-status-rose-text",
		pill: "bg-status-rose-background"
	},
	neutral: {
		icon: a,
		className: "text-text-secondary",
		pill: "bg-background-secondary-default"
	}
};
function D({ delta: e, deltaColor: t }) {
	let n = y(), { icon: r, className: i, pill: a } = E[t];
	return n(/* @__PURE__ */ (0, S.jsxs)("span", {
		className: f("flex shrink-0 items-center gap-1 rounded-full py-0.5 pe-2 ps-1", a),
		children: [/* @__PURE__ */ (0, S.jsx)(r, {
			className: f("size-4 shrink-0", i),
			"aria-hidden": !0
		}), /* @__PURE__ */ (0, S.jsx)("span", {
			className: f("text-body-medium whitespace-nowrap tabular-nums", i),
			children: e
		})]
	}));
}
function O({ label: t, hint: n }) {
	let r = y(), [i, a] = (0, x.useState)(!1);
	return r(/* @__PURE__ */ (0, S.jsxs)(c, {
		delay: 200,
		isOpen: i,
		onOpenChange: a,
		children: [/* @__PURE__ */ (0, S.jsx)(e, { children: /* @__PURE__ */ (0, S.jsx)("button", {
			type: "button",
			"aria-label": `About ${t}`,
			onClick: () => a((e) => !e),
			className: "flex shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground-icon-secondary outline-none transition-colors duration-150 ease hover:text-foreground-icon-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring",
			children: /* @__PURE__ */ (0, S.jsx)(b, {
				className: "size-5",
				"aria-hidden": !0
			})
		}) }), /* @__PURE__ */ (0, S.jsx)(s, {
			size: "md",
			children: n
		})]
	}));
}
function k({ stat: e }) {
	return y()(/* @__PURE__ */ (0, S.jsxs)("section", {
		className: "flex h-[132px] min-w-0 flex-col items-start justify-between rounded-2xl bg-background-secondary-default p-4",
		children: [/* @__PURE__ */ (0, S.jsx)("span", {
			className: "flex items-center rounded-md bg-stat-card-icon-background p-1.5",
			children: /* @__PURE__ */ (0, S.jsx)(e.icon, {
				className: "size-5 shrink-0 text-foreground-icon-primary",
				"aria-hidden": !0
			})
		}), /* @__PURE__ */ (0, S.jsxs)("div", {
			className: "flex w-full flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, S.jsx)("p", {
				className: "w-full text-body-medium text-text-secondary",
				children: e.label
			}), /* @__PURE__ */ (0, S.jsxs)("div", {
				className: "flex w-full flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, S.jsx)("p", {
					className: "text-title-1-medium whitespace-nowrap text-text-primary",
					children: e.value
				}), /* @__PURE__ */ (0, S.jsx)(n, {
					variant: "bold",
					color: e.deltaColor,
					children: e.delta
				})]
			})]
		})]
	}));
}
function A({ stat: e }) {
	return y()(/* @__PURE__ */ (0, S.jsxs)("section", {
		className: "flex min-w-0 flex-col rounded-2xl bg-background-secondary-default p-2",
		children: [
			/* @__PURE__ */ (0, S.jsxs)("div", {
				className: "flex w-full items-start justify-between gap-2.5 p-2",
				children: [/* @__PURE__ */ (0, S.jsx)("span", {
					className: f("flex size-10 shrink-0 items-center justify-center rounded-2lg bg-linear-to-b", T[e.tone ?? "blue"]),
					children: /* @__PURE__ */ (0, S.jsx)(e.icon, {
						className: "size-5 shrink-0 text-white",
						"aria-hidden": !0
					})
				}), e.hint && /* @__PURE__ */ (0, S.jsx)(O, {
					label: e.label,
					hint: e.hint
				})]
			}),
			/* @__PURE__ */ (0, S.jsxs)("div", {
				className: "flex flex-col gap-0.5 px-2 pt-2.5 pb-3.5",
				children: [/* @__PURE__ */ (0, S.jsx)("p", {
					className: "truncate text-body-medium text-text-secondary",
					children: e.label
				}), /* @__PURE__ */ (0, S.jsx)("p", {
					className: "text-display-4-medium whitespace-nowrap text-text-primary tabular-nums",
					children: e.value
				})]
			}),
			/* @__PURE__ */ (0, S.jsxs)("div", {
				className: "mt-auto flex w-full items-center justify-between gap-2 rounded-2lg bg-background-inner-default py-1.5 pe-1.5 ps-2.5 shadow-card",
				children: [/* @__PURE__ */ (0, S.jsx)("p", {
					className: "truncate text-body-regular text-text-secondary",
					children: e.caption ?? "From last month"
				}), /* @__PURE__ */ (0, S.jsx)(D, {
					delta: e.delta,
					deltaColor: e.deltaColor
				})]
			})
		]
	}));
}
function j({ variant: e = "plain", stats: t, count: n, columns: r = 4, className: i } = {}) {
	let a = y(), o = t ?? (e === "footer" ? w : C);
	return a(/* @__PURE__ */ (0, S.jsx)("div", {
		className: f("grid w-full gap-4", r === 1 ? "grid-cols-1" : e === "footer" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2", r === 4 && (e === "footer" ? "xl:grid-cols-4" : "lg:grid-cols-4"), i),
		children: o.slice(0, n ?? o.length).map((t) => e === "footer" ? /* @__PURE__ */ (0, S.jsx)(A, { stat: t }, t.label) : /* @__PURE__ */ (0, S.jsx)(k, { stat: t }, t.label))
	}));
}
// src/react/components/snapshot-stat.tsx
var M = [
	"blue",
	"purple",
	"emerald",
	"orange",
	"sky"
];
function N(e) {
	let t = 0;
	for (let n of e) t += /[　-鿿가-힯＀-￯]/.test(n) ? 1.05 : n === " " || n === "," ? .3 : .66;
	return Math.max(t, 1);
}
function P({ label: e, icon: t, figure: n, meta: r = "", accent: i = 0, children: a }) {
	return /* @__PURE__ */ (0, S.jsxs)("div", {
		"data-snapshot-stat": "",
		"data-has-caption": !!r || void 0,
		style: { "--figure-em": N(n) },
		children: [/* @__PURE__ */ (0, S.jsx)(j, {
			variant: "footer",
			columns: 1,
			className: "inline-grid h-full min-w-0",
			stats: [{
				icon: t,
				label: e,
				value: n,
				caption: r,
				tone: M[i % M.length],
				delta: "",
				deltaColor: "neutral"
			}]
		}), a]
	});
}
export { P as SnapshotStat };

//# debugId=39573293-178d-4836-89f9-8852520c0473