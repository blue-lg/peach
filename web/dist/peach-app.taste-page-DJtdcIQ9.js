(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "69006c69-3d07-4255-92dd-a61e89f6504e", e._sentryDebugIdIdentifier = "sentry-dbid-69006c69-3d07-4255-92dd-a61e89f6504e");
	} catch {}
})();
import { $7705c033048f6da7$export$353f5b6fc5456de1 as e, $b4f18e3395fe64d7$export$3d96ec278d3efce4 as t, $b4f18e3395fe64d7$export$3e41faf802a29e71 as n, $b4f18e3395fe64d7$export$b2539bed5023c21c as r, $d1116acdf220c2da$export$35a3bebf7ef2d934 as i, ActionMenu as a, ActionMenuItem as o, ActivePoints as s, ActivityMotion as c, AnimatedItems as l, Button as u, ButtonLink as d, CHART_CARD as f, CHART_COLORS as p, CartesianLabelListContextProvider as m, ChartBackground as h, ChartContainer as g, ChartHead as _, ChartLegend as v, ChartLegendContent as y, ChartTip as b, ChartTooltip as x, ChartTooltipContent as S, DataLabelColorsContextProvider as C, DataLabelThemeContextProvider as w, DefaultZIndexes as T, DeleteIcon as E, Disclosure as D, Dots as ee, E3 as te, EmptyState as ne, FLOW_LABEL_X as re, FLOW_VIEWBOX as O, FileDropArea as ie, FillObjectDefinition as k, Gg as A, ImageWithFallback as j, Input as ae, LEGACY_AVATAR_IMG as M, LabelListFromLabelProp as oe, Layer as N, LoadingIndicator as se, Note as P, OV as ce, PICK_FOLDER_URL as le, PolarLabelContextProvider as ue, PolarLabelFromLabelProp as de, Progress as fe, RegisterGraphicalItemId as pe, Rf as me, SEGMENT as he, SEGMENTED_TRACK as ge, STAT_STRIP as _e, SegmentedTabList as ve, Select$1 as ye, SelectItem$1 as be, SetPolarGraphicalItem as xe, SetPolarLegendPayload as Se, SetTooltipEntrySettings as Ce, StatButton as we, TASTE_REFRESH_KEY as Te, TASTE_REFRESH_TASK as Ee, TASTE_WINDOWS as De, TaskProgress as Oe, Text as ke, Tooltip as Ae, TooltipTrigger as je, UploadProgress as Me, Wt as Ne, Xt as Pe, ZIndexLayer as Fe, _8 as Ie, __toESM as Le, aB as Re, activityKind as ze, adaptEventsOfChild as Be, addRadiusAxis as Ve, apiSend as He, arrayTooltipSearcher as Ue, avatarInner as We, busyProps as F, cB as Ge, cardClass as Ke, clsx as qe, cn as Je, codedText as I, configureTasteBrowser as Ye, confirmModal as Xe, createSelector as L, cx as R, defaultPolarRadiusAxisProps as Ze, errorMessage as z, f1 as Qe, fetchTaste as $e, fetchTasteJob as et, firstGrapheme as tt, fitLabel as nt, flowGraph as rt, flowLabel as it, fmtSize as at, g4 as ot, getAxisTypeBasedOnLayout as st, getBandSizeOfAxis as ct, getClassNameFromUnknown as lt, getColorsCount as ut, getDotSymbol as dt, getFillUrl as ft, getLegendPayloadDot as pt, getPercentValue as mt, getSeriesFillId as ht, getTooltipNameProp as gt, getValueByDataKey as _t, historySpan as vt, identity as yt, importTasteExport as bt, interpolate as xt, isArrayLike as St, isCategoricalAxis as Ct, isNullish as wt, iteratee as Tt, jobText as Et, joinList as Dt, keepPreviousData as Ot, mM as kt, matchAnimationItems as At, matchByIndex as jt, noop as Mt, polarToCartesian as B, pv as Nt, queryClient as Pt, r2 as Ft, radarRows as It, rankDetail as Lt, rankShares as Rt, removeRadiusAxis as zt, removeTasteSource as Bt, require_jsx_runtime as Vt, require_react as Ht, resolveDefaultProps as Ut, selectAngleAxis as Wt, selectAngleAxisRangeWithReversed as Gt, selectChartDataAndAlwaysIgnoreIndexes as Kt, selectChartLayout as qt, selectPolarViewBox as Jt, selectRadiusAxis as Yt, serverLabel as Xt, serverLabelList as Zt, siteMarkUrl as Qt, splitFill as $t, startTasteRefresh as en, svgPropertiesAndEvents as tn, svgPropertiesNoEvents as V, svgPropertiesNoEventsFromUnknown as nn, t as H, tasteDate as rn, tasteDimensions as an, tasteHours as on, tasteKey as sn, tasteMetricsSkeleton as cn, tasteRefetchInterval as ln, tasteSkeleton as un, tasteTime as dn, tone as fn, topScores as pn, uo as mn, useAnimationCallbacks as hn, useAnimationStartSnapshot as gn, useAppDispatch as _n, useAppSelector as U, useBackgroundJob as vn, useBackwardsCompatibleTheme as yn, useEffectiveDataKey as bn, useFillPaint as xn, useGraphicalItemIdentity as Sn, useGraphicalItemThemeFill as Cn, useIsPanorama as wn, useMutation as Tn, usePolarChartLayout as En, useQuery as Dn, useRechartsTheme as On, useSeriesDataLabelColors as kn, useSeriesLabelThemeResolver as An, useThemeFillObject as jn, useThemedActiveStyles as Mn, useUnthemedColors as Nn, withFillColor as Pn } from "./peach-app.js";
import { SnapshotStat as Fn } from "./peach-app.snapshot-stat-DUcHhH00.js";
import { ActivityHeat as In, BarList as Ln, PolarAngleAxis as Rn, Polygon as zn, selectPolarAngleAxisTicks as Bn, selectPolarAxisScale as Vn, selectPolarAxisTicks as Hn, shortCount as Un } from "./peach-app.bar-list-DoVpW998.js";
import { Page as Wn } from "./peach-app.page-QAncjzM1.js";
import { PolarChart as Gn, defaultPolarChartProps as Kn, selectUnfilteredPolarItems as qn } from "./peach-app.PolarChart-CeCYLBHr.js";
import { BrowserIcon as Jn, DirectoryInput as Yn } from "./peach-app.browser-icon-C6L02XNM.js";
var Xn = L([(e, t) => Bn(e, "angleAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), Zn = L([(e, t) => Hn(e, "radiusAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), W = /* @__PURE__ */ Le(Ht()), Qn = [
	"gridType",
	"radialLines",
	"angleAxisId",
	"radiusAxisId",
	"cx",
	"cy",
	"innerRadius",
	"outerRadius",
	"polarAngles",
	"polarRadius",
	"zIndex"
];
function $n(e, t) {
	if (e == null) return {};
	var n, r, i = er(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function er(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function G() {
	return G = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, G.apply(null, arguments);
}
function tr(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function K(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? tr(Object(n), !0).forEach(function(t) {
			nr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : tr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function nr(e, t, n) {
	return (t = rr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function rr(e) {
	var t = ir(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ir(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var ar = (e, t, n, r) => {
	var i = "";
	return r.forEach((r, a) => {
		var o = B(t, n, e, r);
		i += a ? `L ${o.x},${o.y}` : `M ${o.x},${o.y}`;
	}), i += "Z", i;
}, or = (e) => {
	var t = e.cx, n = e.cy, r = e.innerRadius, i = e.outerRadius, a = e.polarAngles, o = e.radialLines;
	if (!a || !a.length || !o) return null;
	var s = K({}, V(e));
	return /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid-angle" }, a.map((e) => {
		var a = B(t, n, r, e), o = B(t, n, i, e);
		return /*#__PURE__*/ W.createElement("line", G({ key: `line-${e}` }, s, {
			x1: a.x,
			y1: a.y,
			x2: o.x,
			y2: o.y
		}));
	}));
}, sr = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = K({}, V(e));
	return /*#__PURE__*/ W.createElement("circle", G({}, i, {
		className: qe("recharts-polar-grid-concentric-circle", e.className),
		cx: t,
		cy: n,
		r
	}));
}, cr = (e) => {
	var t = e.radius, n = K({}, V(e));
	return /*#__PURE__*/ W.createElement("path", G({}, n, {
		className: qe("recharts-polar-grid-concentric-polygon", e.className),
		d: ar(t, e.cx, e.cy, e.polarAngles)
	}));
}, lr = (e) => {
	var t = e.polarRadius, n = e.gridType;
	if (!t || !t.length) return null;
	var r = Math.max(...t), i = e.fill && e.fill !== "none";
	return /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid-concentric" }, i && n === "circle" && /*#__PURE__*/ W.createElement(sr, G({}, e, { radius: r })), i && n !== "circle" && /*#__PURE__*/ W.createElement(cr, G({}, e, { radius: r })), t.map((t, r) => {
		var i = r;
		return n === "circle" ? /*#__PURE__*/ W.createElement(sr, G({ key: i }, e, {
			fill: "none",
			radius: t
		})) : /*#__PURE__*/ W.createElement(cr, G({ key: i }, e, {
			fill: "none",
			radius: t
		}));
	}));
}, ur = {
	stroke: "#ccc",
	strokeWidth: 1,
	fill: "none"
}, dr = {
	angleAxisId: 0,
	radiusAxisId: 0,
	gridType: "polygon",
	radialLines: !0,
	zIndex: T.grid
}, fr = (e) => {
	var t = K(K({}, e), {}, { fill: $t(e.fill).color }), n = yn((e) => Pn(e.grid), t, ur), r = jn((e) => e.grid), i = xn(e.fill ?? r, n.fill, "recharts-polar-grid-fill"), a = K(K(K({}, t), n), {}, { fill: i.paint }), o = Ut(a, dr), s = o.gridType, c = o.radialLines, l = o.angleAxisId, u = o.radiusAxisId, d = o.cx, f = o.cy, p = o.innerRadius, m = o.outerRadius, h = o.polarAngles, g = o.polarRadius, _ = o.zIndex, v = $n(o, Qn), y = U(Jt), b = U((e) => Xn(e, l)), x = U((e) => Zn(e, u)), S = Array.isArray(h) ? h : b, C = Array.isArray(g) ? g : x;
	if (S == null || C == null) return null;
	var w = y?.outerRadius ?? m ?? 0;
	if (w <= 0) return null;
	var T = C.map((e) => mt(e, w)), E = K({
		cx: y?.cx ?? d ?? 0,
		cy: y?.cy ?? f ?? 0,
		innerRadius: y?.innerRadius ?? p ?? 0,
		outerRadius: w,
		polarAngles: S,
		polarRadius: T,
		zIndex: _
	}, v);
	return /*#__PURE__*/ W.createElement(Fe, { zIndex: E.zIndex }, /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid" }, i.definition != null && /*#__PURE__*/ W.createElement("defs", null, i.definition), /*#__PURE__*/ W.createElement(lr, G({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	})), /*#__PURE__*/ W.createElement(or, G({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	}))));
};
fr.displayName = "PolarGrid";
// node_modules/es-toolkit/dist/compat/_internal/toArray.mjs
function pr(e) {
	return Array.isArray(e) ? e : Array.from(e);
}
// node_modules/es-toolkit/dist/compat/math/maxBy.mjs
function mr(e, t = yt) {
	if (e == null) return;
	let n = pr(e);
	if (n.length === 0) return;
	let r = Tt(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o > a) && (a = o, i = t);
	}
	return i;
}
// node_modules/es-toolkit/dist/compat/math/minBy.mjs
function hr(e, t = yt) {
	if (e == null) return;
	let n = pr(e);
	if (n.length === 0) return;
	let r = Tt(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o < a) && (a = o, i = t);
	}
	return i;
}
// node_modules/recharts/es6/polar/PolarRadiusAxis.js
var gr = ["type"], _r = [
	"cx",
	"cy",
	"angle",
	"axisLine"
], vr = [
	"angle",
	"tickFormatter",
	"stroke",
	"tick"
];
function yr() {
	return yr = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, yr.apply(null, arguments);
}
function br(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function q(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? br(Object(n), !0).forEach(function(t) {
			xr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : br(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function xr(e, t, n) {
	return (t = Sr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Sr(e) {
	var t = Cr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Cr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function wr(e, t) {
	if (e == null) return {};
	var n, r, i = Tr(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Tr(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Er = "radiusAxis", Dr = { stroke: "#ccc" };
function Or(e) {
	var t = _n(), n = En(), r = (0, W.useMemo)(() => {
		var t = e.type, r = wr(e, gr), i = st(n, "radiusAxis", t);
		if (i != null) return q(q({}, r), {}, { type: i });
	}, [e, n]);
	return (0, W.useEffect)(() => r == null ? Mt : (t(Ve(r)), () => {
		t(zt(r));
	}), [t, r]), null;
}
var kr = (e, t, n, r) => {
	var i = e.coordinate;
	return B(n, r, i, t);
}, Ar = (e) => {
	var t;
	switch (e) {
		case "left":
			t = "end";
			break;
		case "right":
			t = "start";
			break;
		default: t = "middle";
	}
	return t;
}, jr = (e, t, n, r) => {
	var i = mr(r, (e) => e.coordinate || 0);
	return {
		cx: t,
		cy: n,
		startAngle: e,
		endAngle: e,
		innerRadius: hr(r, (e) => e.coordinate || 0)?.coordinate || 0,
		outerRadius: i?.coordinate || 0,
		clockWise: !1
	};
}, Mr = (e, t) => {
	var n = e.cx, r = e.cy, i = e.angle, a = e.axisLine, o = wr(e, _r), s = t.reduce((e, t) => [Math.min(e[0], t.coordinate), Math.max(e[1], t.coordinate)], [1e400, -1e400]), c = B(n, r, s[0], i), l = B(n, r, s[1], i), u = q(q(q({}, V(o)), {}, { fill: "none" }, V(a)), {}, {
		x1: c.x,
		y1: c.y,
		x2: l.x,
		y2: l.y
	});
	return /*#__PURE__*/ W.createElement("line", yr({ className: "recharts-polar-radius-axis-line" }, u));
}, Nr = (e, t, n) => /*#__PURE__*/ W.isValidElement(e) ? /*#__PURE__*/ W.cloneElement(e, t) : typeof e == "function" ? e(t) : /*#__PURE__*/ W.createElement(ke, yr({}, t, { className: "recharts-polar-radius-axis-tick-value" }), n), Pr = (e, t) => {
	var n = e.angle, r = e.tickFormatter, i = e.stroke, a = e.tick, o = wr(e, vr), s = Ar(e.orientation), c = V(o), l = nn(a), u = t.map((t, o) => {
		var u = kr(t, e.angle, e.cx, e.cy), d = q(q(q(q({
			textAnchor: s,
			transform: `rotate(${90 - n}, ${u.x}, ${u.y})`
		}, c), {}, {
			stroke: "none",
			fill: i
		}, l), {}, { index: o }, u), {}, { payload: t });
		return /*#__PURE__*/ W.createElement(N, yr({
			className: qe("recharts-polar-radius-axis-tick", lt(a)),
			key: `tick-${t.coordinate}`
		}, Be(e, t, o)), Nr(a, d, r ? r(t.value, o) : t.value));
	});
	return /*#__PURE__*/ W.createElement(N, { className: "recharts-polar-radius-axis-ticks" }, u);
}, Fr = (e) => {
	var t = e.radiusAxisId, n = yn((e) => e.axis, {
		stroke: e.stroke,
		strokeWidth: e.strokeWidth,
		strokeOpacity: e.strokeOpacity,
		strokeDasharray: e.strokeDasharray
	}, Dr), r = U(Jt), i = U((e) => Vn(e, "radiusAxis", t)), a = U((e) => Hn(e, "radiusAxis", t, !1));
	if (r == null || !a || !a.length || i == null) return null;
	var o = q(q(q({}, e), n), {}, { scale: i }, r), s = o.tick, c = o.axisLine;
	return /*#__PURE__*/ W.createElement(Fe, { zIndex: o.zIndex }, /*#__PURE__*/ W.createElement(N, { className: qe("recharts-polar-radius-axis", Er, o.className) }, c && Mr(o, a), s && Pr(o, a), /*#__PURE__*/ W.createElement(ue, jr(o.angle, o.cx, o.cy, a), /*#__PURE__*/ W.createElement(de, { label: o.label }), o.children)));
};
function Ir(e) {
	var t = Ut(e, Ze);
	return /*#__PURE__*/ W.createElement(W.Fragment, null, /*#__PURE__*/ W.createElement(Or, {
		domain: t.domain,
		id: t.radiusAxisId,
		scale: t.scale,
		type: t.type,
		dataKey: t.dataKey,
		unit: void 0,
		name: t.name,
		allowDuplicatedCategory: t.allowDuplicatedCategory,
		allowDataOverflow: t.allowDataOverflow,
		reversed: t.reversed,
		includeHidden: t.includeHidden,
		allowDecimals: t.allowDecimals,
		niceTicks: t.niceTicks ?? "auto",
		ticks: t.ticks,
		tickCount: t.tickCount,
		tick: t.tick
	}), /*#__PURE__*/ W.createElement(Fr, t));
}
Ir.displayName = "PolarRadiusAxis";
// node_modules/es-toolkit/dist/array/last.mjs
function Lr(e) {
	return e[e.length - 1];
}
// node_modules/es-toolkit/dist/compat/array/last.mjs
function Rr(e) {
	if (St(e) && e.length !== 0) return Lr(pr(e));
}
// node_modules/recharts/es6/state/selectors/radarSelectors.js
function zr(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Br(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? zr(Object(n), !0).forEach(function(t) {
			Vr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : zr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Vr(e, t, n) {
	return (t = Hr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Hr(e) {
	var t = Ur(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ur(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Wr = (e, t) => Vn(e, "radiusAxis", t), Gr = L([Wr], (e) => {
	if (e != null) return { scale: e };
}), Kr = L([Yt, Wr], (e, t) => {
	if (e != null && t != null) return Br(Br({}, e), {}, { scale: t });
}), qr = (e, t, n, r) => Hn(e, "radiusAxis", t, r), Jr = (e, t, n) => Wt(e, n), Yr = (e, t, n) => Vn(e, "angleAxis", n), Xr = L([Jr, Yr], (e, t) => {
	if (e != null && t != null) return Br(Br({}, e), {}, { scale: t });
}), Zr = (e, t, n, r) => Hn(e, "angleAxis", n, r), Qr = L([
	Jr,
	Yr,
	Jt,
	(e, t, n) => Gt(e, n)
], (e, t, n, r) => {
	if (n != null && t != null && r != null) return {
		scale: t,
		type: e.type,
		dataKey: e.dataKey,
		cx: n.cx,
		cy: n.cy,
		range: r
	};
}), $r = (e, t, n, r, i) => i, ei = L([
	qt,
	Kr,
	qr,
	Xr,
	Zr
], (e, t, n, r, i) => Ct(e, "radiusAxis") ? ct(t, n, !1) : ct(r, i, !1)), ti = L([qn, $r], (e, t) => {
	if (e != null) return e.find((e) => e.type === "radar" && t === e.id)?.dataKey;
}), ni = L([
	Gr,
	Qr,
	Kt,
	ti,
	ei
], (e, t, n, r, i) => {
	var a = n.chartData, o = n.dataStartIndex, s = n.dataEndIndex;
	if (e != null && t != null && a != null && i != null && r != null) return gi({
		radiusAxis: e,
		angleAxis: t,
		displayedData: a.slice(o, s + 1),
		dataKey: r,
		bandSize: i
	});
}), ri = [
	"id",
	"dotFill",
	"unthemedColors"
], ii = [
	"shape",
	"isRange",
	"connectNulls",
	"dotFill",
	"fillObject"
];
function ai() {
	return ai = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, ai.apply(null, arguments);
}
function oi(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function J(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? oi(Object(n), !0).forEach(function(t) {
			si(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : oi(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function si(e, t, n) {
	return (t = ci(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ci(e) {
	var t = li(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function li(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function ui(e, t) {
	if (e == null) return {};
	var n, r, i = di(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function di(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function fi(e, t) {
	return e && e !== "none" ? e : t;
}
var pi = (e, t, n) => {
	var r = e.dataKey, i = e.name, a = e.stroke, o = e.fill, s = e.legendType, c = e.hide, l = e.dot;
	return [{
		inactive: c,
		dataKey: r,
		type: s,
		dot: pt(l, {
			fill: t ?? o,
			stroke: a
		}, !1),
		color: fi(a, o),
		fill: n,
		value: gt(i, r),
		payload: e
	}];
}, mi = /*#__PURE__*/ W.memo((e) => {
	var t = e.dataKey, n = e.stroke, r = e.strokeWidth, i = e.fill, a = e.name, o = e.hide, s = e.tooltipType, c = e.id, l = {
		dataDefinedOnItem: void 0,
		getPosition: Mt,
		settings: {
			stroke: n,
			strokeWidth: r,
			fill: i,
			nameKey: void 0,
			dataKey: t,
			name: gt(a, t),
			hide: o,
			type: s,
			color: fi(n, i),
			unit: "",
			graphicalItemId: c,
			ignoreDataEntryColors: !0
		}
	};
	return /*#__PURE__*/ W.createElement(Ce, { tooltipEntrySettings: l });
});
function hi(e) {
	var t = e.points, n = e.props, r = n.dot, i = n.dataKey;
	n.id;
	var a = n.dotFill, o = n.unthemedColors, s = ui(n, ri), c = V(s);
	return /*#__PURE__*/ W.createElement(ee, {
		points: t,
		dot: r,
		className: "recharts-radar-dots",
		dotClassName: "recharts-radar-dot",
		dataKey: i,
		baseProps: J(J({}, c), {}, { fill: a ?? c.fill }),
		unthemedColors: o
	});
}
function gi(e) {
	var t = e.radiusAxis, n = e.angleAxis, r = e.displayedData, i = e.dataKey, a = e.bandSize, o = n.cx, s = n.cy, c = !1, l = [], u = n.range[0] > n.range[1], d = n.type !== "number" && u ? a ?? 0 : 0;
	r.forEach((e, r) => {
		var a = _t(e, n.dataKey, r), u = _t(e, i), f = (n.scale.map(a) ?? 0) + d, p = Array.isArray(u) ? Rr(u) : u, m = wt(p) ? NaN : t.scale.map(p) ?? 0;
		Array.isArray(u) && u.length >= 2 && (c = !0), l.push(J(J({}, B(o, s, m, f)), {}, {
			name: a,
			value: u,
			cx: o,
			cy: s,
			radius: m,
			angle: f,
			payload: e
		}));
	});
	var f = [];
	return c && l.forEach((e) => {
		if (Array.isArray(e.value)) {
			var n = e.value[0], r = wt(n) ? NaN : t.scale.map(n) ?? 0;
			f.push(J(J({}, e), {}, { radius: r }, B(o, s, r, e.angle)));
		} else f.push(e);
	}), {
		points: l,
		isRange: c,
		baseLinePoints: f
	};
}
function _i(e) {
	var t = e.showLabels, n = e.points, r = e.children, i = n.map((e) => {
		var t = {
			x: e.x,
			y: e.y,
			width: 0,
			lowerWidth: 0,
			upperWidth: 0,
			height: 0
		};
		return J(J({}, t), {}, {
			value: e.value ?? "",
			payload: e.payload,
			parentViewBox: void 0,
			viewBox: t,
			fill: void 0
		});
	});
	return /*#__PURE__*/ W.createElement(m, { value: t ? i : void 0 }, r);
}
function vi(e) {
	var t = e.points, n = e.baseLinePoints, r = e.props;
	if (t == null) return null;
	var i = r.shape, a = r.isRange, o = r.connectNulls;
	r.dotFill;
	var s = r.fillObject, c = ui(r, ii), l = s == null ? r.fill : ft(ht(r.id)), u = /*#__PURE__*/ W.isValidElement(i) ? /*#__PURE__*/ W.cloneElement(i, J(J({}, c), {}, {
		fill: l,
		points: t
	})) : typeof i == "function" ? i(J(J({}, c), {}, {
		fill: l,
		points: t
	})) : /*#__PURE__*/ W.createElement(zn, ai({}, tn(r), {
		fill: l,
		onMouseEnter: (e) => {
			var t = r.onMouseEnter;
			t && t(r, e);
		},
		onMouseLeave: (e) => {
			var t = r.onMouseLeave;
			t && t(r, e);
		},
		points: t,
		baseLinePoints: a ? n : void 0,
		connectNulls: o
	}));
	return /*#__PURE__*/ W.createElement(N, { className: "recharts-radar-polygon" }, u, /*#__PURE__*/ W.createElement(hi, {
		props: r,
		points: t
	}));
}
var yi = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [J(J({}, e.next), {}, {
	x: xt(e.prev.x, e.next.x, t),
	y: xt(e.prev.y, e.next.y, t)
})] : [J(J({}, e.next), {}, {
	x: xt(e.next.cx, e.next.x, t),
	y: xt(e.next.cy, e.next.y, t)
})]);
function bi(e) {
	var t = e.props, n = e.previousPointsRef, r = e.previousBaseLinePointsRef, i = t.points, a = t.baseLinePoints, o = t.isAnimationActive, s = t.animationBegin, c = t.animationDuration, u = t.animationEasing, d = t.animationMatchBy, f = t.animationInterpolateFn, p = t.onAnimationStart, m = t.onAnimationEnd, h = gn(t, r), g = h.startValue, _ = At(g ?? null, a, d), v = hn(p, m), y = v.isAnimating, b = v.handleAnimationStart, x = v.handleAnimationEnd, S = En();
	return S == null ? null : /*#__PURE__*/ W.createElement(_i, {
		showLabels: !y,
		points: i
	}, /*#__PURE__*/ W.createElement(l, {
		animationInput: t,
		animationIdPrefix: "recharts-radar-",
		items: i,
		previousItemsRef: n,
		isAnimationActive: o,
		animationBegin: s,
		animationDuration: c,
		animationEasing: u,
		onAnimationStart: b,
		onAnimationEnd: x,
		animationInterpolateFn: f,
		animationMatchBy: d,
		layout: S
	}, (e, n) => {
		var r = n === 1 ? a : f(_, n, S);
		return h.syncStepValue(r, n), /*#__PURE__*/ W.createElement(vi, {
			points: e,
			baseLinePoints: r,
			props: t
		});
	}), /*#__PURE__*/ W.createElement(oe, { label: t.label }), t.children);
}
function xi(e) {
	var t = (0, W.useRef)(void 0), n = (0, W.useRef)(void 0);
	return /*#__PURE__*/ W.createElement(bi, {
		props: e,
		previousPointsRef: t,
		previousBaseLinePointsRef: n
	});
}
var Si = {
	activeDot: !0,
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationMatchBy: jt,
	animationInterpolateFn: yi,
	dot: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	radiusAxisId: 0,
	zIndex: T.area
};
function Ci(e) {
	var t = e.hide, n = e.className, r = e.points;
	if (t) return null;
	var i = qe("recharts-radar", n);
	return /*#__PURE__*/ W.createElement(Fe, { zIndex: e.zIndex }, /*#__PURE__*/ W.createElement(N, { className: i }, e.fillObject != null && /*#__PURE__*/ W.createElement("defs", null, /*#__PURE__*/ W.createElement(k, {
		id: ht(e.id),
		fillObject: e.fillObject,
		color: e.fill
	})), /*#__PURE__*/ W.createElement(xi, e)), /*#__PURE__*/ W.createElement(s, {
		points: r,
		mainColor: fi(e.stroke, e.fill),
		itemDataKey: e.dataKey,
		activeDot: e.activeDot,
		themedActiveStyles: e.themedActiveStyles
	}));
}
function wi(e) {
	var t = wn(), n = U((n) => ni(n, e.radiusAxisId, e.angleAxisId, t, e.id));
	return n?.points == null ? null : /*#__PURE__*/ W.createElement(Ci, ai({}, e, {
		points: n?.points,
		baseLinePoints: n?.baseLinePoints,
		isRange: n?.isRange
	}));
}
function Ti(e) {
	var t = $t(e.fill), n = t.color, r = t.fillObject, i = J(J({}, e), {}, { fill: n }), a = On(), o = bn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? Si.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? Si.radiusAxisId
	}), s = Sn(o, i), c = Cn(o, i), l = r ?? c, u = An(s), d = yn(s, i, void 0), f = d?.strokeDasharray, p = Nn(i), m = Mn(s, i), h = J(J({}, i), {}, {
		dataKey: o,
		activeDot: i.activeDot,
		legendType: i.legendType ?? dt(i.dot),
		fill: i.fill ?? d?.fill,
		fillOpacity: i.fillOpacity ?? d?.fillOpacity,
		stroke: i.stroke ?? d?.stroke,
		strokeOpacity: i.strokeOpacity ?? d?.strokeOpacity,
		strokeWidth: i.strokeWidth ?? d?.strokeWidth,
		strokeDasharray: i.strokeDasharray ?? (Array.isArray(f) ? f.join(",") : f)
	}), g = Ut(h, Si), _ = i.fill ?? (a == null ? g.fill : fi(g.stroke, d?.fill)), v = kn(fi(g.stroke, g.fill));
	return /*#__PURE__*/ W.createElement(pe, {
		id: g.id,
		type: "radar"
	}, (e) => /*#__PURE__*/ W.createElement(W.Fragment, null, /*#__PURE__*/ W.createElement(xe, {
		type: "radar",
		id: e,
		data: void 0,
		dataKey: g.dataKey,
		hide: g.hide,
		angleAxisId: g.angleAxisId,
		radiusAxisId: g.radiusAxisId
	}), /*#__PURE__*/ W.createElement(Se, { legendPayload: pi(g, _, l) }), /*#__PURE__*/ W.createElement(mi, {
		dataKey: g.dataKey,
		stroke: g.stroke,
		strokeWidth: g.strokeWidth,
		fill: g.fill,
		name: g.name,
		hide: g.hide,
		tooltipType: g.tooltipType,
		id: e
	}), /*#__PURE__*/ W.createElement(w, { value: u }, /*#__PURE__*/ W.createElement(C, { value: v }, /*#__PURE__*/ W.createElement(wi, ai({}, g, {
		id: e,
		dotFill: _,
		fillObject: l,
		unthemedColors: p,
		themedActiveStyles: m
	}))))));
}
Ti.displayName = "Radar";
// node_modules/recharts/es6/chart/RadarChart.js
function Ei(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Di(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ei(Object(n), !0).forEach(function(t) {
			Oi(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ei(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Oi(e, t, n) {
	return (t = ki(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ki(e) {
	var t = Ai(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ai(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var ji = ["axis"], Mi = Di(Di({}, Kn), {}, {
	layout: "centric",
	startAngle: 90,
	endAngle: -270
}), Ni = /*#__PURE__*/ (0, W.forwardRef)((e, t) => {
	var n = Ut(e, Mi);
	return /*#__PURE__*/ W.createElement(Gn, {
		chartName: "RadarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: ji,
		tooltipPayloadSearcher: Ue,
		categoricalChartProps: n,
		ref: t
	});
}), Y = Vt(), Pi = W.memo(function({ cx: e, cy: t, dataKey: n, chartId: r, className: i, fillOpacity: a = 1, type: o = "default", maskId: s }) {
	let c = W.useId().replace(/:/g, ""), l = `url(#${r}-colors-${String(n)})`;
	if (e === void 0 || t === void 0) return null;
	switch (o) {
		case "border": return /* @__PURE__ */ (0, Y.jsx)(Ii, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		case "colored-border": return /* @__PURE__ */ (0, Y.jsx)(Li, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		default: return /* @__PURE__ */ (0, Y.jsx)(Fi, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
	}
}), Fi = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, Y.jsxs)("g", {
	className: a,
	mask: o ? `url(#${o})` : void 0,
	children: [/* @__PURE__ */ (0, Y.jsx)("defs", { children: /* @__PURE__ */ (0, Y.jsx)("clipPath", {
		id: `dot-clip-${n}`,
		children: /* @__PURE__ */ (0, Y.jsx)("circle", {
			cx: e,
			cy: t,
			r: 3
		})
	}) }), /* @__PURE__ */ (0, Y.jsx)("rect", {
		x: "0",
		y: t - 3,
		width: "100%",
		height: 6,
		fill: i,
		fillOpacity: r,
		clipPath: `url(#dot-clip-${n})`
	})]
}));
Fi.displayName = "DefaultDot";
var Ii = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, Y.jsxs)("g", {
	className: Je(a, "text-background"),
	mask: o ? `url(#${o})` : void 0,
	children: [
		/* @__PURE__ */ (0, Y.jsx)("defs", { children: /* @__PURE__ */ (0, Y.jsx)("clipPath", {
			id: `dot-clip-${n}`,
			children: /* @__PURE__ */ (0, Y.jsx)("circle", {
				cx: e,
				cy: t,
				r: 6
			})
		}) }),
		/* @__PURE__ */ (0, Y.jsx)("circle", {
			cx: e,
			cy: t,
			r: 6,
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, Y.jsx)("rect", {
			x: "0",
			y: t - 3.5,
			width: "100%",
			height: 7,
			fill: i,
			fillOpacity: r,
			clipPath: `url(#dot-clip-inner-${n})`
		}),
		/* @__PURE__ */ (0, Y.jsx)("defs", { children: /* @__PURE__ */ (0, Y.jsx)("clipPath", {
			id: `dot-clip-inner-${n}`,
			children: /* @__PURE__ */ (0, Y.jsx)("circle", {
				cx: e,
				cy: t,
				r: 3.5
			})
		}) })
	]
}));
Ii.displayName = "PrimaryBorderDot";
var Li = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, Y.jsxs)("g", {
	className: Je(a, "text-background"),
	mask: o ? `url(#${o})` : void 0,
	children: [
		/* @__PURE__ */ (0, Y.jsx)("defs", { children: /* @__PURE__ */ (0, Y.jsx)("clipPath", {
			id: `dot-clip-${n}`,
			children: /* @__PURE__ */ (0, Y.jsx)("circle", {
				cx: e,
				cy: t,
				r: 3.5
			})
		}) }),
		/* @__PURE__ */ (0, Y.jsx)("rect", {
			x: "0",
			y: t - 3 - .5,
			width: "100%",
			height: 7,
			fill: i,
			fillOpacity: r,
			clipPath: `url(#dot-clip-${n})`
		}),
		/* @__PURE__ */ (0, Y.jsx)("circle", {
			cx: e,
			cy: t,
			r: 2.5,
			fill: "currentColor"
		})
	]
}));
Li.displayName = "ColoredBorderDot";
// src/react/evilcharts/registry/charts/recharts-radar-chart.tsx
var Ri = 1, zi = .3, Bi = 6, Vi = 1500, Hi = "value", Ui = (0, W.createContext)(null);
function Wi() {
	let e = (0, W.use)(Ui);
	if (!e) throw Error("Radar chart parts (<Radar />, <PolarAngleAxis />, …) must be used within <EvilRadarChart />");
	return e;
}
function X({ config: e, data: t, children: n, className: r, chartProps: i, backgroundVariant: a, defaultSelectedDataKey: o = null, onSelectionChange: s, isLoading: c = !1, loadingPoints: l }) {
	let u = (0, W.useId)().replace(/:/g, ""), [d, f] = (0, W.useState)(o), p = ea(c, l), m = (0, W.useCallback)((e) => {
		f(e), s?.(e);
	}, [s]), _ = (0, W.useMemo)(() => ({
		config: e,
		isLoading: c,
		selectedDataKey: d,
		selectDataKey: m
	}), [
		e,
		c,
		d,
		m
	]);
	return /* @__PURE__ */ (0, Y.jsx)(Ui, {
		value: _,
		children: /* @__PURE__ */ (0, Y.jsxs)(g, {
			className: r,
			config: e,
			children: [/* @__PURE__ */ (0, Y.jsx)(se, { isLoading: c }), /* @__PURE__ */ (0, Y.jsxs)(Ni, {
				id: u,
				data: c ? p : t,
				...i,
				children: [
					a && /* @__PURE__ */ (0, Y.jsx)(h, { variant: a }),
					n,
					c && /* @__PURE__ */ (0, Y.jsx)(ta, {})
				]
			})]
		})
	});
}
var Gi = () => null, Ki = () => null, qi = (e, t, n, r) => {
	let i = !1, a = !1;
	return W.Children.forEach(e, (e) => {
		if ((0, W.isValidElement)(e)) {
			if (e.type === Gi) {
				let { variant: a } = e.props;
				i = /* @__PURE__ */ (0, Y.jsx)(Pi, {
					type: a,
					dataKey: n,
					chartId: t,
					fillOpacity: r
				});
			}
			if (e.type === Ki) {
				let { variant: i } = e.props;
				a = /* @__PURE__ */ (0, Y.jsx)(Pi, {
					type: i,
					dataKey: n,
					chartId: t,
					fillOpacity: r
				});
			}
		}
	}), {
		dot: i,
		activeDot: a
	};
}, Ji = ({ dataKey: e, colorsCount: t, opacities: n }) => t === 1 ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)("stop", {
	offset: "0%",
	stopColor: `var(--color-${e}-0)`,
	stopOpacity: n?.[0]
}), /* @__PURE__ */ (0, Y.jsx)("stop", {
	offset: "100%",
	stopColor: `var(--color-${e}-0)`,
	stopOpacity: n?.[n.length - 1]
})] }) : /* @__PURE__ */ (0, Y.jsx)(Y.Fragment, { children: Array.from({ length: t }, (r, i) => {
	let a = `${i / (t - 1) * 100}%`;
	return /* @__PURE__ */ (0, Y.jsx)("stop", {
		offset: a,
		stopColor: `var(--color-${e}-${i}, var(--color-${e}-0))`,
		stopOpacity: n?.[i]
	}, a);
}) }), Yi = ({ id: e, dataKey: t, config: n }) => {
	let r = ut(n[t] ?? {});
	return /* @__PURE__ */ (0, Y.jsx)("linearGradient", {
		id: `${e}-colors-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "0",
		children: /* @__PURE__ */ (0, Y.jsx)(Ji, {
			dataKey: t,
			colorsCount: r
		})
	});
}, Xi = ({ id: e, dataKey: t, config: n }) => {
	let r = ut(n[t] ?? {});
	return /* @__PURE__ */ (0, Y.jsx)("linearGradient", {
		id: `${e}-radar-stroke-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: /* @__PURE__ */ (0, Y.jsx)(Ji, {
			dataKey: t,
			colorsCount: r
		})
	});
}, Zi = ({ id: e, dataKey: t, config: n }) => {
	let r = ut(n[t] ?? {}), i = r === 1 ? [.8, .3] : Array.from({ length: r }, (e, t) => t === 0 ? .8 : .3);
	return /* @__PURE__ */ (0, Y.jsx)("radialGradient", {
		id: `${e}-radar-fill-${t}`,
		cx: "50%",
		cy: "50%",
		r: "50%",
		children: /* @__PURE__ */ (0, Y.jsx)(Ji, {
			dataKey: t,
			colorsCount: r,
			opacities: i
		})
	});
}, Qi = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, Y.jsxs)("filter", {
	id: `${e}-radar-glow-${t}`,
	x: "-50%",
	y: "-50%",
	width: "200%",
	height: "200%",
	children: [
		/* @__PURE__ */ (0, Y.jsx)("feGaussianBlur", {
			in: "SourceGraphic",
			stdDeviation: "4",
			result: "blur"
		}),
		/* @__PURE__ */ (0, Y.jsx)("feColorMatrix", {
			in: "blur",
			type: "matrix",
			values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.6 0",
			result: "glow"
		}),
		/* @__PURE__ */ (0, Y.jsxs)("feMerge", { children: [/* @__PURE__ */ (0, Y.jsx)("feMergeNode", { in: "glow" }), /* @__PURE__ */ (0, Y.jsx)("feMergeNode", { in: "SourceGraphic" })] })
	]
}), $i = (e) => [
	"A",
	"B",
	"C",
	"D",
	"E",
	"F"
].slice(0, e).map((e) => ({
	skill: e,
	[Hi]: 30 + Math.random() * 70
}));
function ea(e, t = Bi) {
	let [n, r] = (0, W.useState)(0);
	return (0, W.useEffect)(() => {
		if (!e) return;
		let t = setInterval(() => {
			r((e) => e + 1);
		}, Vi);
		return () => clearInterval(t);
	}, [e]), (0, W.useMemo)(() => $i(t), [t, n]);
}
var ta = () => /* @__PURE__ */ (0, Y.jsx)(Ti, {
	dataKey: Hi,
	stroke: "currentColor",
	strokeOpacity: .3,
	strokeWidth: 2,
	fill: "currentColor",
	fillOpacity: .1,
	dot: !1,
	isAnimationActive: !0,
	animationDuration: Vi,
	animationEasing: "ease-in-out"
});
X.Radar = function({ dataKey: e, variant: t = "filled", fillOpacity: n = zi, isGlowing: r = !1, isClickable: i = !1, children: a, radarProps: o }) {
	let { config: s, isLoading: c, selectedDataKey: l, selectDataKey: u } = Wi(), d = (0, W.useId)().replace(/:/g, "");
	if (c) return null;
	let f = i && l !== null && l !== e, p = {
		stroke: f ? .2 : 1,
		fill: f ? .1 : 1,
		dot: f ? .2 : 1
	}, m = t === "filled", { dot: h, activeDot: g } = qi(a, d, e, p.dot);
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(Ti, {
		dataKey: e,
		stroke: `url(#${d}-radar-stroke-${e})`,
		strokeOpacity: p.stroke,
		strokeWidth: Ri,
		fill: m ? `url(#${d}-radar-fill-${e})` : "none",
		fillOpacity: m ? n * p.fill : 0,
		dot: h,
		activeDot: g,
		filter: r ? `url(#${d}-radar-glow-${e})` : void 0,
		className: "transition-opacity duration-200",
		style: i ? { cursor: "pointer" } : void 0,
		onClick: () => {
			i && u(l === e ? null : e);
		},
		...o
	}), /* @__PURE__ */ (0, Y.jsxs)("defs", { children: [
		/* @__PURE__ */ (0, Y.jsx)(Yi, {
			id: d,
			dataKey: e,
			config: s
		}),
		/* @__PURE__ */ (0, Y.jsx)(Xi, {
			id: d,
			dataKey: e,
			config: s
		}),
		m && /* @__PURE__ */ (0, Y.jsx)(Zi, {
			id: d,
			dataKey: e,
			config: s
		}),
		r && /* @__PURE__ */ (0, Y.jsx)(Qi, {
			id: d,
			dataKey: e
		})
	] })] });
}, X.Dot = Gi, X.ActiveDot = Ki, X.PolarGrid = function({ gridType: e = "polygon", stroke: t = "currentColor", strokeOpacity: n = .2, strokeDasharray: r = "3 4", ...i }) {
	return /* @__PURE__ */ (0, Y.jsx)(fr, {
		gridType: e,
		stroke: t,
		strokeOpacity: n,
		strokeDasharray: r,
		...i
	});
}, X.PolarAngleAxis = function({ tick: e = {
	fill: "currentColor",
	fontSize: 12
}, tickLine: t = !1, ...n }) {
	let { isLoading: r } = Wi();
	return r ? null : /* @__PURE__ */ (0, Y.jsx)(Rn, {
		tick: e,
		tickLine: t,
		...n
	});
}, X.PolarRadiusAxis = function({ tick: e = {
	fill: "currentColor",
	fontSize: 10
}, tickLine: t = !1, axisLine: n = !1, ...r }) {
	let { isLoading: i } = Wi();
	return i ? null : /* @__PURE__ */ (0, Y.jsx)(Ir, {
		tick: e,
		tickLine: t,
		axisLine: n,
		...r
	});
}, X.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { isLoading: r, selectedDataKey: i } = Wi();
	return r ? null : /* @__PURE__ */ (0, Y.jsx)(x, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, Y.jsx)(S, {
			selected: i,
			roundness: t,
			variant: e
		})
	});
}, X.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { isLoading: i, selectedDataKey: a, selectDataKey: o } = Wi();
	return i ? null : /* @__PURE__ */ (0, Y.jsx)(v, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, Y.jsx)(y, {
			selected: a,
			onSelectChange: o,
			isClickable: r,
			variant: e
		})
	});
};
// src/react/taste/charts.tsx
function na(e) {
	let { x: t = 0, cx: n, textAnchor: r, payload: i, ...a } = e, o = String(i?.value ?? ""), s = typeof n == "number" ? n * 2 : 0, c = s ? r === "start" ? s - t : r === "end" ? t : 2 * Math.min(t, s - t) : 56;
	return /* @__PURE__ */ (0, Y.jsxs)("g", { children: [/* @__PURE__ */ (0, Y.jsx)("title", { children: o }), /* @__PURE__ */ (0, Y.jsx)(ke, {
		...a,
		x: t,
		textAnchor: r,
		fill: "currentColor",
		fontSize: 12,
		children: nt(o, c - 4)
	})] });
}
var ra = [
	"stroke-chart-1",
	"stroke-chart-2",
	"stroke-chart-3",
	"stroke-chart-4",
	"stroke-chart-5",
	"stroke-chart-6"
], ia = [
	"fill-chart-1",
	"fill-chart-2",
	"fill-chart-3",
	"fill-chart-4",
	"fill-chart-5",
	"fill-chart-6"
], aa = { radius: { value: {
	label: H("manage:tasteCharts.tagOccurrences"),
	colors: fn(p[3])
} }.value }, oa = (e, t) => Math.sqrt(e / t);
function sa({ rows: e, label: t }) {
	let n = It(e);
	if (!n.length) return null;
	let r = n[0].value, i = n.map((e) => ({
		...e,
		radius: oa(e.value, r)
	}));
	return /* @__PURE__ */ (0, Y.jsx)("div", {
		role: "img",
		"aria-label": H("manage:tasteCharts.radarSummary", {
			label: t,
			items: Dt(i.map((e) => e.name))
		}),
		children: /* @__PURE__ */ (0, Y.jsxs)(X, {
			data: i,
			config: aa,
			chartProps: { outerRadius: "58%" },
			className: "aspect-auto h-70 text-text-secondary",
			children: [
				/* @__PURE__ */ (0, Y.jsx)(X.PolarGrid, {}),
				/* @__PURE__ */ (0, Y.jsx)(X.PolarAngleAxis, {
					dataKey: "name",
					tick: /* @__PURE__ */ (0, Y.jsx)(na, {})
				}),
				/* @__PURE__ */ (0, Y.jsx)(X.PolarRadiusAxis, {
					domain: [0, 1],
					allowDecimals: !0,
					tick: !1
				}),
				/* @__PURE__ */ (0, Y.jsx)(X.Radar, { dataKey: "radius" }),
				/* @__PURE__ */ (0, Y.jsx)(b, { valueKey: "value" })
			]
		})
	});
}
function ca({ rows: e, label: t }) {
	let n = pn(e, 8);
	if (!n.length) return null;
	let r = Math.max(1, ...n.map((e) => e.value));
	return /* @__PURE__ */ (0, Y.jsx)("section", {
		"aria-label": t,
		className: "flex grow flex-col justify-center",
		children: /* @__PURE__ */ (0, Y.jsx)(Ln, {
			size: "compact",
			previewCount: 8,
			className: "flex flex-col gap-1",
			rows: n.map((e) => ({
				key: e.name,
				share: e.value / r * 100,
				name: e.name,
				value: Un(e.value)
			}))
		})
	});
}
function la({ flows: e }) {
	let [t, n] = (0, W.useState)(null), r = rt(e);
	if (!r) return null;
	let i = t?.node ?? null, a = (e, n) => t ? i === null ? t.label === n : e.source === i || e.target === i : !0;
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: f,
		children: [
			/* @__PURE__ */ (0, Y.jsx)(_, {
				title: H("manage:tasteCharts.creatorLeadSources"),
				figure: (t ? t.value : r.total).toLocaleString(),
				note: t ? t.label : H("manage:tasteCharts.leadsUnit", { count: r.total })
			}),
			/* @__PURE__ */ (0, Y.jsx)("ol", {
				"aria-label": H("manage:tasteCharts.sitesAndCreatorLeads"),
				className: "flex flex-col sm:hidden",
				children: [...r.links].sort((e, t) => t.value - e.value).map((e) => /* @__PURE__ */ (0, Y.jsxs)("li", {
					className: "flex items-baseline justify-between gap-3 border-b border-separator-border py-2 text-body-2-regular text-text-primary last:border-b-0",
					children: [/* @__PURE__ */ (0, Y.jsx)("span", {
						className: "min-w-0 wrap-anywhere",
						children: e.label
					}), /* @__PURE__ */ (0, Y.jsx)("b", {
						className: "shrink-0 text-body-2-medium tabular-nums",
						children: e.value.toLocaleString()
					})]
				}, e.key))
			}),
			/* @__PURE__ */ (0, Y.jsx)("div", {
				className: "min-w-0 max-sm:hidden",
				children: /* @__PURE__ */ (0, Y.jsxs)("svg", {
					viewBox: `0 0 ${O.width} ${r.height}`,
					fill: "none",
					role: "img",
					"aria-label": H("manage:tasteCharts.sitesAndCreatorLeads"),
					className: "block h-auto w-full",
					onPointerLeave: () => n(null),
					children: [/* @__PURE__ */ (0, Y.jsx)("g", { children: r.links.map((e) => /* @__PURE__ */ (0, Y.jsx)("path", {
						d: e.d,
						strokeWidth: e.width,
						tabIndex: 0,
						role: "img",
						"aria-label": H("manage:tasteCharts.leadCount", {
							name: e.label,
							count: e.value
						}),
						fillOpacity: 0,
						strokeOpacity: a(e, e.label) ? .55 : .08,
						className: R("outline-none transition-opacity", ra[e.color]),
						onPointerEnter: () => n({
							value: e.value,
							label: e.label,
							node: null
						}),
						onFocus: () => n({
							value: e.value,
							label: e.label,
							node: null
						}),
						onBlur: () => n(null)
					}, e.key)) }), /* @__PURE__ */ (0, Y.jsx)("g", { children: r.nodes.map((e) => /* @__PURE__ */ (0, Y.jsxs)("g", {
						tabIndex: 0,
						role: "img",
						"aria-label": H("manage:tasteCharts.leadCount", {
							name: e.name,
							count: e.value
						}),
						className: "outline-none focus-visible:opacity-100",
						onPointerEnter: () => n({
							value: e.value,
							label: e.name,
							node: e.index
						}),
						onFocus: () => n({
							value: e.value,
							label: e.name,
							node: e.index
						}),
						onBlur: () => n(null),
						children: [/* @__PURE__ */ (0, Y.jsx)("rect", {
							x: e.x,
							y: e.y,
							width: 10,
							height: e.height,
							rx: 5,
							className: e.side === "source" ? ia[e.color] : "fill-text-secondary"
						}), /* @__PURE__ */ (0, Y.jsxs)("text", {
							x: re[e.side],
							y: e.y + e.height / 2,
							textAnchor: e.side === "source" ? "end" : "start",
							dominantBaseline: "middle",
							className: t?.node === e.index ? "fill-text-primary text-caption-1-medium" : "fill-text-secondary text-caption-1-regular",
							children: [it(e.name), /* @__PURE__ */ (0, Y.jsx)("tspan", {
								x: re[e.side],
								dy: 15,
								className: "fill-text-primary text-caption-1-medium tabular-nums",
								children: e.side === "source" ? e.value.toLocaleString() : `${e.value.toLocaleString()} · ${e.share.toFixed(1)}%`
							})]
						})]
					}, e.id)) })]
				})
			}),
			/* @__PURE__ */ (0, Y.jsxs)("footer", {
				className: "flex justify-between gap-3 text-caption-1-regular text-text-secondary max-sm:hidden",
				children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: H("manage:tasteCharts.sourceSites") }), /* @__PURE__ */ (0, Y.jsx)("span", { children: H("manage:tasteCharts.creatorsLeadShare") })]
			})
		]
	});
}
// src/react/taste/browser-sources.tsx
var ua = Ke({
	variant: "raised",
	radius: "tile",
	padding: "tile",
	className: "flex items-center gap-3"
});
function da({ browsers: e, sources: t, range: n, children: r }) {
	let [i, a] = (0, W.useState)(!1), [o, s] = (0, W.useState)(null), [c, l] = (0, W.useState)(""), d = c.trim().replaceAll("\\", "/").replace(/\/(?:History|HistoryEx|History\.db|places\.sqlite|Bookmarks)$/i, "").replace(/\/+$/, ""), f = e.find((e) => {
		let t = e.path.replaceAll("\\", "/").replace(/\/+$/, "");
		return d === t || e.automatic && d.startsWith(t + "/");
	})?.name || d.split("/").at(-1) || "", p = Tn({
		mutationFn: () => He(le, {
			initial: c,
			purpose: "browser-file"
		}, "POST"),
		onSuccess: (e) => {
			e.path && l(e.path);
		}
	}), m = Tn({
		mutationFn: (e) => Ye(e, n),
		onSuccess: (e) => {
			Pt.setQueryData(sn(n), e.dashboard), a(!1), s(null), l(""), p.reset();
		}
	});
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: Ke({ className: "flex flex-col gap-4" }),
		"aria-label": H("manage:tasteSources.dataSources"),
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, Y.jsx)("h3", {
					className: "text-title-2-medium text-text-primary",
					children: H("manage:tasteSources.dataSources")
				}), /* @__PURE__ */ (0, Y.jsx)(u, {
					variant: "secondary",
					onClick: () => a(!0),
					disabled: i,
					children: H("manage:tasteSources.addBrowser")
				})]
			}),
			m.error ? /* @__PURE__ */ (0, Y.jsx)(P, {
				tone: "error",
				children: z(m.error)
			}) : null,
			i ? /* @__PURE__ */ (0, Y.jsxs)("form", {
				className: "flex flex-col gap-3",
				onSubmit: (e) => {
					e.preventDefault(), !m.isPending && !p.isPending && m.mutate({
						operation: "add",
						name: o?.trim() || "",
						path: c
					});
				},
				children: [
					/* @__PURE__ */ (0, Y.jsx)(Yn, {
						label: H("manage:tasteSources.profilePath"),
						value: c,
						onChange: l,
						maxLength: 1024,
						isRequired: !0,
						isDisabled: m.isPending,
						hint: H("manage:tasteSources.profilePathHint")
					}),
					/* @__PURE__ */ (0, Y.jsx)("div", { children: /* @__PURE__ */ (0, Y.jsx)(u, {
						type: "button",
						size: "small",
						variant: "secondary",
						onClick: () => p.mutate(),
						disabled: m.isPending || p.isPending,
						...F(p.isPending),
						children: H("manage:tasteSources.pickHistoryFile")
					}) }),
					p.data?.mode === "manual" ? /* @__PURE__ */ (0, Y.jsx)(P, {
						tone: "neutral",
						children: H("manage:tasteSources.manualHistoryPath")
					}) : null,
					p.error ? /* @__PURE__ */ (0, Y.jsx)(P, {
						tone: "error",
						children: z(p.error)
					}) : null,
					/* @__PURE__ */ (0, Y.jsx)(ae, {
						label: H("manage:tasteSources.browserName"),
						value: o ?? f.slice(0, 80),
						onChange: s,
						maxLength: 80,
						isDisabled: m.isPending
					}),
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, Y.jsx)(u, {
							variant: "ghost",
							disabled: m.isPending || p.isPending,
							onClick: () => {
								a(!1), l(""), s(null), p.reset(), m.reset();
							},
							children: H("manage:shared.cancel")
						}), /* @__PURE__ */ (0, Y.jsx)(u, {
							type: "submit",
							variant: "secondary",
							disabled: !c.trim() || p.isPending,
							...F(m.isPending),
							children: H("manage:shared.add")
						})]
					})
				]
			}) : null,
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "inline-grid w-full min-w-0 gap-2 sm:grid-cols-2",
				children: [r, e.map((e) => {
					let n = t.filter((t) => e.source_keys?.includes(t.source_key)), r = n.reduce((e, t) => e + (t.visits || 0), 0), i = n.reduce((e, t) => e + (t.bookmarks || 0), 0);
					return /* @__PURE__ */ (0, Y.jsxs)("div", {
						"data-taste-source": "browser",
						className: ua,
						children: [
							/* @__PURE__ */ (0, Y.jsx)("span", {
								className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
								children: /* @__PURE__ */ (0, Y.jsx)(Jn, { name: e.name })
							}),
							/* @__PURE__ */ (0, Y.jsxs)("div", {
								className: "flex min-w-0 grow flex-col gap-0.5",
								children: [
									/* @__PURE__ */ (0, Y.jsx)("b", {
										className: "text-body-2-medium break-words text-text-primary",
										children: e.name
									}),
									/* @__PURE__ */ (0, Y.jsx)("span", {
										className: "break-all text-caption-1-regular text-text-secondary",
										children: e.path
									}),
									/* @__PURE__ */ (0, Y.jsx)("span", {
										className: "text-caption-1-regular text-text-secondary",
										children: e.enabled ? e.available ? H("manage:tasteSources.profileCount", { count: e.profiles }) : H("manage:tasteSources.profileUnavailable") : H("manage:tasteSources.readingStopped")
									}),
									n.length ? /* @__PURE__ */ (0, Y.jsxs)("span", {
										className: "text-caption-1-regular text-text-secondary",
										children: [
											H("manage:tasteSources.historyCount", { count: r }),
											" · ",
											H("manage:tasteSources.bookmarkCount", { count: i })
										]
									}) : null
								]
							}),
							/* @__PURE__ */ (0, Y.jsxs)("span", {
								className: "flex shrink-0 gap-1",
								children: [/* @__PURE__ */ (0, Y.jsx)(u, {
									variant: "secondary",
									size: "small",
									...F(m.isPending),
									iconOnly: !0,
									leadingIcon: e.enabled ? ce : A,
									"aria-label": `${e.enabled ? H("manage:tasteSources.stopReading") : H("manage:customSources.enable")} ${e.name}`,
									onClick: () => m.mutate({
										operation: e.enabled ? "disable" : "enable",
										id: e.id
									})
								}), /* @__PURE__ */ (0, Y.jsx)(u, {
									variant: "secondary",
									size: "small",
									iconOnly: !0,
									leadingIcon: E,
									...F(m.isPending),
									"aria-label": H("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
									onClick: () => {
										Xe({
											title: H("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
											body: H("manage:tasteSources.deleteBrowserBody"),
											confirmLabel: H("manage:tasteSources.deleteBrowser"),
											danger: !0,
											holdToConfirm: !0,
											onConfirm: () => m.mutateAsync({
												operation: "delete_browser",
												id: e.id
											})
										});
									}
								})]
							})
						]
					}, e.id);
				})]
			})
		]
	});
}
// src/react/taste/taste-page.tsx
var fa = 10, pa = Ke({ className: "flex flex-col gap-4" }), ma = Ke({
	variant: "raised",
	radius: "tile",
	padding: "tile"
}), ha = H("manage:taste.readHistoryTooltip"), ga = H("manage:taste.noSourceHint"), _a = H("manage:taste.noLeadHint"), va = H("manage:taste.noCategoryHint"), ya = H("manage:taste.gapHint"), ba = H("manage:taste.noBrowserTagHint"), xa = H("manage:taste.noBrowserCreatorHint"), Sa = H("manage:taste.noDomainHint"), Ca = H("manage:taste.noPeachTagHint"), wa = H("manage:taste.noPeachCreatorHint"), Ta = H("manage:taste.noPeachActressHint"), Ea = H("manage:taste.guideLocal"), Da = H("manage:taste.guideRemote"), Oa = H("manage:taste.guideRefresh"), ka = H("manage:taste.removeSourceBody"), Aa = "peach-taste-guide-dismissed", ja = "\0", Ma = (e, t) => {
	let [n = "", r = ""] = e.split(ja);
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
		n,
		t,
		r
	] });
}, Na = (0, W.createContext)(/* @__PURE__ */ (0, Y.jsx)(d, {
	size: "small",
	href: "/",
	children: H("manage:shared.browseCollection")
}));
function Pa() {
	return (0, W.useContext)(Na);
}
function Z({ icon: e, term: t, figure: n, detail: r, accent: i, onOpen: a }) {
	let o = /* @__PURE__ */ (0, Y.jsx)(Fn, {
		icon: e,
		label: t,
		figure: n,
		accent: i,
		meta: r
	});
	return a ? /* @__PURE__ */ (0, Y.jsx)(we, {
		onPress: a,
		children: o
	}) : o;
}
var Q = "scroll-mt-20 outline-none";
function $(e) {
	let t = document.getElementById(e);
	if (!t) return;
	let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	t.scrollIntoView({
		behavior: n ? "auto" : "smooth",
		block: "start"
	}), t.hasAttribute("tabindex") || t.setAttribute("tabindex", "-1"), t.focus({ preventScroll: !0 });
}
function Fa(e) {
	return e.slice(0, 3).map((e) => e.name).filter(Boolean).join(H("shell:format.listSeparator"));
}
function Ia({ name: e, domain: t }) {
	return /* @__PURE__ */ (0, Y.jsxs)("span", {
		className: "relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-background-tertiary-default text-caption-1-medium text-text-secondary",
		children: [tt(e).toUpperCase(), /* @__PURE__ */ (0, Y.jsx)(j, {
			src: Qt({ domain: t }),
			alt: "",
			loading: "lazy",
			width: 20,
			height: 20,
			className: "absolute size-5 object-contain"
		})]
	});
}
function La({ html: e }) {
	return /* @__PURE__ */ (0, Y.jsx)("span", {
		className: R("relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary", M),
		dangerouslySetInnerHTML: { __html: e }
	});
}
function Ra({ rows: e, kind: t, visual: n, empty: r, onSignal: i }) {
	if (!e.length) return /* @__PURE__ */ (0, Y.jsx)(ne, {
		size: "compact",
		icon: Nt,
		title: H("manage:taste.notEnoughData"),
		actions: /* @__PURE__ */ (0, Y.jsx)(Pa, {}),
		children: r
	});
	let a = Rt(e);
	return /* @__PURE__ */ (0, Y.jsx)(Ln, {
		previewCount: fa,
		ranked: !0,
		className: "inline-grid w-full gap-x-7 gap-y-2 sm:grid-cols-2",
		rows: e.map((e, r) => {
			let o = String(e.source_domain || "");
			return {
				key: `${e.name}:${r}`,
				share: a[r] ?? 0,
				name: e.name,
				detail: Lt(e),
				leading: /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
					n === "domain" ? /* @__PURE__ */ (0, Y.jsx)(Ia, {
						name: e.name,
						domain: e.name
					}) : null,
					n === "creator" && !e.entity_id && !e.has_avatar && o ? /* @__PURE__ */ (0, Y.jsx)(Ia, {
						name: e.name,
						domain: o
					}) : null,
					n !== "none" && n !== "domain" && (e.entity_id || e.has_avatar || !o) ? /* @__PURE__ */ (0, Y.jsx)(La, { html: We(e.name, e.entity_id ? {
						id: e.entity_id,
						has_image: !!e.has_image,
						image_version: e.image_version,
						avatar_focus: e.avatar_focus,
						avatar_stand_in: e.avatar_stand_in
					} : null, e.has_avatar ? e.representative_asset_id ?? null : null, n === "creator" ? "creator" : t || "performer") }) : null
				] }),
				onPress: t && e.peach_items ? () => i(t, e.name) : void 0
			};
		})
	});
}
function za({ label: e, panels: i, onSignal: a, id: o, selected: s, onSelect: c }) {
	return /* @__PURE__ */ (0, Y.jsxs)(r, {
		id: o,
		selectedKey: s,
		onSelectionChange: c ? (e) => c(String(e)) : void 0,
		className: R(Ke({ padding: "none" }), "flex flex-col", o && Q),
		children: [/* @__PURE__ */ (0, Y.jsx)("div", {
			className: "px-4 pt-3",
			children: /* @__PURE__ */ (0, Y.jsx)(ve, {
				"aria-label": e,
				className: ge,
				children: i.map((e) => /* @__PURE__ */ (0, Y.jsx)(n, {
					id: e.id,
					className: he,
					children: e.name
				}, e.id))
			})
		}), i.map((e) => /* @__PURE__ */ (0, Y.jsx)(t, {
			id: e.id,
			className: "px-4 pt-3.5 pb-4",
			children: /* @__PURE__ */ (0, Y.jsx)(Ra, {
				...e.props,
				onSignal: a
			})
		}, e.id))]
	});
}
function Ba({ data: t, onSignal: n, navigate: r }) {
	let i = t.analysis;
	if (!i?.headline) return null;
	let a = i.confidence || {}, o = [...(i.explore || []).map((e) => ({
		key: `tag:${e.tag}`,
		title: I(e, "title"),
		detail: I(e, "detail"),
		act: () => n("tag", e.tag)
	})), ...(i.next_steps || []).map((e) => ({
		key: `route:${e.route}`,
		title: I(e, "title"),
		detail: I(e, "detail"),
		act: () => r(e.route)
	}))];
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: pa,
		"aria-label": H("manage:taste.summary"),
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("header", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, Y.jsx)("h3", {
						className: "text-title-2-medium text-text-primary",
						children: H("manage:taste.summary")
					}),
					/* @__PURE__ */ (0, Y.jsx)("p", {
						className: "max-w-prose text-title-2-regular wrap-anywhere text-text-primary",
						children: I(i, "headline")
					}),
					/* @__PURE__ */ (0, Y.jsxs)("p", {
						className: "flex flex-wrap items-center gap-2 text-body-2-regular text-text-secondary",
						children: [/* @__PURE__ */ (0, Y.jsx)("i", {
							"aria-hidden": !0,
							className: R("size-2 shrink-0 rounded-full", a.level === "high" ? "bg-status-lime-text" : a.level === "medium" ? "bg-status-yellow-text" : "bg-text-tertiary")
						}), /* @__PURE__ */ (0, Y.jsx)("span", {
							className: "min-w-0 wrap-anywhere",
							children: I(a, "label") || H("manage:taste.stillLearning")
						})]
					})
				]
			}),
			i.points?.length ? /* @__PURE__ */ (0, Y.jsx)("div", {
				className: "inline-grid w-full gap-3 sm:grid-cols-2",
				children: i.points.map((t) => /* @__PURE__ */ (0, Y.jsxs)("div", {
					className: R(ma, "flex flex-col gap-1"),
					children: [/* @__PURE__ */ (0, Y.jsx)("span", {
						className: "text-caption-1-regular text-text-secondary",
						children: I(t, "label")
					}), t.items?.length ? /* @__PURE__ */ (0, Y.jsx)("ul", {
						className: "flex flex-wrap gap-1.5",
						"aria-label": I(t, "label"),
						children: t.items.map((t) => /* @__PURE__ */ (0, Y.jsx)("li", {
							className: "min-w-0",
							children: /* @__PURE__ */ (0, Y.jsxs)(e, {
								"data-media-tag": "",
								"data-tag": t.name,
								"aria-label": H("manage:taste.openPreferredTag", {
									tag: t.name,
									count: t.count
								}),
								onPress: () => n("tag", t.name),
								children: [t.name, /* @__PURE__ */ (0, Y.jsx)("span", {
									className: "ms-1 tabular-nums opacity-60",
									children: t.count.toLocaleString()
								})]
							})
						}, t.name))
					}) : /* @__PURE__ */ (0, Y.jsx)("span", {
						className: "text-body-2-regular break-words text-text-primary",
						children: I(t, "text")
					})]
				}, t.label))
			}) : null,
			o.length ? /* @__PURE__ */ (0, Y.jsx)("div", {
				className: "flex flex-col gap-2",
				children: o.map((e) => /* @__PURE__ */ (0, Y.jsxs)("button", {
					type: "button",
					onClick: e.act,
					className: R(ma, "flex w-full cursor-pointer items-center gap-3 text-left outline-none hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring"),
					children: [/* @__PURE__ */ (0, Y.jsxs)("span", {
						className: "flex min-w-0 grow flex-col gap-1",
						children: [/* @__PURE__ */ (0, Y.jsx)("b", {
							className: "text-body-2-medium wrap-anywhere text-text-primary",
							children: e.title
						}), /* @__PURE__ */ (0, Y.jsx)("small", {
							className: "text-caption-1-regular wrap-anywhere text-text-secondary",
							children: e.detail
						})]
					}), /* @__PURE__ */ (0, Y.jsx)(Ft, {
						"aria-hidden": !0,
						className: "size-4 shrink-0 text-text-tertiary"
					})]
				}, e.key))
			}) : /* @__PURE__ */ (0, Y.jsx)(ne, {
				size: "compact",
				icon: Nt,
				title: H("manage:taste.nothingToExplore"),
				actions: /* @__PURE__ */ (0, Y.jsx)(d, {
					size: "small",
					href: "/",
					children: H("manage:shared.browseCollection")
				}),
				children: _a
			})
		]
	});
}
function Va({ onboarding: e, done: t }) {
	let [n, r] = (0, W.useState)(() => {
		try {
			return localStorage.getItem(Aa) === "1";
		} catch {
			return !1;
		}
	});
	return t || n ? null : /* @__PURE__ */ (0, Y.jsx)("div", {
		"data-history-guide": "",
		className: "min-w-0 [&_summary]:min-h-9 [&_summary]:w-fit [&_summary]:gap-2",
		children: /* @__PURE__ */ (0, Y.jsxs)(D, {
			trailing: !0,
			summary: H("manage:taste.importGuide"),
			defaultOpen: e,
			children: [
				/* @__PURE__ */ (0, Y.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Ea
				}),
				/* @__PURE__ */ (0, Y.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Da
				}),
				/* @__PURE__ */ (0, Y.jsxs)("ul", {
					className: "flex list-disc flex-col gap-1 pl-5 text-body-2-regular text-text-secondary",
					children: [/* @__PURE__ */ (0, Y.jsx)("li", { children: Ma(H("manage:taste.guideChrome", { link: ja }), /* @__PURE__ */ (0, Y.jsxs)("a", {
						href: "https://takeout.google.com/",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
						children: ["Google Takeout", /* @__PURE__ */ (0, Y.jsx)(Ne, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) }), /* @__PURE__ */ (0, Y.jsx)("li", { children: Ma(H("manage:taste.guideOther", { link: ja }), /* @__PURE__ */ (0, Y.jsxs)("a", {
						href: "https://github.com/purarue/browserexport",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
						children: ["browserexport", /* @__PURE__ */ (0, Y.jsx)(Ne, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) })]
				}),
				/* @__PURE__ */ (0, Y.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Oa
				}),
				/* @__PURE__ */ (0, Y.jsx)("span", {
					className: "self-start",
					children: /* @__PURE__ */ (0, Y.jsx)(u, {
						variant: "secondary",
						size: "small",
						onClick: () => {
							try {
								localStorage.setItem(Aa, "1");
							} catch {}
							r(!0);
						},
						children: H("manage:shared.skip")
					})
				})
			]
		})
	});
}
function Ha({ busy: e, onRefresh: t, onImport: n, onImportBookmarks: r }) {
	let [s, c] = (0, W.useState)(!1);
	return /* @__PURE__ */ (0, Y.jsx)(Y.Fragment, { children: /* @__PURE__ */ (0, Y.jsxs)("span", {
		"data-guide-target": "history-import",
		"data-split-size": "small",
		"data-button-group": !0,
		"data-split-button": !0,
		"data-variant": "primary",
		children: [/* @__PURE__ */ (0, Y.jsxs)(je, { children: [/* @__PURE__ */ (0, Y.jsx)(i, { children: /* @__PURE__ */ (0, Y.jsx)(u, {
			size: "small",
			leadingIcon: te,
			onClick: t,
			...F(e),
			children: H("manage:taste.readBrowserHistory")
		}) }), /* @__PURE__ */ (0, Y.jsx)(Ae, {
			size: "md",
			children: ha
		})] }), /* @__PURE__ */ (0, Y.jsxs)(a, {
			label: H("manage:taste.moreHistoryOptions"),
			className: "w-52",
			isOpen: s,
			onOpenChange: (t) => c(t && !e),
			trigger: /* @__PURE__ */ (0, Y.jsx)(u, {
				size: "small",
				iconOnly: !0,
				leadingIcon: Qe,
				"aria-label": H("manage:taste.moreHistoryOptions"),
				...F(e)
			}),
			children: [
				/* @__PURE__ */ (0, Y.jsx)(o, {
					id: "refresh",
					icon: /* @__PURE__ */ (0, Y.jsx)(te, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}),
					onAction: t,
					children: H("manage:taste.readBrowserHistory")
				}),
				/* @__PURE__ */ (0, Y.jsx)(o, {
					id: "import",
					icon: /* @__PURE__ */ (0, Y.jsx)(me, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}),
					onAction: n,
					children: H("manage:taste.importHistoryFile")
				}),
				/* @__PURE__ */ (0, Y.jsx)(o, {
					id: "bookmarks",
					icon: /* @__PURE__ */ (0, Y.jsx)(ot, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}),
					onAction: r,
					children: H("manage:taste.importBookmarksFile")
				})
			]
		})]
	}) });
}
function Ua({ sources: e, browsers: t, window: n, toast: r, emptyActions: i }) {
	let a = Tn({
		mutationFn: (e) => Bt(e, n),
		onSuccess: (e) => {
			Pt.setQueryData(sn(n), e.dashboard), r(H("manage:taste.sourceRemoved"));
		}
	});
	return /* @__PURE__ */ (0, Y.jsxs)(da, {
		browsers: t,
		sources: e,
		range: n,
		children: [a.error ? /* @__PURE__ */ (0, Y.jsx)("div", {
			className: "sm:col-span-2",
			children: /* @__PURE__ */ (0, Y.jsx)(P, {
				tone: "error",
				children: z(a.error)
			})
		}) : null, e.length ? /* @__PURE__ */ (0, Y.jsx)(Y.Fragment, { children: e.filter((e) => !t.some((t) => t.source_keys?.includes(e.source_key))).map((e) => /* @__PURE__ */ (0, Y.jsxs)("div", {
			"data-taste-source": "import",
			className: ua,
			children: [
				/* @__PURE__ */ (0, Y.jsx)("span", {
					className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
					children: e.browser === "browserexport" ? /* @__PURE__ */ (0, Y.jsx)(me, {
						"aria-hidden": !0,
						className: "size-4"
					}) : /* @__PURE__ */ (0, Y.jsx)(Ie, {
						"aria-hidden": !0,
						className: "size-4"
					})
				}),
				/* @__PURE__ */ (0, Y.jsxs)("span", {
					className: "flex min-w-0 grow flex-col gap-0.5",
					children: [/* @__PURE__ */ (0, Y.jsx)("b", {
						className: "min-w-0 text-body-2-medium break-words text-text-primary",
						children: e.profile
					}), /* @__PURE__ */ (0, Y.jsx)("small", {
						className: "min-w-0 text-caption-1-regular break-words text-text-secondary",
						children: H(e.bookmarks ? "manage:taste.importedBookmarks" : "manage:taste.importedHistory", {
							host: e.host,
							count: Number(e.visits || e.bookmarks || 0)
						})
					})]
				}),
				/* @__PURE__ */ (0, Y.jsx)(u, {
					variant: "secondary",
					size: "small",
					"aria-label": H("manage:taste.removeSourceLabel", { source: e.profile }),
					className: "shrink-0",
					iconOnly: !0,
					leadingIcon: E,
					...F(a.isPending),
					onClick: () => {
						a.isPending || Xe({
							title: H("manage:taste.removeSource"),
							body: ka,
							confirmLabel: H("manage:taste.removeSource"),
							holdToConfirm: !0,
							onConfirm: () => a.mutateAsync(e.source_key)
						});
					}
				})
			]
		}, e.source_key)) }) : t.length ? null : /* @__PURE__ */ (0, Y.jsx)(ne, {
			size: "compact",
			icon: Ie,
			title: H("manage:taste.noSourcesTitle"),
			actions: i,
			children: ga
		})]
	});
}
function Wa(e) {
	let { onSignal: i, navigate: a, toast: o, onboarding: s } = e, [l, f] = (0, W.useState)("all"), [p, m] = (0, W.useState)("browser"), [h, g] = (0, W.useState)("tags"), _ = (0, W.useRef)(null), v = (0, W.useRef)(null), y = Dn({
		queryKey: sn(l),
		queryFn: ({ signal: e }) => $e(l, e),
		placeholderData: Ot,
		refetchInterval: ln
	}), { job: b, running: x, outcome: S, start: C } = vn({
		queryKey: Te,
		queryFn: ({ signal: e }) => et(e),
		start: () => en(l),
		taskKey: Ee,
		onFinish: (e) => {
			e.status !== "failed" && (Pt.invalidateQueries({ queryKey: ["taste"] }), o(e.warnings?.length ? H("manage:taste.partialHistory") : H("manage:taste.analysisUpdated")));
		}
	}), w = Tn({
		mutationFn: (e) => $e(e, void 0, !0),
		onSuccess: (e, t) => {
			Pt.setQueryData(sn(t), e);
		}
	}), [T, E] = (0, W.useState)(null), D = Tn({
		mutationFn: (e) => bt(e, E),
		onSuccess: (e) => {
			Pt.setQueryData(sn("all"), e.dashboard), f("all"), o(H("manage:taste.dataImported"));
		}
	}), ee = (e) => {
		D.isPending || (D.reset(), E(null), D.mutate(e));
	}, te = (e) => {
		let t = e.currentTarget.files?.[0];
		e.currentTarget.value = "", t && ee(t);
	}, re = () => {
		x || C.isPending || (C.reset(), C.mutate());
	}, O = y.data;
	if (y.isPending) return /* @__PURE__ */ (0, Y.jsx)("div", {
		role: "status",
		"aria-label": H("shell:spinner.loading"),
		dangerouslySetInnerHTML: { __html: un() }
	});
	if (!O) return /* @__PURE__ */ (0, Y.jsx)(Wn, { children: /* @__PURE__ */ (0, Y.jsx)(P, {
		tone: "error",
		title: H("manage:taste.loadFailedTitle"),
		children: y.error ? z(y.error) : H("manage:taste.loadFailedBody")
	}) });
	let k = O.summary || {}, A = O.coverage || {}, j = O.rankings || {}, ae = O.storage || {}, M = an(j.browser_categories || []), oe = It(M).length > 0, N = O.gaps || [], se = A.tagged || 0, ce = A.identified || 0, le = C.error ? z(C.error) : D.error ? z(D.error) : w.error ? z(w.error) : S?.status === "failed" ? Et(S, "error") || H("manage:taste.readNotFound") : "", ue = /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "flex flex-wrap justify-center gap-2",
		children: [/* @__PURE__ */ (0, Y.jsx)(u, {
			variant: "secondary",
			...F(x || C.isPending || D.isPending),
			onClick: re,
			children: H("manage:taste.readBrowserHistory")
		}), /* @__PURE__ */ (0, Y.jsx)(u, {
			variant: "secondary",
			...F(D.isPending),
			onClick: () => _.current?.click(),
			children: H("manage:taste.importHistoryFile")
		})]
	});
	return /* @__PURE__ */ (0, Y.jsx)(Wn, { children: /* @__PURE__ */ (0, Y.jsxs)(Na, {
		value: l === "all" ? p === "peach" ? /* @__PURE__ */ (0, Y.jsx)(d, {
			size: "small",
			variant: "secondary",
			href: "/",
			children: H("manage:shared.browseCollection")
		}) : ue : /* @__PURE__ */ (0, Y.jsx)(u, {
			size: "small",
			variant: "secondary",
			onClick: () => f("all"),
			children: H("manage:taste.viewAllTime")
		}),
		children: [
			/* @__PURE__ */ (0, Y.jsxs)(r, {
				selectedKey: p,
				onSelectionChange: (e) => m(String(e)),
				className: "flex flex-col gap-5",
				children: [
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, Y.jsxs)(ve, {
							"aria-label": H("manage:taste.evidenceLabel"),
							className: ge,
							children: [/* @__PURE__ */ (0, Y.jsx)(n, {
								id: "peach",
								className: he,
								children: H("manage:taste.peachActivity")
							}), /* @__PURE__ */ (0, Y.jsx)(n, {
								id: "browser",
								className: he,
								children: H("manage:taste.browserHistory")
							})]
						}), /* @__PURE__ */ (0, Y.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, Y.jsx)(ye, {
								"aria-label": H("manage:taste.rangeLabel"),
								selectedKey: l,
								onSelectionChange: (e) => {
									e !== null && f(String(e));
								},
								children: De.map(([e, t]) => /* @__PURE__ */ (0, Y.jsx)(be, {
									id: e,
									children: t
								}, e))
							}), /* @__PURE__ */ (0, Y.jsxs)(ie, {
								label: H("manage:taste.importHistoryFile"),
								disabled: D.isPending || x || C.isPending,
								compact: !0,
								onFile: ee,
								children: [
									/* @__PURE__ */ (0, Y.jsx)(Ha, {
										busy: x || C.isPending || D.isPending,
										onRefresh: re,
										onImport: () => _.current?.click(),
										onImportBookmarks: () => v.current?.click()
									}),
									/* @__PURE__ */ (0, Y.jsx)("input", {
										ref: _,
										type: "file",
										tabIndex: -1,
										"aria-hidden": !0,
										className: "hidden",
										onChange: te
									}),
									/* @__PURE__ */ (0, Y.jsx)("input", {
										ref: v,
										type: "file",
										tabIndex: -1,
										"aria-hidden": !0,
										className: "hidden",
										"data-bookmark-import": !0,
										onChange: te
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, Y.jsx)(Va, {
						onboarding: s,
						done: !!(k.history_sources || O.updated_at)
					}),
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						"aria-live": "polite",
						className: "flex flex-col gap-3 empty:hidden",
						children: [
							x ? /* @__PURE__ */ (0, Y.jsx)(Oe, {
								kind: ze("taste-refresh"),
								label: Et(b, "message") || H("manage:taste.refreshing"),
								value: b?.checked,
								total: b?.total
							}) : null,
							D.isPending && (T?.sent ? /* @__PURE__ */ (0, Y.jsx)(Oe, {
								kind: "gather",
								label: H("manage:taste.importing")
							}) : /* @__PURE__ */ (0, Y.jsx)("div", {
								className: "rounded-2lg bg-background-tertiary-default px-4 py-3",
								children: /* @__PURE__ */ (0, Y.jsx)(Me, {
									reading: T,
									label: /* @__PURE__ */ (0, Y.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, Y.jsx)(c, { kind: "linear-dots" }), H("manage:taste.uploading")]
									})
								})
							})),
							!y.isPlaceholderData && O.stale && O.error ? /* @__PURE__ */ (0, Y.jsx)(P, {
								tone: "error",
								action: /* @__PURE__ */ (0, Y.jsx)(u, {
									variant: "secondary",
									size: "small",
									...F(w.isPending),
									onClick: () => w.mutate(l),
									children: H("manage:shared.retryNow")
								}),
								children: H("manage:taste.updateFailedStale", {
									time: dn(O.computed_at),
									error: Xt(O.message_code ?? "", O.error, O.message_params)
								})
							}) : !y.isPlaceholderData && O.stale ? /* @__PURE__ */ (0, Y.jsx)(Oe, {
								kind: ze("taste-refresh"),
								label: H("manage:taste.updatingStale", { time: dn(O.computed_at) })
							}) : null,
							le ? /* @__PURE__ */ (0, Y.jsx)(P, {
								tone: "error",
								children: le
							}) : null,
							S?.warnings?.length ? /* @__PURE__ */ (0, Y.jsx)(P, {
								tone: "warning",
								children: Zt(S.warnings, S.warning_codes, S.warning_params).join(H("shell:format.semicolonSeparator"))
							}) : null
						]
					}),
					y.isPlaceholderData ? /* @__PURE__ */ (0, Y.jsx)(t, {
						id: p,
						children: /* @__PURE__ */ (0, Y.jsx)("div", {
							role: "status",
							"aria-label": H("shell:spinner.loading"),
							"aria-busy": "true",
							className: _e,
							dangerouslySetInnerHTML: { __html: cn(p === "peach" ? "peach" : "browser") }
						})
					}) : /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsxs)(t, {
						id: "browser",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, Y.jsxs)("div", {
								className: _e,
								children: [
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 0,
										icon: mn,
										term: H("manage:tasteSkeleton.browsingHistory"),
										figure: Number(k.history_visits || 0).toLocaleString(),
										detail: vt(k),
										onOpen: () => $("taste-browser-activity")
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 1,
										icon: kt,
										term: H("manage:tasteSkeleton.tasteDimensions"),
										figure: M.length.toLocaleString(),
										detail: Fa(M) || H("manage:taste.noTopDimension"),
										onOpen: () => $("taste-browser-profile")
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 2,
										icon: Nt,
										term: H("manage:tasteSkeleton.browsingLeads"),
										figure: N.length.toLocaleString(),
										detail: Fa(N) || H("manage:taste.noBrowsingLeads"),
										onOpen: () => {
											g("gaps"), $("taste-browser-dimensions");
										}
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 3,
										icon: ot,
										term: H("manage:taste.bookmarks"),
										figure: Number(k.bookmarks || 0).toLocaleString(),
										detail: H("manage:taste.privateExports", {
											count: Number(ae.exports || 0),
											size: at(ae.bytes || 0)
										}),
										onOpen: () => $("taste-sources")
									})
								]
							}),
							/* @__PURE__ */ (0, Y.jsxs)("section", {
								id: "taste-browser-profile",
								className: R(oe ? `${pa} md:flex-row md:gap-6` : pa, Q),
								"aria-label": H("manage:taste.browsingProfile"),
								children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
									className: oe ? "flex shrink-0 flex-col gap-2 pb-5 md:w-80 md:pr-6 md:pb-0" : "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
									children: [
										/* @__PURE__ */ (0, Y.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: H("manage:taste.browsingProfile")
										}),
										oe ? /* @__PURE__ */ (0, Y.jsx)(sa, {
											rows: M,
											label: H("manage:taste.topDimensions")
										}) : null,
										/* @__PURE__ */ (0, Y.jsx)("small", {
											className: "text-caption-1-regular text-text-secondary",
											children: O.updated_at ? H("manage:taste.updatedAt", { date: rn(O.updated_at) }) : H("manage:taste.historyNotFetched")
										})
									]
								}), /* @__PURE__ */ (0, Y.jsx)("div", {
									className: "flex min-w-0 grow flex-col",
									children: M.length ? /* @__PURE__ */ (0, Y.jsx)(ca, {
										rows: M,
										label: H("manage:taste.dimensionRanking")
									}) : /* @__PURE__ */ (0, Y.jsx)(ne, {
										size: "compact",
										icon: Nt,
										title: H("manage:taste.noDimensions"),
										actions: /* @__PURE__ */ (0, Y.jsx)(Pa, {}),
										children: va
									})
								})]
							}),
							/* @__PURE__ */ (0, Y.jsx)("div", {
								id: "taste-browser-activity",
								className: Q,
								children: /* @__PURE__ */ (0, Y.jsx)(In, {
									activity: O.activity,
									title: H("manage:taste.browsingActivity"),
									dailyTitle: H("manage:taste.dailyActivity"),
									words: {
										unit: (e) => H("manage:taste.siteVisitsUnit", { count: e }),
										series: H("manage:taste.visitsSeries"),
										cell: (e) => H("manage:taste.visitsCell", { count: e })
									},
									tone: 4,
									empty: H("manage:taste.noVisitsHint")
								})
							}),
							/* @__PURE__ */ (0, Y.jsx)(la, { flows: O.creator_flows }),
							/* @__PURE__ */ (0, Y.jsx)(za, {
								label: H("manage:taste.browserDimensions"),
								onSignal: i,
								id: "taste-browser-dimensions",
								selected: h,
								onSelect: g,
								panels: [
									{
										id: "tags",
										name: H("manage:shared.tags"),
										props: {
											rows: j.browser_tags || [],
											kind: "tag",
											visual: "none",
											empty: ba
										}
									},
									{
										id: "creators",
										name: H("manage:shared.creators"),
										props: {
											rows: j.browser_creators || [],
											kind: "creator",
											visual: "creator",
											empty: xa
										}
									},
									{
										id: "performers",
										name: H("manage:shared.actresses"),
										props: {
											rows: j.browser_performers || [],
											kind: "performer",
											visual: "entity",
											empty: H("manage:taste.noActressHistory")
										}
									},
									{
										id: "domains",
										name: H("manage:taste.topSites"),
										props: {
											rows: j.domains || [],
											kind: "",
											visual: "domain",
											empty: Sa
										}
									},
									{
										id: "gaps",
										name: H("manage:tasteSkeleton.browsingLeads"),
										props: {
											rows: N,
											kind: "",
											visual: "none",
											empty: ya
										}
									}
								]
							})
						]
					}), /* @__PURE__ */ (0, Y.jsxs)(t, {
						id: "peach",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, Y.jsxs)("div", {
								className: _e,
								children: [
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 0,
										icon: Pe,
										term: H("manage:taste.watchedInPeach"),
										figure: Number(k.peach_items || 0).toLocaleString(),
										detail: on(k.peach_seconds || 0),
										onOpen: () => $("taste-peach-viewing")
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 1,
										icon: Re,
										term: H("manage:shared.like"),
										figure: Number(k.liked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 2,
										icon: Ge,
										term: H("manage:taste.disliked"),
										figure: Number(k.disliked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 3,
										icon: kt,
										term: H("manage:taste.tagged"),
										figure: se.toLocaleString(),
										onOpen: () => $("taste-peach-viewing")
									})
								]
							}),
							/* @__PURE__ */ (0, Y.jsxs)("section", {
								id: "taste-peach-viewing",
								className: R(`${pa} md:flex-row md:gap-6`, Q),
								"aria-label": H("manage:taste.peachViewing"),
								children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
									className: "flex shrink-0 flex-col gap-0.5 pb-5 md:w-72 md:pr-6 md:pb-0",
									children: [
										/* @__PURE__ */ (0, Y.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: H("manage:taste.peachViewing")
										}),
										/* @__PURE__ */ (0, Y.jsx)("b", {
											className: "text-display-4-medium tabular-nums text-text-primary",
											children: Number(k.peach_items || 0).toLocaleString()
										}),
										/* @__PURE__ */ (0, Y.jsx)("span", {
											className: "text-body-2-regular text-text-secondary",
											children: H("manage:taste.watchedOrRatedUnit", { count: Number(k.peach_items || 0) })
										})
									]
								}), /* @__PURE__ */ (0, Y.jsxs)("div", {
									className: "flex min-w-0 grow flex-col",
									children: [/* @__PURE__ */ (0, Y.jsx)(Ga, {
										term: H("manage:taste.tagged"),
										value: se,
										rest: A.untagged || 0
									}), /* @__PURE__ */ (0, Y.jsx)(Ga, {
										term: H("manage:taste.identified"),
										value: ce,
										rest: A.unidentified || 0
									})]
								})]
							}),
							/* @__PURE__ */ (0, Y.jsx)(za, {
								label: H("manage:taste.peachDimensions"),
								onSignal: i,
								panels: [
									{
										id: "tags",
										name: H("manage:shared.tags"),
										props: {
											rows: j.peach_tags || [],
											kind: "tag",
											visual: "none",
											empty: Ca
										}
									},
									{
										id: "creators",
										name: H("manage:shared.creators"),
										props: {
											rows: j.peach_creators || [],
											kind: "creator",
											visual: "creator",
											empty: wa
										}
									},
									{
										id: "performers",
										name: H("manage:shared.actresses"),
										props: {
											rows: j.peach_performers || [],
											kind: "performer",
											visual: "entity",
											empty: Ta
										}
									}
								]
							})
						]
					})] })
				]
			}),
			/* @__PURE__ */ (0, Y.jsx)(Ba, {
				data: O,
				onSignal: i,
				navigate: a
			}),
			/* @__PURE__ */ (0, Y.jsx)("div", {
				id: "taste-sources",
				className: Q,
				children: /* @__PURE__ */ (0, Y.jsx)(Ua, {
					sources: O.sources || [],
					browsers: O.browsers || [],
					window: l,
					toast: o,
					emptyActions: ue
				})
			})
		]
	}) });
}
function Ga({ term: e, value: t, rest: n }) {
	let r = Math.max(t + n, 1);
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "flex flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [/* @__PURE__ */ (0, Y.jsxs)("p", {
			className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
			children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: e }), /* @__PURE__ */ (0, Y.jsxs)("b", {
				className: "text-body-2-medium tabular-nums",
				children: [t.toLocaleString(), /* @__PURE__ */ (0, Y.jsx)("span", {
					className: "ml-1.5 text-caption-1-regular text-text-secondary",
					children: H("manage:taste.remainingCount", { count: n })
				})]
			})]
		}), /* @__PURE__ */ (0, Y.jsx)(fe, {
			meter: !0,
			label: H("manage:shared.termProgress", {
				term: e,
				value: t.toLocaleString(),
				total: r.toLocaleString()
			}),
			value: t,
			max: r
		})]
	});
}
export { Aa as TASTE_GUIDE_KEY, Wa as TastePage };

//# debugId=69006c69-3d07-4255-92dd-a61e89f6504e