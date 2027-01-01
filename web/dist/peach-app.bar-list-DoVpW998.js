(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "dd1dd059-7501-498f-8a00-667aa0a3759d", e._sentryDebugIdIdentifier = "sentry-dbid-dd1dd059-7501-498f-8a00-667aa0a3759d");
	} catch {}
})();
import { $7705c033048f6da7$export$353f5b6fc5456de1 as e, Button as t, CHART_CARD as n, CategoryTick as r, ChartEmpty as i, ChartHead as a, ChartTip as o, Dot as s, EvilBarChart as c, FillObjectPaint as l, Layer as u, TIP_SURFACE as d, TIP_SWATCH as f, Text as p, TipRow as m, ZIndexLayer as h, __toESM as g, adaptEventsOfChild as _, addAngleAxis as v, categoryAxisWidth as y, clsx as b, combineAxisTicks as x, combineCategoricalDomain as S, combineConfiguredScale as C, combineGraphicalItemTicks as w, createSelector as T, cx as E, defaultPolarAngleAxisProps as D, degreeToRadian as O, f1 as k, getAxisTypeBasedOnLayout as A, getClassNameFromUnknown as j, interfaceLanguage as M, noop as ee, pickAxisType as N, polarToCartesian as P, r2 as te, rechartsScaleFactory as ne, removeAngleAxis as re, require_jsx_runtime as ie, require_react as ae, resolveDefaultProps as oe, roundTemplateLiteral as se, selectAngleAxis as ce, selectAngleAxisRangeWithReversed as le, selectChartLayout as F, selectDuplicateDomain as ue, selectPolarViewBox as de, selectRadiusAxis as fe, selectRadiusAxisRangeWithReversed as pe, selectRealScaleType as I, selectRenderableAxisSettings as me, svgPropertiesAndEvents as L, svgPropertiesNoEvents as R, svgPropertiesNoEventsFromUnknown as he, t as z, tone as ge, useAppDispatch as _e, useAppSelector as B, useIsPanorama as ve, usePolarChartLayout as ye, useRechartsTheme as be } from "./peach-app.js";
import { selectPolarAppliedValues as xe, selectPolarAxisCheckedDomain as Se, selectPolarNiceTicks as Ce } from "./peach-app.PolarChart-CeCYLBHr.js";
// node_modules/recharts/es6/shape/Polygon.js
var V = /* @__PURE__ */ g(ae()), we = [
	"points",
	"className",
	"baseLinePoints",
	"connectNulls"
], Te;
function H() {
	return H = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, H.apply(null, arguments);
}
function Ee(e, t) {
	if (e == null) return {};
	var n, r, i = De(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function De(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function Oe(e, t) {
	return t ||= e.slice(0), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var U = (e) => e != null && e.x === +e.x && e.y === +e.y, ke = function() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], t = [[]];
	e.forEach((e) => {
		var n = t[t.length - 1];
		U(e) ? n && n.push(e) : n && n.length > 0 && t.push([]);
	});
	var n = e[0], r = t[t.length - 1];
	U(n) && r && r.push(n);
	var i = t[t.length - 1];
	return i && i.length <= 0 && (t = t.slice(0, -1)), t;
}, W = (e, t) => {
	var n = ke(e);
	t && (n = [n.reduce((e, t) => [...e, ...t], [])]);
	var r = n.map((e) => e.reduce((e, t, n) => se(Te ||= Oe([
		"",
		"",
		"",
		",",
		""
	]), e, n === 0 ? "M" : "L", t.x, t.y), "")).join("");
	return n.length === 1 ? `${r}Z` : r;
}, Ae = (e, t, n) => {
	var r = W(e, n);
	return `${r.slice(-1) === "Z" ? r.slice(0, -1) : r}L${W(Array.from(t).reverse(), n).slice(1)}`;
}, G = (e) => {
	var t = e.points, n = e.className, r = e.baseLinePoints, i = e.connectNulls, a = Ee(e, we);
	if (!t || !t.length) return null;
	var o = b("recharts-polygon", n);
	if (r && r.length) {
		var s = a.stroke && a.stroke !== "none", c = Ae(t, r, i);
		return /*#__PURE__*/ V.createElement("g", { className: o }, /*#__PURE__*/ V.createElement("path", H({}, L(a), {
			fill: c.slice(-1) === "Z" ? a.fill : "none",
			stroke: "none",
			d: c
		})), s ? /*#__PURE__*/ V.createElement("path", H({}, L(a), {
			fill: "none",
			d: W(t, i)
		})) : null, s ? /*#__PURE__*/ V.createElement("path", H({}, L(a), {
			fill: "none",
			d: W(r, i)
		})) : null);
	}
	var l = W(t, i);
	return /*#__PURE__*/ V.createElement("path", H({}, L(a), {
		fill: l.slice(-1) === "Z" ? a.fill : "none",
		className: o,
		d: l
	}));
}, K = (e) => {
	var t = e.fill;
	return typeof t == "object" && t ? /*#__PURE__*/ V.createElement(l, { fill: t }, (t) => /*#__PURE__*/ V.createElement(G, H({}, e, { fill: t }))) : /*#__PURE__*/ V.createElement(G, H({}, e, { fill: t }));
}, q = (e, t, n) => {
	switch (t) {
		case "angleAxis": return ce(e, n);
		case "radiusAxis": return fe(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, J = (e, t, n) => {
	switch (t) {
		case "angleAxis": return le(e, n);
		case "radiusAxis": return pe(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, je = T([
	q,
	I,
	Se,
	J
], C), Y = T([je], ne), Me = T([
	F,
	xe,
	me,
	N
], S), Ne = T([
	F,
	q,
	I,
	Y,
	Ce,
	J,
	ue,
	Me,
	N
], x), Pe = T([Ne], (e) => {
	if (e) {
		var t = /* @__PURE__ */ new Map();
		return e.forEach((e) => {
			var n = (e.coordinate + 360) % 360;
			t.has(n) || t.set(n, e);
		}), Array.from(t.values());
	}
}), Fe = T([
	F,
	q,
	Y,
	J,
	ue,
	Me,
	N
], w), Ie = ["children", "type"], Le = ["ref"];
function X() {
	return X = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, X.apply(null, arguments);
}
function Re(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Z(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Re(Object(n), !0).forEach(function(t) {
			ze(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Re(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ze(e, t, n) {
	return (t = Be(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Be(e) {
	var t = Ve(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ve(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function He(e, t) {
	if (e == null) return {};
	var n, r, i = Ue(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Ue(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var We = 1e-5, Ge = Math.cos(O(45)), Ke = "angleAxis";
function qe(e) {
	var t = _e(), n = ye(), r = (0, V.useMemo)(() => {
		e.children;
		var t = e.type, r = He(e, Ie), i = A(n, "angleAxis", t);
		if (i != null) return Z(Z({}, r), {}, { type: i });
	}, [e, n]), i = r === B((e) => ce(e, r?.id));
	return (0, V.useEffect)(() => r == null ? ee : (t(v(r)), () => {
		t(re(r));
	}), [t, r]), i ? e.children : null;
}
var Je = (e, t) => {
	var n = t.cx, r = t.cy, i = t.radius, a = t.orientation, o = t.tickSize || 8, s = P(n, r, i, e.coordinate), c = P(n, r, i + (a === "inner" ? -1 : 1) * o, e.coordinate);
	return {
		x1: s.x,
		y1: s.y,
		x2: c.x,
		y2: c.y
	};
}, Ye = (e, t) => {
	var n = Math.cos(O(-e.coordinate));
	return n > We ? t === "outer" ? "start" : "end" : n < -We ? t === "outer" ? "end" : "start" : "middle";
}, Xe = (e) => {
	var t = Math.cos(O(-e.coordinate)), n = Math.sin(O(-e.coordinate));
	return Math.abs(t) <= Ge ? n > 0 ? "start" : "end" : "middle";
}, Ze = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = e.axisLineType, a = e.axisLine, o = e.ticks;
	if (!a) return null;
	var c = Z(Z({}, R(e)), {}, { fill: "none" }, R(a));
	if (i === "circle") return /*#__PURE__*/ V.createElement(s, X({ className: "recharts-polar-angle-axis-line" }, c, {
		cx: t,
		cy: n,
		r
	}));
	var l = o.map((e) => P(t, n, r, e.coordinate));
	return /*#__PURE__*/ V.createElement(K, X({ className: "recharts-polar-angle-axis-line" }, c, { points: l }));
}, Qe = (e) => {
	var t = e.tick, n = e.tickProps, r = e.value;
	return t ? /*#__PURE__*/ V.isValidElement(t) ? /*#__PURE__*/ V.cloneElement(t, n) : typeof t == "function" ? t(n) : /*#__PURE__*/ V.createElement(p, X({}, n, { className: "recharts-polar-angle-axis-tick-value" }), r) : null;
}, $e = (e) => {
	var t = e.tick, n = e.tickLine, r = e.tickFormatter, i = e.stroke, a = e.ticks, o = R(e);
	o.ref;
	var s = He(o, Le), c = he(t), l = Z(Z({}, s), {}, { fill: "none" }, R(n)), d = a.map((a, o) => {
		var d = Je(a, e), f = Ye(a, e.orientation), p = Xe(a), m = Z(Z(Z({}, s), {}, {
			textAnchor: f,
			verticalAnchor: p,
			stroke: "none",
			fill: i
		}, c), {}, {
			index: o,
			payload: a,
			x: d.x2,
			y: d.y2
		});
		return /*#__PURE__*/ V.createElement(u, X({
			className: b("recharts-polar-angle-axis-tick", j(t)),
			key: `tick-${a.coordinate}`
		}, _(e, a, o)), n && /*#__PURE__*/ V.createElement("line", X({ className: "recharts-polar-angle-axis-tick-line" }, l, d)), /*#__PURE__*/ V.createElement(Qe, {
			tick: t,
			tickProps: m,
			value: r ? r(a.value, o) : a.value
		}));
	});
	return /*#__PURE__*/ V.createElement(u, { className: "recharts-polar-angle-axis-ticks" }, d);
}, et = (e) => {
	var t = e.angleAxisId, n = B(de), r = B((e) => Y(e, "angleAxis", t)), i = ve(), a = B((e) => Pe(e, "angleAxis", t, i)), o = be();
	if (n == null || !a || !a.length || r == null) return null;
	var s = Z(Z(Z({}, e), {}, { scale: r }, n), {}, {
		radius: n.outerRadius,
		ticks: a
	});
	return /*#__PURE__*/ V.createElement(h, { zIndex: s.zIndex }, /*#__PURE__*/ V.createElement(u, { className: b("recharts-polar-angle-axis", Ke, s.className) }, /*#__PURE__*/ V.createElement(Ze, X({}, o?.axis, s)), /*#__PURE__*/ V.createElement($e, X({}, o?.axis, s))));
};
function tt(e) {
	var t = oe(e, D);
	return /*#__PURE__*/ V.createElement(qe, {
		id: t.angleAxisId,
		scale: t.scale,
		type: t.type,
		dataKey: t.dataKey,
		unit: void 0,
		name: t.name,
		allowDuplicatedCategory: !1,
		allowDataOverflow: !1,
		reversed: t.reversed,
		includeHidden: !1,
		allowDecimals: t.allowDecimals,
		tickCount: t.tickCount,
		niceTicks: t.niceTicks ?? "auto",
		ticks: t.ticks,
		tick: t.tick,
		domain: t.domain
	}, /*#__PURE__*/ V.createElement(et, t));
}
tt.displayName = "PolarAngleAxis";
// src/react/charts/bar-card.tsx
var Q = ie(), nt = [0, (e) => e * 1.2], rt = new Intl.NumberFormat(M, {
	notation: "compact",
	maximumSignificantDigits: 3
});
function it(e) {
	return Math.abs(e) >= 1e5 ? rt.format(e) : e.toLocaleString();
}
var at = (e) => ({
	position: e,
	className: "fill-text-secondary",
	formatter: (e) => it(Number(e))
});
function ot({ title: e, unit: t, series: s, rows: l, color: u, empty: d, layout: f = "vertical", onOpen: p }) {
	let m = l.filter((e) => Number.isFinite(e.value) && e.value >= 0).map((e) => ({
		name: e.name,
		value: e.value,
		href: e.href
	})), h = m.reduce((e, t) => e + t.value, 0);
	if (!h) return /* @__PURE__ */ (0, Q.jsx)(i, {
		title: e,
		children: d
	});
	let g = f === "horizontal";
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		className: n,
		"aria-label": e,
		children: [/* @__PURE__ */ (0, Q.jsx)(a, {
			title: e,
			figure: h.toLocaleString(),
			note: t(h)
		}), /* @__PURE__ */ (0, Q.jsxs)(c, {
			data: m,
			config: { value: {
				label: s,
				colors: ge(u)
			} },
			layout: f,
			barRadius: 4,
			chartProps: g ? { margin: {
				top: 5,
				right: 56,
				bottom: 5,
				left: 5
			} } : void 0,
			className: g ? "aspect-auto h-64 flex-none text-text-secondary" : "aspect-auto h-56 flex-none text-text-secondary",
			children: [
				/* @__PURE__ */ (0, Q.jsx)(c.Grid, {}),
				g ? /* @__PURE__ */ (0, Q.jsx)(c.YAxis, {
					dataKey: "name",
					interval: 0,
					tick: /* @__PURE__ */ (0, Q.jsx)(r, { along: "y" }),
					width: y(m.map((e) => e.name))
				}) : /* @__PURE__ */ (0, Q.jsx)(c.XAxis, {
					dataKey: "name",
					interval: 0,
					tick: /* @__PURE__ */ (0, Q.jsx)(r, { along: "x" })
				}),
				g ? /* @__PURE__ */ (0, Q.jsx)(c.XAxis, {
					hide: !0,
					domain: nt
				}) : /* @__PURE__ */ (0, Q.jsx)(c.YAxis, {
					hide: !0,
					domain: nt
				}),
				/* @__PURE__ */ (0, Q.jsx)(c.Bar, {
					dataKey: "value",
					enableHoverHighlight: !0,
					barProps: {
						dataKey: "value",
						label: at(g ? "right" : "top"),
						...p && m.some((e) => e.href) ? {
							className: "cursor-pointer",
							onClick: (e) => {
								e.payload?.href && p(e.payload.href);
							}
						} : {}
					}
				}),
				/* @__PURE__ */ (0, Q.jsx)(o, {})
			]
		})]
	});
}
// src/react/charts/heat.ts
var st = [
	z("manage:heatChart.monday"),
	z("manage:heatChart.tuesday"),
	z("manage:heatChart.wednesday"),
	z("manage:heatChart.thursday"),
	z("manage:heatChart.friday"),
	z("manage:heatChart.saturday"),
	z("manage:heatChart.sunday")
], ct = (e, t) => e ? Math.max(.12, e / t) : 0;
function lt(e) {
	let t = Array.from({ length: 7 }, () => Array(24).fill(0));
	for (let n of e?.hours || []) {
		let { weekday: e, hour: r, count: i } = n;
		!Number.isInteger(e) || e < 0 || e > 6 || !Number.isInteger(r) || r < 0 || r > 23 || !Number.isFinite(i) || i < 0 || (t[e][r] = (t[e][r] || 0) + i);
	}
	let n = t.flat(), r = Math.max(1, ...n);
	return {
		cells: t.flatMap((e, t) => e.map((e, n) => ({
			key: `${t}-${n}`,
			label: `${st[t]} ${n}:00`,
			count: e,
			share: ct(e, r)
		}))),
		total: n.reduce((e, t) => e + t, 0)
	};
}
function ut(e) {
	let t = (e?.days || []).filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.date) && Number.isFinite(e.count) && e.count >= 0).slice().sort((e, t) => e.date.localeCompare(t.date)), n = {
		cells: [],
		total: 0,
		start: "",
		end: "",
		offset: 0
	};
	if (!t.length) return n;
	let r = /* @__PURE__ */ new Date(`${t.at(-1).date}T00:00:00Z`), i = new Date(r);
	i.setUTCDate(i.getUTCDate() - 90);
	let a = new Map(t.map((e) => [e.date, e.count])), o = Math.max(1, ...t.map((e) => e.count)), s = Array.from({ length: 91 }, (e, t) => {
		let n = new Date(i);
		n.setUTCDate(i.getUTCDate() + t);
		let r = n.toISOString().slice(0, 10), s = a.get(r) || 0;
		return {
			key: r,
			label: r,
			count: s,
			share: ct(s, o)
		};
	});
	return {
		cells: s,
		total: s.reduce((e, t) => e + t.count, 0),
		start: i.toISOString().slice(0, 10),
		end: t.at(-1).date,
		offset: (i.getUTCDay() + 6) % 7
	};
}
// src/react/charts/heat-card.tsx
var dt = {
	dense: {
		size: 14,
		step: 17
	},
	roomy: {
		size: 24,
		step: 28
	}
}, ft = 30, pt = 18, mt = {
	4: {
		fill: "fill-chart-4",
		dot: "bg-chart-4"
	},
	5: {
		fill: "fill-chart-5",
		dot: "bg-chart-5"
	}
}, ht = {
	start: "translate-x-0",
	center: "-translate-x-1/2",
	end: "-translate-x-full"
};
function gt({ cell: e, series: t, tone: n, left: r, top: i, anchor: a }) {
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"aria-hidden": !0,
		style: {
			left: `${r}%`,
			top: `${i}%`
		},
		className: E("pointer-events-none absolute z-10 -mt-2 -translate-y-full", d, ht[a]),
		children: [/* @__PURE__ */ (0, Q.jsx)("div", {
			className: "text-caption-1-medium text-text-primary",
			children: e.label
		}), /* @__PURE__ */ (0, Q.jsx)(m, {
			name: t,
			value: e.count,
			swatch: /* @__PURE__ */ (0, Q.jsx)("i", { className: E(f, mt[n].dot) })
		})]
	});
}
function _t({ title: e, words: t, cells: r, total: i, layout: o, grid: s = "dense", axis: c, footer: l, tone: u }) {
	let [d, f] = (0, V.useState)(-1), [p, m] = (0, V.useState)(0), h = (0, V.useRef)(null), g = p < r.length ? p : 0, { size: _, step: v } = dt[s], y = c ? ft : 0, b = c ? pt : 0, x = (e) => {
		if (o.kind === "rows") return {
			row: Math.floor(e / o.columns),
			col: e % o.columns
		};
		let t = e + o.offset;
		return {
			row: t % 7,
			col: Math.floor(t / 7)
		};
	}, S = o.kind === "rows" ? o.columns : Math.ceil((r.length + o.offset) / 7), C = o.kind === "rows" ? o.rows : 7, w = y + S * v, T = b + C * v, D = (e) => {
		let { row: t, col: n } = x(e);
		return {
			x: y + n * v,
			y: b + t * v
		};
	}, O = r[d], k = O ? x(d) : null, A = O ? D(d) : null, j = A ? (A.x + _ / 2) / w : 0, M = j < .1 ? "start" : j > .9 ? "end" : "center", ee = A ? {
		start: A.x,
		center: A.x + _ / 2,
		end: A.x + _
	}[M] : 0, N = (e) => {
		if (!k || e === d) return 1;
		let { row: t, col: n } = x(e);
		return t === k.row || n === k.col ? .75 : .4;
	}, P = (e, t) => {
		let n;
		if (o.kind === "rows") {
			let i = t - t % o.columns;
			n = {
				ArrowLeft: t - 1,
				ArrowRight: t + 1,
				ArrowUp: t - o.columns,
				ArrowDown: t + o.columns,
				Home: i,
				End: Math.min(i + o.columns, r.length) - 1
			}[e.key];
		} else {
			let { row: i } = x(t);
			n = {
				ArrowUp: i > 0 ? t - 1 : t,
				ArrowDown: i < 6 ? t + 1 : t,
				ArrowLeft: t - 7,
				ArrowRight: t + 7,
				Home: Math.max(0, t - i),
				End: Math.min(t + 6 - i, r.length - 1)
			}[e.key];
		}
		n !== void 0 && (e.preventDefault(), n < 0 || n >= r.length || n === t || (m(n), h.current?.querySelector(`rect[data-cell="${n}"]`)?.focus()));
	};
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		className: n,
		children: [
			/* @__PURE__ */ (0, Q.jsx)(a, {
				title: e,
				figure: (O ? O.count : i).toLocaleString(),
				note: O ? O.label : t.unit(i)
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, Q.jsx)("div", {
					className: "min-w-0 overflow-x-auto",
					children: /* @__PURE__ */ (0, Q.jsxs)("svg", {
						ref: h,
						role: "img",
						"aria-label": e,
						onPointerLeave: () => f(-1),
						viewBox: `0 0 ${w} ${T}`,
						className: s === "dense" ? "block h-auto min-w-80 w-full" : "block h-auto w-full",
						children: [c?.(k, {
							left: y,
							top: b,
							size: _,
							step: v
						}), r.map((e, n) => {
							let { x: r, y: i } = D(n);
							return /* @__PURE__ */ (0, Q.jsx)("rect", {
								"data-cell": n,
								tabIndex: n === g ? 0 : -1,
								role: "img",
								"aria-label": `${e.label}${z("shell:format.clauseSeparator")}${t.cell(e.count)}`,
								x: r,
								y: i,
								width: _,
								height: _,
								rx: Math.round(_ / 5),
								fillOpacity: e.share || 1,
								opacity: N(n),
								className: E("outline-none transition-opacity duration-200 focus-visible:stroke-border-focus-ring", e.share ? mt[u].fill : "fill-chart-track"),
								onPointerEnter: () => f(n),
								onFocus: () => {
									f(n), m(n);
								},
								onBlur: () => f(-1),
								onKeyDown: (e) => P(e, n)
							}, e.key);
						})]
					})
				}), O && A ? /* @__PURE__ */ (0, Q.jsx)(gt, {
					cell: O,
					series: t.series,
					tone: u,
					anchor: M,
					left: ee / w * 100,
					top: A.y / T * 100
				}) : null]
			}),
			/* @__PURE__ */ (0, Q.jsx)("footer", {
				className: "flex flex-wrap justify-between gap-3 text-caption-1-regular text-text-secondary",
				children: l
			})
		]
	});
}
var $ = (e) => e ? "fill-text-primary text-caption-1-medium" : "fill-text-secondary text-caption-1-regular", vt = (e, { top: t, size: n, step: r }) => st.map((i, a) => /* @__PURE__ */ (0, Q.jsx)("text", {
	x: 0,
	y: t + a * r + n / 2,
	dominantBaseline: "middle",
	className: $(e?.row === a),
	children: i
}, i)), yt = (e, t) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [vt(e, t), Array.from({ length: 24 }, (n, r) => r % 2 && r !== e?.col ? null : /* @__PURE__ */ (0, Q.jsx)("text", {
	x: t.left + r * t.step,
	y: 8,
	dominantBaseline: "middle",
	className: $(e?.col === r),
	children: r
}, r))] }), bt = new Intl.DateTimeFormat(M, {
	month: "short",
	timeZone: "UTC"
});
function xt(e, t) {
	let n = [];
	return e.forEach((e, r) => {
		(!r || e.key.endsWith("-01")) && n.push({
			col: Math.floor((r + t) / 7),
			month: e.key.slice(0, 7),
			name: bt.format(/* @__PURE__ */ new Date(`${e.key}T00:00:00Z`))
		});
	}), n.length > 1 && n[1].col - n[0].col < 3 && n.shift(), (r, i) => {
		let a = r ? e[r.col * 7 + r.row - t]?.key.slice(0, 7) : void 0;
		return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [vt(r, i), n.map((e) => /* @__PURE__ */ (0, Q.jsx)("text", {
			x: i.left + e.col * i.step,
			y: 8,
			dominantBaseline: "middle",
			className: $(e.month === a),
			children: e.name
		}, e.month))] });
	};
}
function St({ activity: e, title: t, dailyTitle: n, words: r, tone: a, empty: o }) {
	let s = lt(e), c = ut(e);
	return c.cells.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "inline-grid w-full items-start gap-5 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, Q.jsx)(_t, {
			title: t,
			words: r,
			tone: a,
			cells: s.cells,
			total: s.total,
			layout: {
				kind: "rows",
				columns: 24,
				rows: 7
			},
			axis: yt,
			footer: /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("span", { children: z("manage:charts.dayByHour") }), /* @__PURE__ */ (0, Q.jsx)("span", { children: e?.timezone || "UTC+08:00" })] })
		}), /* @__PURE__ */ (0, Q.jsx)(_t, {
			title: n,
			words: r,
			tone: a,
			grid: "roomy",
			cells: c.cells,
			total: c.total,
			layout: {
				kind: "weeks",
				offset: c.offset
			},
			axis: xt(c.cells, c.offset),
			footer: /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("span", { children: c.start }), /* @__PURE__ */ (0, Q.jsx)("span", { children: c.end })] })
		})]
	}) : /* @__PURE__ */ (0, Q.jsx)(i, {
		title: t,
		children: o
	});
}
// src/react/components/expandable-ranking.tsx
function Ct({ children: e, className: n = "", previewCount: r = 10 }) {
	let i = (0, V.useId)(), a = (0, V.useRef)(null), [o, s] = (0, V.useState)(!1), [c, l] = (0, V.useState)(!1), u = V.Children.toArray(e), d = u.length > r;
	(0, V.useLayoutEffect)(() => {
		let e = a.current;
		if (!e || !d) return;
		let t = () => {
			let t = e.children[Math.min(r, e.children.length) - 1];
			t && e.offsetWidth && (e.style.setProperty("--ranking-collapsed-height", `${t.offsetTop - e.offsetTop + t.offsetHeight}px`), e.style.setProperty("--ranking-expanded-height", `${e.scrollHeight}px`));
		};
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [
		d,
		r,
		u.length
	]);
	let f = u.map((e, t) => !(0, V.isValidElement)(e) || t < r ? e : (0, V.cloneElement)(e, { inert: !o || void 0 }));
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-expandable-ranking": !0,
		"data-expandable": d || void 0,
		"data-expanded": o || void 0,
		"data-animating": c || void 0,
		children: [/* @__PURE__ */ (0, Q.jsx)("ol", {
			id: i,
			ref: a,
			"data-expandable-ranking-list": !0,
			className: n,
			onTransitionEnd: (e) => {
				e.target === a.current && e.propertyName === "max-height" && l(!1);
			},
			children: f
		}), d ? /* @__PURE__ */ (0, Q.jsx)(t, {
			type: "button",
			variant: "secondary",
			size: "small",
			iconOnly: !0,
			leadingIcon: k,
			"data-ranking-toggle": !0,
			"aria-controls": i,
			"aria-expanded": o,
			"aria-label": z(o ? "shell:expandableRanking.collapse" : "shell:expandableRanking.expand"),
			onClick: () => {
				l(!0), s((e) => !e);
			}
		}) : null]
	});
}
// src/react/components/bar-list.tsx
var wt = {
	regular: "min-h-11 py-2",
	compact: "min-h-9 py-1.5"
};
function Tt({ row: t, rank: n, size: r, inert: i }) {
	let a = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
		/* @__PURE__ */ (0, Q.jsx)("svg", {
			viewBox: "0 0 100 1",
			preserveAspectRatio: "none",
			"aria-hidden": !0,
			className: "absolute inset-0 -z-10 size-full overflow-hidden rounded-lg opacity-15",
			children: /* @__PURE__ */ (0, Q.jsx)("rect", {
				width: Math.max(0, Math.min(100, t.share)),
				height: 1,
				className: "fill-chart-4"
			})
		}),
		n ? /* @__PURE__ */ (0, Q.jsx)("span", {
			className: "w-6 shrink-0 text-caption-1-regular tabular-nums text-text-secondary",
			children: n
		}) : null,
		t.leading,
		/* @__PURE__ */ (0, Q.jsxs)("span", {
			className: "flex min-w-0 grow flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, Q.jsx)("span", {
				className: E("min-w-0 break-words text-text-primary", t.detail ? "text-body-medium" : "text-body-2-regular"),
				children: t.name
			}), t.detail ? /* @__PURE__ */ (0, Q.jsx)("small", {
				className: "text-caption-1-regular text-text-secondary",
				children: t.detail
			}) : null]
		}),
		t.value === void 0 ? null : /* @__PURE__ */ (0, Q.jsx)("b", {
			className: "shrink-0 text-body-2-medium tabular-nums text-text-secondary",
			children: t.value
		}),
		t.onPress ? /* @__PURE__ */ (0, Q.jsx)(te, {
			"aria-hidden": !0,
			className: "size-4 shrink-0 text-text-tertiary"
		}) : null
	] }), o = E("relative isolate flex w-full min-w-0 items-center gap-2.5 rounded-lg px-3 text-left", wt[r]);
	return /* @__PURE__ */ (0, Q.jsx)("li", {
		className: "min-w-0",
		inert: i,
		children: t.onPress ? /* @__PURE__ */ (0, Q.jsx)(e, {
			onPress: t.onPress,
			className: E(o, "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"),
			children: a
		}) : /* @__PURE__ */ (0, Q.jsx)("div", {
			className: o,
			children: a
		})
	});
}
function Et({ rows: e, ranked: t = !1, size: n = "regular", previewCount: r = 10, className: i }) {
	return /* @__PURE__ */ (0, Q.jsx)(Ct, {
		previewCount: r,
		className: i,
		children: e.map((e, r) => /* @__PURE__ */ (0, Q.jsx)(Tt, {
			row: e,
			rank: t ? r + 1 : void 0,
			size: n
		}, e.key))
	});
}
export { St as ActivityHeat, ot as BarCard, Et as BarList, tt as PolarAngleAxis, K as Polygon, Pe as selectPolarAngleAxisTicks, Y as selectPolarAxisScale, Ne as selectPolarAxisTicks, Fe as selectPolarGraphicalItemAxisTicks, it as shortCount };

//# debugId=dd1dd059-7501-498f-8a00-667aa0a3759d