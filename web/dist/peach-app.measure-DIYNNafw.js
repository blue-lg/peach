(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "1d7041fe-01f6-4670-bd16-e2ffde078225", e._sentryDebugIdIdentifier = "sentry-dbid-1d7041fe-01f6-4670-bd16-e2ffde078225");
	} catch {}
})();
import { measureViewportBox as e, mixNumber as t, noop$1 as n } from "./peach-app.js";
// node_modules/motion-dom/dist/es/projection/utils/has-transform.mjs
function r(e) {
	return e === void 0 || e === 1;
}
function i({ scale: e, scaleX: t, scaleY: n }) {
	return !r(e) || !r(t) || !r(n);
}
var a = [
	"rotate",
	"rotateX",
	"rotateY",
	"rotateZ",
	"skewX",
	"skewY"
];
function o(e) {
	return i(e) || c(e) || s(e);
}
function s(e) {
	return e.z || e.rotate || e.rotateX || e.rotateY || e.rotateZ || e.skewX || e.skewY;
}
function c(e) {
	return l(e.x) || l(e.y);
}
function l(e) {
	return e && e !== "0%";
}
// node_modules/motion-dom/dist/es/projection/geometry/delta-apply.mjs
function u(e, t, n) {
	return n + t * (e - n);
}
function d(e, t, n, r, i) {
	return i !== void 0 && (e = u(e, i, r)), u(e, n, r) + t;
}
function f(e, t = 0, n = 1, r, i) {
	e.min = d(e.min, t, n, r, i), e.max = d(e.max, t, n, r, i);
}
function p(e, { x: t, y: n }) {
	f(e.x, t.translate, t.scale, t.originPoint), f(e.y, n.translate, n.scale, n.originPoint);
}
var m = .999999999999, h = 1.0000000000001;
function g(e, t, n, r = !1) {
	let i = n.length;
	if (!i) return;
	t.x = t.y = 1;
	let a, s;
	for (let c = 0; c < i; c++) a = n[c], s = a.projectionDelta, a.options.visualElement?.props.style?.display !== "contents" && (r === !0 && a.options.layoutScroll && a.scroll && a !== a.root && (_(e.x, -a.scroll.offset.x), _(e.y, -a.scroll.offset.y)), s && (t.x *= s.x.scale, t.y *= s.y.scale, p(e, s)), r && (r.path?.[c] || r) !== a && o(a.latestValues) && b(e, a.latestValues, a.layout?.layoutBox));
	t.x < h && t.x > m && (t.x = 1), t.y < h && t.y > m && (t.y = 1);
}
function _(e, t) {
	e.min += t, e.max += t;
}
function v(e, n, r, i, a = .5) {
	f(e, n, r, t(e.min, e.max, a), i);
}
function y(e, t) {
	return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e;
}
function b(e, t, n) {
	let r = n ?? e;
	v(e.x, y(t.x, r.x), t.scaleX, t.scale, t.originX), v(e.y, y(t.y, r.y), t.scaleY, t.scale, t.originY);
}
// node_modules/motion-dom/dist/es/projection/geometry/delta-calc.mjs
var x = .9999, S = 1.0001, C = -.01, w = .01;
function T(e) {
	return e.max - e.min;
}
function E(e, t, n) {
	return Math.abs(e - t) <= n;
}
function D(e, n, r, i = .5) {
	e.origin = i, e.originPoint = t(n.min, n.max, e.origin), e.scale = T(r) / T(n), e.translate = t(r.min, r.max, e.origin) - e.originPoint, (e.scale >= x && e.scale <= S || isNaN(e.scale)) && (e.scale = 1), (e.translate >= C && e.translate <= w || isNaN(e.translate)) && (e.translate = 0);
}
function O(e, t, n, r) {
	D(e.x, t.x, n.x, r?.originX), D(e.y, t.y, n.y, r?.originY);
}
function k(e, n, r, i = 0) {
	e.min = (i ? t(r.min, r.max, i) : r.min) + n.min, e.max = e.min + T(n);
}
function A(e, t, n, r) {
	k(e.x, t.x, n.x, r?.x), k(e.y, t.y, n.y, r?.y);
}
function j(e, n, r, i = 0) {
	let a = i ? t(r.min, r.max, i) : r.min;
	e.min = n.min - a, e.max = e.min + T(n);
}
function M(e, t, n, r) {
	j(e.x, t.x, n.x, r?.x), j(e.y, t.y, n.y, r?.y);
}
// node_modules/motion-dom/dist/es/projection/geometry/round.mjs
var N = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), P;
function F(e, t) {
	e.min = t(e.min), e.max = t(e.max);
}
function I(e) {
	P ??= N("applewebkit/") && !N("chrome/") ? Math.round : n, F(e.x, P), F(e.y, P);
}
// node_modules/motion-dom/dist/es/projection/utils/each-axis.mjs
function L(e) {
	return [e("x"), e("y")];
}
// node_modules/motion-dom/dist/es/projection/utils/measure.mjs
function R(t, n, r) {
	let i = e(t, r), { scroll: a } = n;
	return a && (_(i.x, a.offset.x), _(i.y, a.offset.y)), i;
}
var z = () => ({
	x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
	y: document.documentElement.scrollTop || document.body?.scrollTop || 0
});
export { a as angleTransforms, p as applyBoxDelta, g as applyTreeDeltas, O as calcBoxDelta, T as calcLength, A as calcRelativeBox, M as calcRelativePosition, L as eachAxis, c as has2DTranslate, s as hasDistortingTransform, i as hasScale, o as hasTransform, E as isNear, z as measureDocumentScroll, R as measurePageBox, I as roundBox, u as scalePoint, b as transformBox, _ as translateAxis };

//# debugId=1d7041fe-01f6-4670-bd16-e2ffde078225