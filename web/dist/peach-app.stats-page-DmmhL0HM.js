(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "59ff277a-f508-4a7f-accd-54ef4ec92ffa", e._sentryDebugIdIdentifier = "sentry-dbid-59ff277a-f508-4a7f-accd-54ef4ec92ffa");
	} catch {}
})();
import { $b4f18e3395fe64d7$export$3d96ec278d3efce4 as e, $b4f18e3395fe64d7$export$3e41faf802a29e71 as t, $b4f18e3395fe64d7$export$b2539bed5023c21c as n, $b4f18e3395fe64d7$export$e51a686c67fdaa2d as r, AnimatedItems as i, BC as a, Breadcrumb as o, BreadcrumbItem as s, Button as c, ButtonLink as l, CHART_CARD as u, CHART_COLORS as d, COVERAGE_LABELS as f, Cell as p, ChartBackground as m, ChartContainer as h, ChartEmpty as g, ChartLegend as _, ChartLegendContent as v, ChartTip as y, ChartTooltip as b, ChartTooltipContent as x, DataLabelColorsContextProvider as S, DataLabelThemeContextProvider as C, DataTable as w, DefaultZIndexes as T, EmptyState as E, EntryFillDefinitions as ee, FillObjectDefinition as te, IndexSearch as D, LOC as ne, LabelListFromLabelProp as re, Layer as O, LinkButton as ie, ListCredits as ae, ListIdentity as oe, ListLibrary as se, ListPeople as ce, LoadingIndicator as le, MEDIA_SOURCE_ICONS as ue, NR as de, Note as fe, OpenDetailsIcon as pe, PolarLabelListContextProvider as me, Progress as k, QueryErrorNote as he, RegisterGraphicalItemId as ge, SEGMENT as _e, SEGMENTED_TRACK as ve, STATS_KEY as ye, STAT_STRIP as be, Sector as A, SegmentedTabList as xe, SetPolarGraphicalItem as Se, SetPolarLegendPayload as Ce, SetTooltipEntrySettings as we, Shape as Te, SourceMark as Ee, StatusLabel as De, Xc as Oe, Xt as ke, ZIndexLayer as Ae, _8 as je, __toESM as Me, adaptEventsOfChild as Ne, appSettingsStore as Pe, arrayTooltipSearcher as Fe, bandRows as Ie, busyProps as Le, cardClass as Re, catalogHref as j, clsx as M, codedText as ze, combineAllBarPositions as Be, combineBarPosition as Ve, combineBarSizeList as He, combineStackedData as Ue, coverageRoute as We, createSelector as N, cx as Ge, entityPath as Ke, fetchStats as qe, findAllByType as Je, fmtCount as P, fmtSize as F, getActiveStyleOverrides as Ye, getBandSizeOfAxis as I, getBaseValueOfBar as Xe, getCateCoordinateOfBar as Ze, getColorsCount as Qe, getEntryColor as $e, getEntryFillId as et, getEntryFillObject as tt, getEntryShapeColors as nt, getEntryStyleOverrides as rt, getFillUrl as it, getNormalizedStackId as at, getSeriesFillId as ot, getTooltipNameProp as st, getValueByDataKey as ct, getZIndexFromUnknown as lt, hasEntryFillObjects as ut, i2 as dt, interpolate as ft, isCategoricalAxis as pt, isNullish as mt, javDisplayName as ht, javTitleHtml as gt, known as _t, lengthRows as vt, mM as yt, matchAppend as bt, mathSign as xt, mediumRows as St, noop as Ct, omit as wt, omitEntrySvgProps as Tt, peachHistory$1 as Et, percentText as Dt, playedFor as Ot, radialArc as kt, radialBarSize as At, radialCeiling as jt, radialSlices as Mt, reachedShare as Nt, readEntryFill as Pt, rememberPageSize as Ft, replayRows as It, require_jsx_runtime as Lt, require_react as Rt, resolveDefaultProps as zt, selectActiveTooltipIndex as Bt, selectAngleAxis as Vt, selectBarCategoryGap as Ht, selectBarGap as Ut, selectChartDataAndAlwaysIgnoreIndexes as Wt, selectChartDataWithIndexes as Gt, selectChartLayout as L, selectPolarViewBox as Kt, selectRadiusAxis as qt, selectRootBarSize as Jt, selectRootMaxBarSize as Yt, settingsPath as Xt, shellNavigate as Zt, showToast$1 as Qt, sliceConfig as $t, sliceKey as en, splitFill as tn, statHostClass as nn, statsItemsQuery as rn, statsPath as R, statsSkeleton as an, svgPropertiesNoEvents as on, svgPropertiesNoEventsFromUnknown as sn, t as z, truncateByDomain as cn, uo as ln, updateManagedRoute as un, useAction as dn, useAnimationCallbacks as fn, useAppSelector as B, useBackwardsCompatibleTheme as pn, useCatalogArtworkWindow as mn, useEffectiveDataKey as hn, useGraphicalItemIdentity as gn, useGraphicalItemThemeFill as _n, useMouseClickItemDispatch as vn, useMouseEnterItemDispatch as yn, useMouseLeaveItemDispatch as bn, usePolarChartLayout as xn, useQuery as Sn, useSeriesLabelThemeResolver as Cn, useThemedActiveStyles as wn, useUnthemedColors as Tn, watchNote as En, watchedShare as Dn, withEntryFillColor as On } from "./peach-app.js";
import { ActivityHeat as kn, BarCard as V, BarList as An, PolarAngleAxis as jn, selectPolarAxisScale as Mn, selectPolarAxisTicks as Nn, selectPolarGraphicalItemAxisTicks as Pn } from "./peach-app.bar-list-DoVpW998.js";
import { ConnectionStatus as Fn } from "./peach-app.connection-status-C8hVIgjG.js";
import { Page as In } from "./peach-app.page-QAncjzM1.js";
import { SnapshotStat as Ln } from "./peach-app.snapshot-stat-DUcHhH00.js";
import { PolarChart as Rn, defaultPolarChartProps as zn, selectPolarStackGroups as Bn, selectUnfilteredPolarItems as Vn } from "./peach-app.PolarChart-CeCYLBHr.js";
// node_modules/recharts/es6/util/RadialBarUtils.js
var H = /* @__PURE__ */ Me(Rt()), Hn = ["option"];
function Un(e, t) {
	if (e == null) return {};
	var n, r, i = Wn(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Wn(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Gn = A;
function Kn(e) {
	return typeof e == "string" ? parseInt(e, 10) : e;
}
function qn(e) {
	var t = e.option, n = Un(e, Hn);
	return /*#__PURE__*/ H.createElement(Te, {
		option: t,
		DefaultShape: Gn,
		shapeProps: n
	});
}
// node_modules/recharts/es6/state/selectors/radialBarSelectors.js
function Jn(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function U(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Jn(Object(n), !0).forEach(function(t) {
			Yn(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Jn(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Yn(e, t, n) {
	return (t = Xn(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Xn(e) {
	var t = Zn(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Zn(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var W = N([(e, t) => qt(e, t), (e, t) => Mn(e, "radiusAxis", t)], (e, t) => {
	if (e != null && t != null) return U(U({}, e), {}, { scale: t });
}), Qn = (e, t) => Pn(e, "radiusAxis", t, !1), G = N([(e, t, n) => Vt(e, n), (e, t, n) => Mn(e, "angleAxis", n)], (e, t) => {
	if (e != null && t != null) return U(U({}, e), {}, { scale: t });
}), $n = (e, t, n) => Nn(e, "angleAxis", n, !1), er = N([Vn, (e, t, n, r) => r], (e, t) => {
	if (e.some((e) => e.type === "radialBar" && t.dataKey === e.dataKey && t.stackId === e.stackId)) return t;
}), tr = N([
	L,
	W,
	Qn,
	G,
	$n
], (e, t, n, r, i) => pt(e, "radiusAxis") ? I(t, n, !1) : I(r, i, !1)), nr = N([
	G,
	W,
	L
], (e, t, n) => {
	var r = n === "radial" ? e : t;
	if (r != null && r.scale != null) return Xe({ numericAxis: r });
}), rr = (e, t, n, r, i) => i, ir = (e, t, n, r, i) => n, ar = (e, t, n, r, i) => t, or = (e, t, n, r, i) => r.maxBarSize, sr = (e) => e.type === "radialBar", cr = N([
	L,
	Vn,
	ir,
	ar
], (e, t, n, r) => t.filter((t) => e === "centric" ? t.angleAxisId === n : t.radiusAxisId === r).filter((e) => e.hide === !1).filter(sr)), lr = N([
	cr,
	Jt,
	() => void 0
], He), ur = N([
	L,
	Yt,
	G,
	$n,
	W,
	Qn,
	or
], (e, t, n, r, i, a, o) => {
	var s = mt(o) ? t : o;
	return e === "centric" ? I(n, r, !0) ?? s ?? 0 : I(i, a, !0) ?? s ?? 0;
}), dr = N([
	lr,
	Yt,
	Ut,
	Ht,
	ur,
	tr,
	or
], Be), fr = N([dr, er], Ve), pr = N([(e, t, n) => L(e) === "centric" ? Bn(e, "radiusAxis", t) : Bn(e, "angleAxis", n), er], Ue), mr = N([
	G,
	$n,
	W,
	Qn,
	Gt,
	er,
	tr,
	L,
	nr,
	Kt,
	rr,
	fr,
	pr
], (e, t, n, r, i, a, o, s, c, l, u, d, f) => {
	var p = i.chartData, m = i.dataStartIndex, h = i.dataEndIndex;
	if (a == null || n == null || e == null || p == null || o == null || d == null || s !== "centric" && s !== "radial" || r == null || l == null) return [];
	var g = a.dataKey, _ = a.minAngle, v = a.minPointSize, y = l.cx, b = l.cy, x = l.startAngle, S = l.endAngle;
	return Rr({
		angleAxis: e,
		angleAxisTicks: t,
		bandSize: o,
		baseValue: c,
		cells: u,
		cx: y,
		cy: b,
		dataKey: g,
		dataStartIndex: m,
		displayedData: p.slice(m, h + 1),
		endAngle: S,
		layout: s,
		minAngle: _,
		minPointSize: v,
		pos: d,
		radiusAxis: n,
		radiusAxisTicks: r,
		stackedData: f,
		stackedDomain: f ? (s === "centric" ? n : e).scale.domain() : null,
		startAngle: x
	});
}), hr = N([Wt, (e, t) => t], (e, t) => {
	var n = e.chartData, r = e.dataStartIndex, i = e.dataEndIndex;
	if (n == null) return [];
	var a = n.slice(r, i + 1);
	return a.length === 0 ? [] : a.map((e) => ({
		type: t,
		value: e.name,
		payload: e
	}));
}), gr = [
	"shape",
	"activeShape",
	"cornerRadius",
	"id",
	"unthemedColors",
	"themedActiveStyles",
	"fillObject"
], _r = [
	"onMouseEnter",
	"onClick",
	"onMouseLeave"
], vr = ["value", "background"];
function K() {
	return K = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, K.apply(null, arguments);
}
function yr(e, t) {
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
		t % 2 ? yr(Object(n), !0).forEach(function(t) {
			br(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : yr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function br(e, t, n) {
	return (t = xr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function xr(e) {
	var t = Sr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Sr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Cr(e, t) {
	if (e == null) return {};
	var n, r, i = wr(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function wr(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Tr = [], Er = [];
function Dr(e) {
	var t = e.showLabels, n = e.sectors, r = e.fill, i = e.stroke, a = e.unthemedColors, o = e.children, s = H.useMemo(() => ({
		hasFilledShapes: !0,
		getShapeColors: (e) => nt(n[e], r, i, a)
	}), [
		n,
		r,
		i,
		a
	]), c = n.map((e) => ({
		value: e.value,
		payload: e.payload,
		parentViewBox: void 0,
		clockWise: !1,
		viewBox: {
			cx: e.cx,
			cy: e.cy,
			innerRadius: e.innerRadius,
			outerRadius: e.outerRadius,
			startAngle: e.startAngle,
			endAngle: e.endAngle,
			clockWise: !1
		},
		fill: e.fill
	}));
	return /*#__PURE__*/ H.createElement(me, { value: t ? c : void 0 }, /*#__PURE__*/ H.createElement(S, { value: s }, o));
}
function Or(e) {
	var t = e.sectors, n = e.allOtherRadialBarProps, r = e.showLabels, i = e.animationElapsedTime, a = e.isAnimating, o = e.isEntrance, s = n.shape, c = n.activeShape, l = n.cornerRadius, u = n.id, d = n.unthemedColors, f = n.themedActiveStyles, p = n.fillObject, m = Cr(n, gr), h = on(m), g = p == null ? h : q(q({}, h), {}, { fill: it(ot(u)) }), _ = B(Bt), v = n.onMouseEnter, y = n.onClick, b = n.onMouseLeave, x = Cr(n, _r), S = yn(v, n.dataKey, u), C = bn(b), w = vn(y, n.dataKey, u);
	return t == null ? null : /*#__PURE__*/ H.createElement(Dr, {
		showLabels: r,
		sectors: t,
		fill: m.fill,
		stroke: m.stroke,
		unthemedColors: d
	}, t.map((e, t) => {
		var n = !!(c && _ === String(t)), r = S(e, t), p = C(e, t), h = w(e, t), v = q(q(q(q(q(q(q({}, g), {}, { cornerRadius: Kn(l) }, rt(e, d)), e), Pt(e.payload).fillObject == null ? void 0 : { fill: it(et(u, t)) }), n ? Ye(c, f, e) : void 0), Ne(x, e, t)), {}, {
			onMouseEnter: r,
			onMouseLeave: p,
			onClick: h,
			className: M("recharts-radial-bar-sector", e.className),
			forceCornerRadius: m.forceCornerRadius,
			cornerIsExternal: m.cornerIsExternal,
			animationElapsedTime: i,
			isAnimating: a,
			isEntrance: o,
			isActive: n,
			option: n && c != null ? c : s,
			index: t
		});
		return n ? /*#__PURE__*/ H.createElement(Ae, {
			zIndex: T.activeBar,
			key: `sector-${t}`
		}, /*#__PURE__*/ H.createElement(qn, v)) : /*#__PURE__*/ H.createElement(qn, K({ key: `sector-${t}` }, v));
	}), /*#__PURE__*/ H.createElement(re, { label: n.label }), n.children);
}
var kr = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [q(q({}, e.next), {}, {
	startAngle: ft(e.prev.startAngle, e.next.startAngle, t),
	endAngle: ft(e.prev.endAngle, e.next.endAngle, t)
})] : [q(q({}, e.next), {}, { endAngle: ft(e.next.startAngle, e.next.endAngle, t) })]);
function Ar(e) {
	var t = e.props, n = e.previousSectorsRef, r = t.sectors, a = t.isAnimationActive, o = t.animationBegin, s = t.animationDuration, c = t.animationEasing, l = t.onAnimationStart, u = t.onAnimationEnd, d = fn(l, u), f = d.isAnimating, p = d.handleAnimationStart, m = d.handleAnimationEnd, h = xn();
	return h == null ? null : /*#__PURE__*/ H.createElement(i, {
		animationInput: t,
		animationIdPrefix: "recharts-radialbar-",
		items: r,
		previousItemsRef: n,
		isAnimationActive: a,
		animationBegin: o,
		animationDuration: s,
		animationEasing: c,
		onAnimationStart: p,
		onAnimationEnd: m,
		animationInterpolateFn: t.animationInterpolateFn,
		animationMatchBy: t.animationMatchBy,
		layout: h
	}, (e, n, r) => /*#__PURE__*/ H.createElement(Or, {
		sectors: e,
		allOtherRadialBarProps: t,
		showLabels: !f,
		animationElapsedTime: n,
		isAnimating: f || n < 1,
		isEntrance: r
	}));
}
function jr(e) {
	var t = (0, H.useRef)(null);
	return /*#__PURE__*/ H.createElement(Ar, {
		props: e,
		previousSectorsRef: t
	});
}
function Mr(e) {
	var t = e.legendType, n = e.fill, r = e.stroke, i = e.unthemedColors, a = e.fillObject, o = e.children, s = H.useMemo(() => Je(o, p), [o]), c = B((e) => hr(e, t)), l = H.useMemo(() => c?.map((e, t) => {
		var o = q(q({}, e.payload), s[t]?.props);
		return q(q({}, e), {}, {
			color: $e(o, n, r, i),
			fill: tt(o, a)
		});
	}) ?? Er, [
		c,
		s,
		n,
		r,
		i,
		a
	]);
	return /*#__PURE__*/ H.createElement(Ce, { legendPayload: l });
}
var Nr = /*#__PURE__*/ H.memo((e) => {
	var t = e.dataKey, n = e.sectors, r = e.stroke, i = e.strokeWidth, a = e.name, o = e.hide, s = e.fill, c = e.tooltipType, l = e.formatter, u = e.id, d = e.unthemedColors, f = {
		dataDefinedOnItem: n,
		getPosition: Ct,
		getEntryColor: (e) => $e(e, s, r, d),
		settings: {
			graphicalItemId: u,
			stroke: r,
			strokeWidth: i,
			fill: s,
			nameKey: void 0,
			dataKey: t,
			name: st(a, t),
			hide: o,
			type: c,
			color: s,
			unit: "",
			formatter: l
		}
	};
	return /*#__PURE__*/ H.createElement(we, { tooltipEntrySettings: f });
}), Pr = { fill: "#eee" };
function Fr(e) {
	var t = e.sectors, n = e.allOtherRadialBarProps, r = n.cornerRadius, i = n.background, a = sn(i), o = pn((e) => e.barBackground, a ?? {}, Pr);
	return t == null ? null : /*#__PURE__*/ H.createElement(Ae, { zIndex: lt(i, T.barBackground) }, t.map((e, t) => {
		e.value;
		var s = e.background, c = Cr(e, vr);
		if (!s) return null;
		var l = q(q(q(q(q(q({ cornerRadius: Kn(r) }, Tt(c)), o), s), a), Ne(n, e, t)), {}, {
			index: t,
			className: M("recharts-radial-bar-background-sector", a?.className == null ? void 0 : String(a.className)),
			option: /*#__PURE__*/ H.isValidElement(i) || typeof i == "function" ? i : s,
			isActive: !1
		});
		return /*#__PURE__*/ H.createElement(qn, K({ key: `background-${c.cx}-${c.cy}-${c.innerRadius}-${c.outerRadius}-${c.startAngle}-${c.endAngle}-${t}` }, l));
	}));
}
var Ir = class extends H.PureComponent {
	renderBackground(e) {
		return /*#__PURE__*/ H.createElement(Fr, {
			sectors: e,
			allOtherRadialBarProps: this.props
		});
	}
	render() {
		var e = this.props, t = e.hide, n = e.sectors, r = e.className, i = e.background, a = e.fillObject, o = e.id, s = e.fill, c = e.stroke, l = e.unthemedColors;
		if (t) return null;
		var u = M("recharts-area", r), d = ut(n.map((e) => e.payload));
		return /*#__PURE__*/ H.createElement(Ae, { zIndex: this.props.zIndex }, /*#__PURE__*/ H.createElement(O, { className: u }, (a != null || d) && /*#__PURE__*/ H.createElement("defs", null, a != null && /*#__PURE__*/ H.createElement(te, {
			id: ot(o),
			fillObject: a,
			color: s
		}), d && /*#__PURE__*/ H.createElement(ee, {
			id: o,
			entries: n.map((e, t) => ({
				index: t,
				payload: e.payload,
				color: nt(e.payload, s, c, l).fill
			}))
		})), i && /*#__PURE__*/ H.createElement(O, { className: "recharts-radial-bar-background" }, this.renderBackground(n)), /*#__PURE__*/ H.createElement(O, { className: "recharts-radial-bar-sectors" }, /*#__PURE__*/ H.createElement(jr, this.props))));
	}
};
function Lr(e) {
	var t = H.useMemo(() => Je(e.children, p), [e.children]), n = H.useMemo(() => ({
		data: void 0,
		hide: !1,
		id: e.id,
		dataKey: e.dataKey,
		minAngle: e.minAngle,
		minPointSize: e.minPointSize,
		stackId: at(e.stackId),
		maxBarSize: e.maxBarSize,
		barSize: e.barSize,
		type: "radialBar",
		angleAxisId: e.angleAxisId,
		radiusAxisId: e.radiusAxisId
	}), [
		e.id,
		e.dataKey,
		e.minAngle,
		e.minPointSize,
		e.stackId,
		e.maxBarSize,
		e.barSize,
		e.angleAxisId,
		e.radiusAxisId
	]), r = B((r) => mr(r, e.radiusAxisId, e.angleAxisId, n, t)) ?? Tr;
	return /*#__PURE__*/ H.createElement(H.Fragment, null, /*#__PURE__*/ H.createElement(Nr, {
		dataKey: e.dataKey,
		sectors: r,
		stroke: e.stroke,
		strokeWidth: e.strokeWidth,
		name: e.name,
		hide: e.hide,
		fill: e.fill,
		tooltipType: e.tooltipType,
		formatter: e.formatter,
		id: e.id,
		unthemedColors: e.unthemedColors
	}), /*#__PURE__*/ H.createElement(Ir, K({}, e, { sectors: r })));
}
var J = {
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationMatchBy: bt,
	animationInterpolateFn: kr,
	background: !1,
	cornerIsExternal: !1,
	cornerRadius: 0,
	forceCornerRadius: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	minAngle: 0,
	minPointSize: 0,
	radiusAxisId: 0,
	shape: Gn,
	zIndex: T.bar
};
function Rr(e) {
	var t = e.displayedData, n = e.stackedData, r = e.dataStartIndex, i = e.stackedDomain, a = e.dataKey, o = e.baseValue, s = e.layout, c = e.radiusAxis, l = e.radiusAxisTicks, u = e.bandSize, d = e.pos, f = e.angleAxis, p = e.minAngle, m = e.minPointSize, h = e.cx, g = e.cy, _ = e.angleAxisTicks, v = e.cells, y = e.startAngle, b = e.endAngle;
	return _ == null || l == null ? Tr : (t ?? []).map((e, t) => {
		var x = typeof e == "object" && e ? wt(e, ["id"]) : e, S, C, w, T, E, ee;
		if (n ? S = cn(n[r + t], i) : (S = ct(e, a), Array.isArray(S) || (S = [o, S])), s === "radial") {
			T = f.scale.map(S[0]) ?? y;
			var te = f.scale.map(S[1]);
			if (E = te ?? T, C = Ze({
				axis: c,
				ticks: l,
				bandSize: u,
				offset: d.offset,
				entry: e,
				index: t
			}), C != null && E != null && T != null) {
				w = C + d.size;
				var D = E - T;
				if (te != null && Math.abs(m) > 0 && Math.abs(D) < Math.abs(m)) {
					var ne = xt(D || m) * (Math.abs(m) - Math.abs(D));
					E += ne, D = E - T;
				}
				if (Math.abs(p) > 0 && D !== 0 && Math.abs(D) < Math.abs(p)) {
					var re = xt(D) * (Math.abs(p) - Math.abs(D));
					E += re;
				}
				ee = { background: {
					cx: h,
					cy: g,
					innerRadius: C,
					outerRadius: w,
					startAngle: y,
					endAngle: b
				} };
			}
		} else if (C = c.scale.map(S[0]), w = c.scale.map(S[1]), T = Ze({
			axis: f,
			ticks: _,
			bandSize: u,
			offset: d.offset,
			entry: e,
			index: t
		}), C != null && w != null && T != null) {
			E = T + d.size;
			var O = w - C;
			if (Math.abs(m) > 0 && Math.abs(O) < Math.abs(m)) {
				var ie = xt(O || m) * (Math.abs(m) - Math.abs(O));
				w += ie;
			}
		}
		return On(q(q(q({}, x), ee), {}, {
			payload: e,
			value: n ? S : S[1],
			cx: h,
			cy: g,
			innerRadius: C,
			outerRadius: w,
			startAngle: T,
			endAngle: E
		}, v && v[t] && v[t].props), e);
	});
}
function zr(e) {
	var t = tn(e.fill), n = t.color, r = t.fillObject, i = q(q({}, e), {}, { fill: n }), a = hn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? J.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? J.radiusAxisId
	}), o = gn(a, i), s = _n(a, i), c = r ?? s, l = Cn(o), u = Tn(i), d = wn(o, i), f = pn(o, i, void 0), p = zt(q(q({}, i), {}, { dataKey: a }), J), m = i.fill ?? f?.fill, h = i.stroke ?? f?.stroke, g = i.strokeWidth ?? f?.strokeWidth, _ = i.strokeOpacity ?? f?.strokeOpacity, v = i.strokeDasharray ?? f?.strokeDasharray, y = i.fillOpacity ?? f?.fillOpacity, b = {};
	return m !== void 0 && (b.fill = m), h !== void 0 && (b.stroke = h), g !== void 0 && (b.strokeWidth = g), _ !== void 0 && (b.strokeOpacity = _), v !== void 0 && (b.strokeDasharray = v), y !== void 0 && (b.fillOpacity = y), /*#__PURE__*/ H.createElement(ge, {
		id: p.id,
		type: "radialBar"
	}, (e) => /*#__PURE__*/ H.createElement(H.Fragment, null, /*#__PURE__*/ H.createElement(Se, {
		type: "radialBar",
		id: e,
		data: void 0,
		dataKey: p.dataKey,
		hide: p.hide ?? J.hide,
		angleAxisId: p.angleAxisId ?? J.angleAxisId,
		radiusAxisId: p.radiusAxisId ?? J.radiusAxisId,
		stackId: at(p.stackId),
		barSize: p.barSize,
		minAngle: p.minAngle,
		minPointSize: p.minPointSize,
		maxBarSize: p.maxBarSize
	}), /*#__PURE__*/ H.createElement(Mr, {
		legendType: p.legendType,
		fill: b.fill,
		stroke: b.stroke,
		unthemedColors: u,
		fillObject: c
	}, p.children), /*#__PURE__*/ H.createElement(C, { value: l }, /*#__PURE__*/ H.createElement(Lr, K({}, p, b, {
		id: e,
		fillObject: c,
		unthemedColors: u,
		themedActiveStyles: d
	})))));
}
zr.displayName = "RadialBar";
// node_modules/recharts/es6/chart/RadialBarChart.js
function Br(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Vr(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Br(Object(n), !0).forEach(function(t) {
			Hr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Br(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Hr(e, t, n) {
	return (t = Ur(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ur(e) {
	var t = Wr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Wr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Gr = ["axis", "item"], Kr = Vr(Vr({}, zn), {}, {
	layout: "radial",
	startAngle: 0,
	endAngle: 360
}), qr = /*#__PURE__*/ (0, H.forwardRef)((e, t) => {
	var n = zt(e, Kr);
	return /*#__PURE__*/ H.createElement(Rn, {
		chartName: "RadialBarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: Gr,
		tooltipPayloadSearcher: Fe,
		categoricalChartProps: n,
		ref: t
	});
}), Y = Lt(), Jr = (e) => `${e.kind ?? "library"}:${e.id}`, Yr = (e) => `/${e.kind === "online" ? "posts" : "assets"}/${e.id}`, Xr = (e) => ({
	...e,
	name: e.name || "",
	creator: e.creator || "",
	code: e.code || ""
}), Zr = {
	displayName: ht,
	titleHtml: gt
}, Qr = (e, t) => Et.push(Ke(e, t)), $r = () => Et.push("/?owner=none");
function ei({ row: e }) {
	let t = Xr(e);
	if (e.kind !== "online" || t.creator_entity) return /* @__PURE__ */ (0, Y.jsx)(ce, {
		item: e.kind === "online" && t.creator_entity ? {
			...t,
			creator: t.creator_entity.name || t.creator || ""
		} : t,
		selectMode: !1,
		openEntity: Qr,
		openUnowned: $r
	});
	let n = e.author_name || e.creator, r = e.author_key ? "/follow?" + new URLSearchParams({ author: e.author_key }) : "";
	return /* @__PURE__ */ (0, Y.jsx)(ae, {
		avatar: e.author_avatar_url ? /* @__PURE__ */ (0, Y.jsx)("span", {
			"data-media-avatar": "",
			children: /* @__PURE__ */ (0, Y.jsx)("img", {
				src: e.author_avatar_url,
				alt: "",
				loading: "lazy"
			})
		}) : null,
		cast: null,
		children: r ? /* @__PURE__ */ (0, Y.jsx)("a", {
			href: r,
			"data-media-who": "",
			children: n || e.author_key
		}) : n || "—"
	});
}
function ti({ columns: e, selectionScope: t = "", ...n }) {
	let [r, i] = (0, H.useState)({
		scope: t,
		ids: []
	});
	r.scope !== t && i({
		scope: t,
		ids: []
	});
	let o = dn(), s = mn(), l = (e) => ht(Xr(e), e.catalog_title || e.name || "") || z("catalog:catalogList.untitled"), u = (e) => void o.run("copy", () => navigator.clipboard.writeText(e.map((e) => new URL(Yr(e), location.origin).href).join("\n")), () => Qt("stats-copy", {
		html: z("shell:shared.copied"),
		timeout: 3e3,
		alert: !1,
		action: null
	}));
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(w, {
		...n,
		panel: !1,
		mediaRows: !0,
		unit: z("catalog:catalogList.footerUnit"),
		columns: [
			{
				id: "title",
				label: z("manage:shared.video"),
				min: 230,
				width: 400,
				value: l,
				render: (e) => /* @__PURE__ */ (0, Y.jsx)(oe, {
					item: {
						...Xr(e),
						name: e.catalog_title || e.name || ""
					},
					helpers: Zr,
					href: Yr(e),
					javImage: Pe().value.javImage,
					watchArtwork: n.items.length >= 50 && typeof IntersectionObserver < "u" ? s : void 0
				})
			},
			{
				id: "people",
				label: z("catalog:shared.performers"),
				width: 210,
				min: 140,
				render: (e) => /* @__PURE__ */ (0, Y.jsx)(ei, { row: e })
			},
			...e
		],
		rowId: Jr,
		rowLabel: l,
		selected: r.ids,
		onSelected: (e) => i({
			scope: t,
			ids: e
		}),
		contextOperations: (e) => [{
			id: "open",
			label: z("catalog:mediaActions.open"),
			icon: pe,
			run: () => Et.push(Yr(e))
		}, {
			id: "copy",
			label: z("cleanup:links.copyLink"),
			icon: a,
			run: () => u([e])
		}],
		controls: (e) => /* @__PURE__ */ (0, Y.jsx)(c, {
			size: "small",
			variant: "secondary",
			...Le(o.busy === "copy"),
			onClick: () => u(e),
			children: z("cleanup:links.copyLink")
		})
	}), o.error ? /* @__PURE__ */ (0, Y.jsx)(fe, {
		tone: "error",
		children: o.error
	}) : null] });
}
// src/react/evilcharts/registry/charts/recharts-radial-chart.tsx
var ni = "30%", ri = "100%", ii = 5, ai = 14, oi = 5, si = 1500, ci = (0, H.createContext)(null);
function li() {
	let e = (0, H.use)(ci);
	if (!e) throw Error("Radial chart parts (<RadialBar />, <Tooltip />, …) must be used within <EvilRadialChart />");
	return e;
}
function X({ config: e, data: t, nameKey: n, children: r, className: i, chartProps: a, variant: o = "full", max: s, innerRadius: c = ni, outerRadius: l = ri, defaultSelectedDataKey: u = null, onSelectionChange: d, isLoading: f = !1, backgroundVariant: p }) {
	let g = (0, H.useId)().replace(/:/g, ""), [_, v] = (0, H.useState)(u), y = pi(f), b = ui(o), x = (0, H.useCallback)((e, t) => {
		v(e), d?.(e === null ? null : {
			dataKey: e,
			value: t ?? 0
		});
	}, [d]), S = (0, H.useMemo)(() => t.map((e) => ({
		...e,
		fill: `url(#${g}-radial-colors-${e[n]})`
	})), [
		t,
		n,
		g
	]), C = (0, H.useMemo)(() => ({
		config: e,
		nameKey: n,
		chartId: g,
		isLoading: f,
		selectedBar: _,
		selectBar: x
	}), [
		e,
		n,
		g,
		f,
		_,
		x
	]);
	return /* @__PURE__ */ (0, Y.jsx)(ci, {
		value: C,
		children: /* @__PURE__ */ (0, Y.jsxs)(h, {
			className: i,
			config: e,
			children: [/* @__PURE__ */ (0, Y.jsx)(le, { isLoading: f }), /* @__PURE__ */ (0, Y.jsxs)(qr, {
				id: g,
				data: f ? y : S,
				innerRadius: c,
				outerRadius: l,
				startAngle: b.startAngle,
				endAngle: b.endAngle,
				cx: b.cx,
				cy: b.cy,
				...a,
				children: [
					s != null && s > 0 && /* @__PURE__ */ (0, Y.jsx)(jn, {
						type: "number",
						domain: [0, s],
						tick: !1,
						axisLine: !1
					}),
					p && /* @__PURE__ */ (0, Y.jsx)(m, { variant: p }),
					r,
					f && /* @__PURE__ */ (0, Y.jsx)(mi, {}),
					/* @__PURE__ */ (0, Y.jsx)("defs", { children: /* @__PURE__ */ (0, Y.jsx)(di, {
						config: e,
						chartId: g
					}) })
				]
			})]
		})
	});
}
function ui(e) {
	return e === "semi" ? {
		startAngle: 180,
		endAngle: 0,
		cx: "50%",
		cy: "70%"
	} : {
		startAngle: 90,
		endAngle: -270,
		cx: "50%",
		cy: "50%"
	};
}
var di = ({ config: e, chartId: t }) => /* @__PURE__ */ (0, Y.jsx)(Y.Fragment, { children: Object.entries(e).map(([e, n]) => {
	let r = Qe(n);
	return /* @__PURE__ */ (0, Y.jsx)("linearGradient", {
		id: `${t}-radial-colors-${e}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: r === 1 ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)("stop", {
			offset: "0%",
			stopColor: `var(--color-${e}-0)`
		}), /* @__PURE__ */ (0, Y.jsx)("stop", {
			offset: "100%",
			stopColor: `var(--color-${e}-0)`
		})] }) : Array.from({ length: r }, (t, n) => {
			let i = `${n / (r - 1) * 100}%`;
			return /* @__PURE__ */ (0, Y.jsx)("stop", {
				offset: i,
				stopColor: `var(--color-${e}-${n}, var(--color-${e}-0))`
			}, i);
		})
	}, `${t}-radial-colors-${e}`);
}) });
function fi() {
	return Array.from({ length: oi }, (e, t) => ({
		name: `loading${t}`,
		value: 40 + Math.random() * 60
	}));
}
function pi(e) {
	let [t, n] = (0, H.useState)(0);
	return (0, H.useEffect)(() => {
		if (!e) return;
		let t = setInterval(() => {
			n((e) => e + 1);
		}, si);
		return () => clearInterval(t);
	}, [e]), (0, H.useMemo)(() => fi(), [t]);
}
var mi = () => /* @__PURE__ */ (0, Y.jsx)(zr, {
	dataKey: "value",
	cornerRadius: ii,
	barSize: ai,
	background: !0,
	isAnimationActive: !0,
	animationDuration: si,
	animationEasing: "ease-in-out",
	shape: (e) => /* @__PURE__ */ (0, Y.jsx)(A, {
		...e,
		fill: "currentColor",
		fillOpacity: .25
	})
});
X.RadialBar = function({ dataKey: e, cornerRadius: t = ii, barSize: n = ai, showBackground: r = !0, isClickable: i = !1, radialBarProps: a }) {
	let { nameKey: o, isLoading: s, selectedBar: c, selectBar: l } = li();
	return s ? null : /* @__PURE__ */ (0, Y.jsx)(zr, {
		dataKey: e,
		cornerRadius: t,
		barSize: n,
		background: r,
		className: "drop-shadow-sm",
		style: i ? { cursor: "pointer" } : void 0,
		onClick: (t, n) => {
			if (!i) return;
			let r = t, a = r?.[o] ?? String(n), s = Number(r?.[e] ?? 0);
			l(c === a ? null : a, s);
		},
		shape: (e) => {
			let t = e[o], n = c === null || c === t;
			return /* @__PURE__ */ (0, Y.jsx)(A, {
				...e,
				opacity: i && !n ? .15 : 1,
				className: "transition-opacity duration-200"
			});
		},
		...a
	});
}, X.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { nameKey: r, isLoading: i } = li();
	return i ? null : /* @__PURE__ */ (0, Y.jsx)(b, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, Y.jsx)(x, {
			nameKey: r,
			hideLabel: !0,
			roundness: t,
			variant: e
		})
	});
}, X.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { nameKey: i, isLoading: a, selectedBar: o, selectBar: s } = li();
	return a ? null : /* @__PURE__ */ (0, Y.jsx)(_, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, Y.jsx)(v, {
			selected: o,
			onSelectChange: s,
			isClickable: r,
			nameKey: i,
			variant: e
		})
	});
};
// src/react/stats/radial-card.tsx
var hi = [
	"bg-chart-1",
	"bg-chart-2",
	"bg-chart-3",
	"bg-chart-4",
	"bg-chart-5",
	"bg-chart-6"
], gi = [
	"aria-pressed:bg-chart-1/10 aria-pressed:ring-chart-1",
	"aria-pressed:bg-chart-2/10 aria-pressed:ring-chart-2",
	"aria-pressed:bg-chart-3/10 aria-pressed:ring-chart-3",
	"aria-pressed:bg-chart-4/10 aria-pressed:ring-chart-4",
	"aria-pressed:bg-chart-5/10 aria-pressed:ring-chart-5",
	"aria-pressed:bg-chart-6/10 aria-pressed:ring-chart-6"
];
function _i({ title: e, rows: t, empty: n, unit: r = (e) => z("manage:radialCard.videoUnit", { count: e }) }) {
	let [i, a] = (0, H.useState)(-1), [o, s] = (0, H.useState)(-1), c = Mt(t);
	if (!c.length) return /* @__PURE__ */ (0, Y.jsx)(g, {
		title: e,
		children: n
	});
	let d = o >= 0 ? o : i, f = c.reduce((e, t) => e + t.value, 0), p = c[d], m = c[i]?.href ? c[i] : void 0, h = (e) => a((t) => t === e ? -1 : e), _ = jt(c.map((e) => e.value)), v = c.map((e, t) => ({
		slice: en(t),
		count: e.value,
		arc: kt(e.value, _)
	}));
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: u,
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("header", {
				className: "flex min-w-0 flex-col gap-1",
				children: [/* @__PURE__ */ (0, Y.jsxs)("span", {
					className: "flex min-h-8 items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, Y.jsxs)("h3", {
						className: "flex min-w-0 items-center gap-1.5 text-title-2-medium wrap-anywhere text-text-primary",
						children: [p?.mark ? /* @__PURE__ */ (0, Y.jsx)(Ee, { mark: p.mark }) : null, p ? p.name : e]
					}), m ? /* @__PURE__ */ (0, Y.jsx)(l, {
						href: m.href,
						variant: "secondary",
						size: "small",
						trailingIcon: dt,
						className: "shrink-0",
						"aria-label": z("manage:radialCard.openInCatalog", { name: m.name }),
						"data-radial-open": "",
						children: z("manage:radialCard.openInCatalogShort")
					}) : null]
				}), /* @__PURE__ */ (0, Y.jsxs)("span", {
					className: "flex items-baseline gap-1.5",
					children: [/* @__PURE__ */ (0, Y.jsx)("b", {
						className: "text-display-4-medium tabular-nums text-text-primary",
						children: (p ? p.value : f).toLocaleString()
					}), /* @__PURE__ */ (0, Y.jsx)("small", {
						className: "text-body-2-regular text-text-secondary",
						children: r(p ? p.value : f)
					})]
				})]
			}),
			/* @__PURE__ */ (0, Y.jsx)("div", {
				role: "img",
				"aria-label": e,
				onPointerLeave: () => s(-1),
				children: /* @__PURE__ */ (0, Y.jsxs)(X, {
					data: v,
					nameKey: "slice",
					config: $t(c.map((e) => e.name)),
					max: _,
					innerRadius: "22%",
					className: "aspect-auto h-75 max-sm:h-65",
					children: [/* @__PURE__ */ (0, Y.jsx)(X.RadialBar, {
						dataKey: "arc",
						barSize: At(c.length),
						radialBarProps: {
							shape: (e) => /* @__PURE__ */ (0, Y.jsx)(A, {
								...e,
								opacity: d >= 0 && d !== e.index ? .3 : 1,
								className: "cursor-pointer transition-opacity duration-200"
							}),
							onClick: (e, t) => h(t),
							onMouseEnter: (e, t) => s(t)
						}
					}), /* @__PURE__ */ (0, Y.jsx)(y, {
						nameKey: "slice",
						valueKey: "count",
						hideLabel: !0
					})]
				})
			}),
			/* @__PURE__ */ (0, Y.jsx)("div", {
				className: "inline-grid w-full grid-cols-3 gap-2 max-sm:grid-cols-2",
				children: c.map((e, t) => /* @__PURE__ */ (0, Y.jsxs)("button", {
					type: "button",
					"aria-pressed": i === t,
					onClick: () => h(t),
					onPointerEnter: () => s(t),
					onPointerLeave: () => s(-1),
					onFocus: () => s(t),
					onBlur: () => s(-1),
					className: Ge("flex min-w-0 cursor-pointer flex-col items-start gap-1 rounded-xl bg-background-tertiary-default p-2.5 text-left outline-none aria-pressed:ring-1 aria-pressed:ring-inset focus-visible:ring-2 focus-visible:ring-border-focus-ring", gi[t % 6]),
					children: [
						/* @__PURE__ */ (0, Y.jsxs)("span", {
							className: "flex min-w-0 max-w-full items-start gap-1.5 text-caption-1-regular text-text-secondary",
							children: [/* @__PURE__ */ (0, Y.jsx)("i", {
								"aria-hidden": !0,
								className: Ge("mt-0.5 size-3 shrink-0 rounded-sm", hi[t % 6])
							}), /* @__PURE__ */ (0, Y.jsxs)("span", {
								className: "inline-flex min-w-0 items-start gap-1.5 wrap-anywhere",
								children: [e.mark ? /* @__PURE__ */ (0, Y.jsx)(Ee, { mark: e.mark }) : null, e.name]
							})]
						}),
						/* @__PURE__ */ (0, Y.jsx)("b", {
							className: "text-title-2-medium tabular-nums text-text-primary",
							children: e.value.toLocaleString()
						}),
						e.bytes == null ? null : /* @__PURE__ */ (0, Y.jsx)("small", {
							className: "text-caption-1-regular text-text-secondary",
							children: F(e.bytes)
						})
					]
				}, en(t)))
			})
		]
	});
}
// src/react/stats/coverage-items.tsx
var vi = [
	{
		id: "code",
		label: z("manage:shared.code"),
		min: 108,
		width: 150,
		value: (e) => e.code || "",
		render: (e) => e.code || "—"
	},
	{
		id: "location",
		label: z("manage:reviewEvidence.fileLocation"),
		min: 88,
		width: 112,
		value: (e) => e.location,
		render: (e) => ne[e.location] ?? e.location
	},
	{
		id: "library",
		label: z("catalog:shared.library"),
		width: 144,
		render: (e) => /* @__PURE__ */ (0, Y.jsx)(se, { item: { library_id: e.library_id } })
	},
	{
		id: "name",
		label: z("manage:shared.fileName"),
		min: 140,
		width: 240,
		value: (e) => e.name || "",
		render: (e) => /* @__PURE__ */ (0, Y.jsx)("span", {
			className: "block truncate",
			title: e.name || void 0,
			children: e.name || "—"
		})
	}
];
function yi({ search: e, route: t }) {
	let n = Sn(rn(t)), r = n.data, i = z(f[t.field][+(t.state === "missing")]), a = R(e, {
		tab: "coverage",
		metric: null,
		state: null,
		page: null,
		limit: null,
		sort: null,
		dir: null,
		q: null
	}), c = (t) => {
		let n = R(e, t);
		Zt(n), un(document.getElementById("stats"), { search: new URL(n, location.origin).search });
	}, l = n.error ? /* @__PURE__ */ (0, Y.jsx)(he, {
		titleKey: "manage:stats.itemsLoadFailed",
		query: n
	}) : null;
	return /* @__PURE__ */ (0, Y.jsx)(In, { children: /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: "flex min-w-0 flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, Y.jsxs)(o, {
				"aria-label": z("manage:manageHeader.breadcrumbLabel"),
				children: [/* @__PURE__ */ (0, Y.jsx)(s, {
					href: a,
					children: /* @__PURE__ */ (0, Y.jsx)("span", {
						"data-copy-key": "manage.stats.coverageSummary",
						children: z("manage:stats.coverageSummary")
					})
				}), /* @__PURE__ */ (0, Y.jsx)(s, {
					current: !0,
					children: i
				})]
			}),
			r && l,
			/* @__PURE__ */ (0, Y.jsx)(ti, {
				selectionScope: t.q,
				preferenceId: "stats-coverage",
				label: i,
				items: r?.items ?? [],
				columns: vi,
				busy: n.isPending,
				unavailable: r ? null : l,
				emptyState: t.q ? /* @__PURE__ */ (0, Y.jsx)("span", {
					"data-copy-key": "manage.stats.noMatchingWorks",
					children: z("manage:stats.noMatchingWorks")
				}) : void 0,
				toolbarSearch: /* @__PURE__ */ (0, Y.jsx)(D, {
					value: t.q,
					fullWidth: !0,
					label: z("catalog:videoWall.searchPlaceholder"),
					placeholder: z("catalog:videoWall.searchPlaceholder"),
					onQuery: (e) => {
						e !== t.q && c({
							q: e || null,
							page: null
						});
					}
				}),
				remotePage: {
					total: r?.total,
					pagination: {
						pageIndex: (r?.page ?? t.page) - 1,
						pageSize: t.limit
					},
					sorting: t.sort ? [{
						id: t.sort,
						desc: t.desc
					}] : [],
					onSort: ([e]) => c({
						sort: e?.id ?? null,
						dir: e?.desc ? "desc" : null,
						page: null
					}),
					onPage: ({ pageIndex: e, pageSize: n }) => {
						n !== t.limit && Ft("stats-coverage", n), c({
							page: e ? String(e + 1) : null,
							limit: String(n)
						});
					}
				}
			}, `${t.field}:${t.state}`)
		]
	}) });
}
// src/react/stats/stats-page.tsx
var bi = Xt("library"), xi = 10, Z = d[5], Si = d[4], Ci = `${Re()} flex flex-col gap-4`, wi = (e) => z("manage:radialCard.videoUnit", { count: e }), Ti = (e) => z("manage:stats.viewingUnit", { count: e }), Ei = z("manage:stats.noVideoHint"), Di = z("manage:stats.noTagHint"), Oi = z("manage:stats.noWatchHint"), ki = z("manage:stats.noTagSourceHint"), Ai = z("manage:stats.noVolumeHint"), ji = z("manage:stats.noLibraryHint"), Mi = z("manage:stats.noLengthHint"), Ni = z("manage:stats.noQualityHint"), Pi = z("manage:stats.noPlayTimeHint"), Fi = z("manage:stats.noReplayHint"), Ii = (e, t) => Math.min(Math.max(e, 0), t), Li = "flex min-h-16 min-w-0 flex-col gap-1.5 rounded-2lg bg-background-primary-default p-3", Ri = "cursor-pointer outline-none hover:bg-card-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring focus-visible:ring-offset-3";
function Q({ term: e, value: t, href: n }) {
	let r = /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)("span", {
		className: "text-caption-1-regular text-text-secondary",
		children: e
	}), /* @__PURE__ */ (0, Y.jsx)("b", {
		className: "text-title-3-medium tabular-nums text-text-primary",
		children: P(t)
	})] });
	return n ? /* @__PURE__ */ (0, Y.jsx)("a", {
		href: n,
		"data-stat-fact": "",
		className: `${Li} ${Ri}`,
		children: r
	}) : /* @__PURE__ */ (0, Y.jsx)("div", {
		className: Li,
		children: r
	});
}
function zi({ field: e, value: t, total: n, search: r }) {
	let i = Math.max(n, 1), [a, o] = f[e], s = z(a);
	return /* @__PURE__ */ (0, Y.jsx)("div", {
		className: "flex flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: _t(t) ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 tabular-nums",
			children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "flex items-baseline gap-2",
				children: [/* @__PURE__ */ (0, Y.jsxs)(ie, {
					href: R(r, {
						metric: e,
						state: "present"
					}),
					size: "small",
					variant: "secondary",
					children: [
						/* @__PURE__ */ (0, Y.jsx)("span", {
							"data-copy-key": a.replace(":", "."),
							children: s
						}),
						" ",
						P(t)
					]
				}), /* @__PURE__ */ (0, Y.jsx)("span", {
					className: "text-caption-1-regular text-text-secondary",
					children: Dt(t, n)
				})]
			}), /* @__PURE__ */ (0, Y.jsxs)(ie, {
				href: R(r, {
					metric: e,
					state: "missing"
				}),
				size: "small",
				children: [
					/* @__PURE__ */ (0, Y.jsx)("span", {
						"data-copy-key": o.replace(":", "."),
						children: z(o)
					}),
					" ",
					P(n - t)
				]
			})]
		}), /* @__PURE__ */ (0, Y.jsx)(k, {
			meter: !0,
			label: z("manage:shared.termProgress", {
				term: s,
				value: P(t),
				total: n.toLocaleString()
			}),
			value: Ii(t, i),
			max: i
		})] }) : /* @__PURE__ */ (0, Y.jsxs)("p", {
			className: "flex justify-between gap-3 text-body-2-regular text-text-secondary",
			children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: s }), /* @__PURE__ */ (0, Y.jsx)("span", { children: z("manage:shared.unknown") })]
		})
	});
}
function Bi({ term: e, figure: t, unit: n }) {
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "flex shrink-0 flex-col gap-0.5 pb-5 md:w-64 md:pr-6 md:pb-0",
		children: [
			/* @__PURE__ */ (0, Y.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: e
			}),
			/* @__PURE__ */ (0, Y.jsx)("b", {
				className: "text-display-4-medium tabular-nums text-text-primary",
				children: t
			}),
			/* @__PURE__ */ (0, Y.jsx)("span", {
				className: "text-body-2-regular text-text-secondary",
				children: n
			})
		]
	});
}
function Vi({ headline: e, children: t }) {
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: `${Ci} md:flex-row md:gap-6`,
		children: [e, /* @__PURE__ */ (0, Y.jsx)("div", {
			className: "min-w-0 grow",
			children: t
		})]
	});
}
function Hi({ data: e }) {
	return e.by_loc.reduce((e, t) => e + t.videos, 0) ? /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "inline-grid w-full gap-5 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, Y.jsx)(_i, {
				title: z("manage:stats.cloudAndLocal"),
				empty: Ei,
				rows: e.by_loc.map((e) => ({
					name: ne[e.k] ?? e.k,
					value: e.videos,
					bytes: e.bytes,
					mark: ue[e.k] || "database",
					href: j({ loc: e.k })
				}))
			}), /* @__PURE__ */ (0, Y.jsx)(_i, {
				title: z("manage:shared.library"),
				empty: ji,
				rows: e.by_library.map((e) => ({
					name: e.name,
					value: e.videos,
					bytes: e.bytes,
					mark: ue[e.icon] || e.icon || "database",
					href: j({ column_filters: JSON.stringify({ library: [e.k] }) })
				}))
			})]
		}), /* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "inline-grid w-full gap-5 md:grid-cols-2 xl:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, Y.jsx)(V, {
					title: z("manage:shared.duration"),
					unit: wi,
					series: z("manage:processingTraffic.sourceVideos"),
					color: Z,
					rows: vt(e.by_length).map((t, n) => ({
						...t,
						href: j({ len: e.by_length[n].k })
					})),
					empty: Mi,
					onOpen: Zt
				}),
				/* @__PURE__ */ (0, Y.jsx)(V, {
					title: z("manage:shared.quality"),
					unit: wi,
					series: z("manage:processingTraffic.sourceVideos"),
					color: Z,
					rows: Ie(e.by_quality),
					empty: Ni
				}),
				/* @__PURE__ */ (0, Y.jsx)(V, {
					title: z("manage:stats.fileTypes"),
					unit: (e) => z("manage:stats.itemsUnit", { count: e }),
					series: z("manage:stats.itemsSeries"),
					color: Z,
					layout: "horizontal",
					rows: St(e.by_medium),
					empty: Ei
				})
			]
		})]
	}) : /* @__PURE__ */ (0, Y.jsx)(E, {
		icon: de,
		title: z("manage:stats.noVideosTitle"),
		actions: /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "secondary",
			href: "/subscriptions?tab=add",
			size: "small",
			children: z("manage:stats.newFollow")
		}), /* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "primary",
			href: bi,
			size: "small",
			children: z("manage:shared.addMedia")
		})] }),
		children: Ei
	});
}
function Ui({ data: e }) {
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(kn, {
		activity: e.play_activity,
		title: z("manage:stats.playTimes"),
		dailyTitle: z("manage:stats.dailyPlays"),
		words: {
			unit: Ti,
			series: z("manage:shared.video"),
			cell: (e) => z("manage:stats.viewingCell", { count: e })
		},
		tone: 5,
		empty: Pi
	}), /* @__PURE__ */ (0, Y.jsx)(V, {
		title: z("manage:stats.plays"),
		unit: Ti,
		series: z("manage:shared.video"),
		color: Si,
		rows: It(e.replays),
		empty: Fi
	})] });
}
function Wi({ attribution: e, search: t }) {
	return /* @__PURE__ */ (0, Y.jsx)("div", {
		className: "flex flex-col",
		children: Object.keys(f).map((n) => /* @__PURE__ */ (0, Y.jsx)(zi, {
			field: n,
			value: e[n],
			total: e.videos,
			search: t
		}, n))
	});
}
function Gi({ volume: e }) {
	let t = e.total, n = e.used ?? 0, r = ze(e, "label");
	return /* @__PURE__ */ (0, Y.jsxs)("article", {
		className: "flex min-w-0 flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("header", {
				className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
				children: [/* @__PURE__ */ (0, Y.jsx)("h3", {
					className: "min-w-0 break-words",
					children: r
				}), t == null ? e.online ? /* @__PURE__ */ (0, Y.jsx)(De, { children: z("manage:stats.capacityNotFound") }) : /* @__PURE__ */ (0, Y.jsx)(Fn, { online: !1 }) : /* @__PURE__ */ (0, Y.jsxs)("b", {
					className: "whitespace-nowrap tabular-nums",
					children: [F(n), /* @__PURE__ */ (0, Y.jsx)("span", {
						className: "ml-1.5 text-caption-1-regular text-text-secondary",
						children: Dt(n, t)
					})]
				})]
			}),
			t == null ? null : /* @__PURE__ */ (0, Y.jsx)(k, {
				meter: !0,
				label: z("manage:stats.volumeUsage", { volume: r }),
				value: Ii(n, Math.max(t, 1)),
				max: Math.max(t, 1)
			}),
			/* @__PURE__ */ (0, Y.jsxs)("p", {
				className: "flex justify-between gap-3 text-caption-1-regular text-text-secondary",
				children: [/* @__PURE__ */ (0, Y.jsx)("span", {
					className: "min-w-0 break-words",
					children: e.root ?? z("manage:stats.notMapped")
				}), t == null ? null : /* @__PURE__ */ (0, Y.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: z("manage:stats.volumeFreeTotal", {
						free: F(e.free ?? 0),
						total: F(t)
					})
				})]
			})
		]
	});
}
function Ki({ volumes: e }) {
	return e.length ? /* @__PURE__ */ (0, Y.jsx)("div", {
		className: "flex flex-col",
		children: e.map((e) => /* @__PURE__ */ (0, Y.jsx)(Gi, { volume: e }, `${e.kind}:${e.label}`))
	}) : /* @__PURE__ */ (0, Y.jsx)(E, {
		icon: Oe,
		title: z("manage:stats.noStorageTitle"),
		actions: /* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "primary",
			href: bi,
			size: "small",
			children: z("manage:shared.addMedia")
		}),
		children: Ai
	});
}
function qi({ tags: e, tagLabel: t, onTag: n, hasMedia: r }) {
	if (!e.length) return /* @__PURE__ */ (0, Y.jsx)(E, {
		icon: yt,
		title: z("manage:stats.noContentTagsTitle"),
		actions: /* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "secondary",
			href: r ? "/data-cleanup" : "/settings/library",
			size: "small",
			children: z(r ? "manage:shared.fillInMetadata" : "manage:shared.addMedia")
		}),
		children: Di
	});
	let i = Math.max(1, ...e.map((e) => e.n));
	return /* @__PURE__ */ (0, Y.jsx)(An, {
		previewCount: xi,
		ranked: !0,
		className: "inline-grid w-full gap-x-6 gap-y-1 sm:grid-cols-2",
		rows: e.map((e, r) => ({
			key: `${e.k}:${r}`,
			share: e.n / i * 100,
			name: t(e.k),
			value: e.n.toLocaleString(),
			onPress: () => n(e.k)
		}))
	});
}
var Ji = [{
	id: "progress",
	label: z("catalog:catalogList.watchProgress"),
	min: 180,
	width: 240,
	value: Dn,
	render: (e) => {
		let t = Dn(e);
		return /* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-1",
			children: [/* @__PURE__ */ (0, Y.jsx)(k, {
				meter: !0,
				label: z("manage:stats.watchedShare", { percent: t.toFixed(0) }),
				value: t
			}), /* @__PURE__ */ (0, Y.jsxs)("small", {
				className: "text-caption-1-regular text-text-secondary",
				children: [
					z("manage:stats.watchedReached", {
						watched: t.toFixed(0),
						reached: Nt(e).toFixed(0)
					}),
					" · ",
					En(e)
				]
			})]
		});
	}
}];
function Yi({ rows: e, hasMedia: t }) {
	return e.length ? /* @__PURE__ */ (0, Y.jsx)(ti, {
		preferenceId: "stats-recent",
		searchText: (e) => [e.name, e.creator].filter(Boolean).join(" "),
		label: z("manage:stats.recentlyWatched"),
		items: e,
		columns: Ji
	}) : /* @__PURE__ */ (0, Y.jsx)(E, {
		icon: ln,
		title: z("manage:stats.noWatchHistoryTitle"),
		actions: /* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "secondary",
			href: t ? "/" : "/settings/library",
			size: "small",
			children: z(t ? "manage:shared.browseCollection" : "manage:shared.addMedia")
		}),
		children: Oi
	});
}
function Xi({ sources: e, videos: t }) {
	return e.length ? /* @__PURE__ */ (0, Y.jsx)("div", {
		className: "inline-grid w-full gap-x-8 gap-y-6 sm:grid-cols-2",
		children: e.map((e) => /* @__PURE__ */ (0, Y.jsxs)("article", {
			className: "flex min-w-0 flex-col gap-1.5",
			children: [
				/* @__PURE__ */ (0, Y.jsxs)("header", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, Y.jsx)("h3", {
						className: "min-w-0 text-body-2-medium break-words text-text-primary",
						children: e.k
					}), /* @__PURE__ */ (0, Y.jsxs)("b", {
						className: "text-body-2-medium whitespace-nowrap text-text-primary",
						children: [e.assets.toLocaleString(), /* @__PURE__ */ (0, Y.jsx)("small", {
							className: "ml-1 text-caption-1-regular font-normal text-text-secondary",
							children: wi(e.assets)
						})]
					})]
				}),
				/* @__PURE__ */ (0, Y.jsx)(k, {
					meter: !0,
					label: z("manage:stats.tagSourceCoverage", { source: e.k }),
					value: Ii(e.assets, Math.max(t, 1)),
					max: Math.max(t, 1)
				}),
				/* @__PURE__ */ (0, Y.jsx)("small", {
					className: "text-caption-1-regular text-text-secondary",
					children: z("manage:stats.tagsCount", { count: e.n })
				})
			]
		}, e.k))
	}) : /* @__PURE__ */ (0, Y.jsx)(E, {
		icon: yt,
		title: z("manage:stats.noTagSourcesTitle"),
		actions: /* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "secondary",
			href: t ? "/data-cleanup" : "/settings/library",
			size: "small",
			children: z(t ? "manage:shared.fillInMetadata" : "manage:shared.addMedia")
		}),
		children: ki
	});
}
function $({ id: e, label: n, figure: r, detail: i, icon: a, accent: o }) {
	return /* @__PURE__ */ (0, Y.jsx)(t, {
		id: e,
		"data-stat-host": "",
		className: nn({ selectable: !0 }),
		children: /* @__PURE__ */ (0, Y.jsx)(Ln, {
			label: n,
			icon: a,
			accent: o,
			figure: r,
			meta: i
		})
	});
}
function Zi({ search: e = "", ...t }) {
	let n = We(e);
	return n ? /* @__PURE__ */ (0, Y.jsx)(yi, {
		search: e,
		route: n
	}) : /* @__PURE__ */ (0, Y.jsx)(Qi, {
		...t,
		search: e
	});
}
function Qi({ search: i, ...a }) {
	let [o, s] = (0, H.useState)(() => new URLSearchParams(i)), c = o.get("tab") || "inventory", l = o.get("breakdown") || "tags";
	function u(e, t) {
		let n = new URLSearchParams(o);
		n.set(e, t), s(n), Zt(R(n.toString(), {}), { replace: !0 });
	}
	let d = Sn({
		queryKey: ye,
		queryFn: ({ signal: e }) => qe(e)
	}), f = d.data;
	if (!f) return /* @__PURE__ */ (0, Y.jsx)(In, { children: d.isPending ? /* @__PURE__ */ (0, Y.jsx)("div", {
		"data-skeleton": "",
		dangerouslySetInnerHTML: { __html: an() }
	}) : /* @__PURE__ */ (0, Y.jsx)(he, {
		titleKey: "manage:stats.loadFailedTitle",
		query: d
	}) });
	let p = f.consumption, m = f.storage_summary, h = f.by_loc.reduce((e, t) => e + t.videos, 0), g = f.by_loc.reduce((e, t) => e + t.bytes, 0), _ = _t(f.tag_cov) ? Dt(f.tag_cov, f.attribution.videos) : z("manage:shared.unknown"), v = `${P(f.tag_cov)} / ${f.attribution.videos.toLocaleString()}`, y = h > 0 || f.top_tags.length > 0 || f.recent.length > 0 || f.tag_source.length > 0;
	return /* @__PURE__ */ (0, Y.jsxs)(In, { children: [
		d.error ? /* @__PURE__ */ (0, Y.jsx)(he, {
			titleKey: "manage:stats.loadFailedTitle",
			query: d
		}) : null,
		/* @__PURE__ */ (0, Y.jsxs)(n, {
			selectedKey: [
				"inventory",
				"viewing",
				"coverage",
				"storage"
			].includes(c) ? c : "inventory",
			onSelectionChange: (e) => u("tab", String(e)),
			className: "flex flex-col gap-4",
			children: [
				/* @__PURE__ */ (0, Y.jsxs)(r, {
					"aria-label": z("manage:stats.viewsLabel"),
					className: be,
					children: [
						/* @__PURE__ */ (0, Y.jsx)($, {
							id: "inventory",
							label: z("manage:statsSkeleton.collection"),
							icon: je,
							accent: 0,
							figure: h.toLocaleString(),
							detail: F(g)
						}),
						/* @__PURE__ */ (0, Y.jsx)($, {
							id: "viewing",
							label: z("manage:shared.watched"),
							icon: ke,
							accent: 1,
							figure: P(p.played),
							detail: Ot(p.play_seconds)
						}),
						/* @__PURE__ */ (0, Y.jsx)($, {
							id: "coverage",
							label: z("manage:statsSkeleton.contentTags"),
							icon: yt,
							accent: 2,
							figure: _,
							detail: v
						}),
						/* @__PURE__ */ (0, Y.jsx)($, {
							id: "storage",
							label: z("manage:statsSkeleton.spaceUsed"),
							icon: Oe,
							accent: 3,
							figure: z("manage:stats.volumeCount", { count: m.online }),
							detail: m.measured ? z("manage:stats.usedSize", { size: F(m.used) }) : z("manage:stats.capacityNotFound")
						})
					]
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "inventory",
					children: /* @__PURE__ */ (0, Y.jsx)(Hi, {
						data: f,
						...a
					})
				}),
				/* @__PURE__ */ (0, Y.jsxs)(e, {
					id: "viewing",
					className: "flex flex-col gap-5",
					children: [/* @__PURE__ */ (0, Y.jsx)(Vi, {
						headline: /* @__PURE__ */ (0, Y.jsx)(Bi, {
							term: z("manage:stats.watchedTerm"),
							figure: P(p.played),
							unit: z("manage:stats.videosWithPlays", { count: p.played ?? 0 })
						}),
						children: /* @__PURE__ */ (0, Y.jsxs)("div", {
							className: "inline-grid w-full gap-3 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, Y.jsx)(Q, {
									term: z("manage:stats.watchedInCollection"),
									value: p.library_played,
									href: j({ state: "played" })
								}),
								/* @__PURE__ */ (0, Y.jsx)(Q, {
									term: z("manage:stats.watchedOnline"),
									value: p.online_played
								}),
								/* @__PURE__ */ (0, Y.jsx)(Q, {
									term: z("manage:stats.climaxCount"),
									value: p.o_total
								}),
								/* @__PURE__ */ (0, Y.jsx)(Q, {
									term: z("manage:stats.skimmed"),
									value: p.skimmed
								}),
								/* @__PURE__ */ (0, Y.jsx)(Q, {
									term: z("manage:shared.like"),
									value: p.liked,
									href: j({ state: "liked" })
								}),
								/* @__PURE__ */ (0, Y.jsx)(Q, {
									term: z("manage:stats.disliked"),
									value: p.dislike,
									href: j({ state: "dislike" })
								}),
								/* @__PURE__ */ (0, Y.jsx)(Q, {
									term: z("manage:stats.seenIt"),
									value: p.seen,
									href: j({ state: "seen" })
								}),
								/* @__PURE__ */ (0, Y.jsx)(Q, {
									term: z("manage:managePages.trash"),
									value: p.trash,
									href: "/trash"
								})
							]
						})
					}), /* @__PURE__ */ (0, Y.jsx)(Ui, { data: f })]
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "coverage",
					children: /* @__PURE__ */ (0, Y.jsx)(Vi, {
						headline: /* @__PURE__ */ (0, Y.jsx)(Bi, {
							term: z("manage:stats.contentTagCoverage"),
							figure: _,
							unit: v
						}),
						children: /* @__PURE__ */ (0, Y.jsx)(Wi, {
							attribution: f.attribution,
							search: o.toString()
						})
					})
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "storage",
					children: /* @__PURE__ */ (0, Y.jsx)(Vi, {
						headline: /* @__PURE__ */ (0, Y.jsx)(Bi, {
							term: z("manage:statsSkeleton.spaceUsed"),
							figure: m.measured.toLocaleString(),
							unit: z("manage:stats.volumesMeasured", { count: m.measured })
						}),
						children: /* @__PURE__ */ (0, Y.jsx)(Ki, {
							volumes: f.storage_volumes,
							...a
						})
					})
				})
			]
		}),
		y ? /* @__PURE__ */ (0, Y.jsxs)(n, {
			selectedKey: [
				"tags",
				"recent",
				"sources"
			].includes(l) ? l : "tags",
			onSelectionChange: (e) => u("breakdown", String(e)),
			className: `${Re({ padding: "none" })} flex flex-col`,
			children: [
				/* @__PURE__ */ (0, Y.jsx)("div", {
					className: "px-4 pt-3",
					children: /* @__PURE__ */ (0, Y.jsxs)(xe, {
						"aria-label": z("manage:stats.breakdownsLabel"),
						className: ve,
						children: [
							/* @__PURE__ */ (0, Y.jsx)(t, {
								id: "tags",
								className: _e,
								children: z("manage:statsSkeleton.contentTags")
							}),
							/* @__PURE__ */ (0, Y.jsx)(t, {
								id: "recent",
								className: _e,
								children: z("manage:stats.recentlyWatched")
							}),
							/* @__PURE__ */ (0, Y.jsx)(t, {
								id: "sources",
								className: _e,
								children: z("manage:stats.tagSources")
							})
						]
					})
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "tags",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, Y.jsx)(qi, {
						tags: f.top_tags,
						hasMedia: h > 0,
						...a
					})
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "recent",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, Y.jsx)(Yi, {
						rows: f.recent,
						hasMedia: h > 0
					})
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "sources",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, Y.jsx)(Xi, {
						sources: f.tag_source,
						videos: f.attribution.videos
					})
				})
			]
		}) : null
	] });
}
export { Zi as StatsPage };

//# debugId=59ff277a-f508-4a7f-accd-54ef4ec92ffa