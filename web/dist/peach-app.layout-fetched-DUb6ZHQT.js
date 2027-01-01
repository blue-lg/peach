(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "4fea8583-306d-43ce-b832-6559ffea7306", e._sentryDebugIdIdentifier = "sentry-dbid-4fea8583-306d-43ce-b832-6559ffea7306");
	} catch {}
})();
import { SubscriptionManager as e, __toESM as t, addDomEvent as n, addToScope as r, addUniqueItem as i, analyseComplexValue as a, asNumber as o, bindToScope as s, buildTransformer as c, calcGeneratorDuration as l, cancelFrame as u, circOut as d, clamp as f, compositorLayers as p, createBox as m, createDelta as h, frame as g, frameData as _, frameSteps as v, getOptimisedAppearId as y, getSpringOptions as ee, getValueTransition as te, isRepainting as ne, isSVGElement as re, microtask as ie, mixNumber as b, motionValue as ae, noop$1 as oe, notifyLayoutAnimationStart as se, percent as x, progress as ce, px as S, removeItem as C, require_jsx_runtime as le, require_react as ue, resolveMotionValue as w, rootProjectionNode as T, scaleCorrectors as E, secondsToMilliseconds as de, spring as fe, startValueAnimation as pe, time as D, transformGroups as me, transformProps as he } from "./peach-app.js";
import { angleTransforms as O, applyBoxDelta as ge, applyTreeDeltas as _e, calcBoxDelta as k, calcLength as A, calcRelativeBox as ve, calcRelativePosition as j, eachAxis as M, has2DTranslate as N, hasDistortingTransform as ye, hasScale as P, hasTransform as F, isNear as be, measureDocumentScroll as xe, roundBox as Se, scalePoint as I, transformBox as L, translateAxis as R } from "./peach-app.measure-DIYNNafw.js";
// node_modules/motion-dom/dist/es/frameloop/flush-frame.mjs
function Ce() {
	let e = D.now();
	_.delta = f(0, 1e3 / 60, e - _.timestamp), _.timestamp = e, _.isProcessing = !0, v.update.process(_), v.preRender.process(_), v.render.process(_), _.isProcessing = !1;
}
// node_modules/motion-dom/dist/es/stats/buffer.mjs
var z = {
	value: null,
	addProjectionMetrics: null,
	countProjection: void 0
};
// node_modules/motion-dom/dist/es/utils/delay.mjs
function we(e, t) {
	let n = D.now();
	e = s(e);
	let i = ({ timestamp: r }) => {
		let a = r - n;
		a >= t && (u(i), e(a - t));
	};
	return g.setup(i, !0), r(() => u(i));
}
// node_modules/motion-dom/dist/es/utils/is-ref-object.mjs
function Te(e) {
	return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
// node_modules/motion-dom/dist/es/utils/is-svg-svg-element.mjs
function Ee(e) {
	return re(e) && e.tagName === "svg";
}
// node_modules/motion-dom/dist/es/utils/border-radius.mjs
var B = [
	"borderTopLeftRadius",
	"borderTopRightRadius",
	"borderBottomRightRadius",
	"borderBottomLeftRadius"
], De = (e) => typeof e == "number" || S.test(e);
function Oe(e, t, n, r, i, a) {
	i ? (e.opacity = b(0, n.opacity ?? 1, Ae(r)), e.opacityExit = b(t.opacity ?? 1, 0, je(r))) : a && (e.opacity = b(t.opacity ?? 1, n.opacity ?? 1, r));
	for (let i = 0; i < B.length; i++) {
		let a = B[i], s = ke(t, a), c = ke(n, a);
		(s !== void 0 || c !== void 0) && (s ||= 0, c ||= 0, s === 0 || c === 0 || De(s) === De(c) ? (e[a] = Math.max(b(o(s), o(c), r), 0), (x.test(c) || x.test(s)) && (e[a] += "%")) : e[a] = c);
	}
	for (let i = 0; i < O.length; i++) {
		let a = O[i];
		(t[a] || n[a]) && (e[a] = b(t[a] || 0, n[a] || 0, r));
	}
}
function ke(e, t) {
	return e[t] === void 0 ? e.borderRadius : e[t];
}
var Ae = /*@__PURE__*/ Me(0, .5, d), je = /*@__PURE__*/ Me(.5, .95, oe);
function Me(e, t, n) {
	return (r) => r < e ? 0 : r > t ? 1 : n(ce(e, t, r));
}
// node_modules/motion-dom/dist/es/projection/animation/layout-velocity.mjs
var Ne = (e, t, { x: n, y: r }) => {
	let i = e * e + t * t;
	return i < 1 ? 0 : -1e3 * (n * e + r * t) / i;
}, Pe = (e, t = 300) => {
	let n = f(.25, 2, t / 300), { stiffness: r, damping: i } = ee({
		...e,
		duration: e.duration && de(e.duration)
	});
	return {
		...e,
		stiffness: r,
		damping: i * Math.sqrt(n),
		mass: n
	};
};
// node_modules/motion-dom/dist/es/projection/geometry/copy.mjs
function V(e, t) {
	e.min = t.min, e.max = t.max;
}
function H(e, t) {
	V(e.x, t.x), V(e.y, t.y);
}
function Fe(e, t) {
	e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
// node_modules/motion-dom/dist/es/projection/geometry/delta-remove.mjs
function Ie(e, t, n, r, i) {
	return e -= t, e = I(e, 1 / n, r), i !== void 0 && (e = I(e, 1 / i, r)), e;
}
function Le(e, t = 0, n = 1, r = .5, i, a = e, o = e) {
	if (x.test(t) && (t = parseFloat(t), t = b(o.min, o.max, t / 100) - o.min), typeof t != "number") return;
	let s = b(a.min, a.max, r);
	e === a && (s -= t), e.min = Ie(e.min, t, n, s, i), e.max = Ie(e.max, t, n, s, i);
}
function Re(e, t, [n, r, i], a, o) {
	Le(e, t[n], t[r], t[i], t.scale, a, o);
}
var ze = [
	"x",
	"scaleX",
	"originX"
], Be = [
	"y",
	"scaleY",
	"originY"
];
function Ve(e, t, n, r) {
	Re(e.x, t, ze, n?.x, r?.x), Re(e.y, t, Be, n?.y, r?.y);
}
// node_modules/motion-dom/dist/es/projection/geometry/utils.mjs
function He(e) {
	return e.translate === 0 && e.scale === 1;
}
function U(e) {
	return He(e.x) && He(e.y);
}
function Ue(e, t) {
	return e.min === t.min && e.max === t.max;
}
function We(e, t) {
	return Ue(e.x, t.x) && Ue(e.y, t.y);
}
function Ge(e, t) {
	return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function W(e, t) {
	return Ge(e.x, t.x) && Ge(e.y, t.y);
}
function Ke(e) {
	return A(e.x) / A(e.y);
}
function qe(e, t) {
	return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
// node_modules/motion-dom/dist/es/projection/shared/stack.mjs
var Je = class {
	constructor() {
		this.members = [];
	}
	add(e) {
		i(this.members, e);
		for (let t = this.members.length - 1; t >= 0; t--) {
			let n = this.members[t];
			if (n === e || n === this.lead || n === this.prevLead) continue;
			let r = n.instance;
			r && r.isConnected !== !1 || n.snapshot || (C(this.members, n), n.unmount());
		}
		e.scheduleRender();
	}
	remove(e) {
		if (C(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
			let e = this.members[this.members.length - 1];
			e && this.promote(e);
		}
	}
	relegate(e) {
		for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
			let e = this.members[t];
			if (e.isPresent !== !1 && e.instance?.isConnected !== !1) return this.promote(e), !0;
		}
		return !1;
	}
	promote(e, t) {
		let n = this.lead;
		if (e !== n && (this.prevLead = n, this.lead = e, e.show(), n)) {
			n.updateSnapshot(), e.scheduleRender();
			let { layoutDependency: r } = n.options, { layoutDependency: i } = e.options;
			(r === void 0 || r !== i) && (e.resumeFrom = n, t && (n.preserveOpacity = !0), n.snapshot && (e.snapshot = n.snapshot, e.snapshot.latestValues = n.animationValues || n.latestValues), e.root?.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && n.hide();
		}
	}
	exitAnimationComplete() {
		this.members.forEach((e) => {
			e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.();
		});
	}
	scheduleRender() {
		this.members.forEach((e) => e.instance && e.scheduleRender(!1));
	}
	removeLeadSnapshot() {
		this.lead?.snapshot && (this.lead.snapshot = void 0);
	}
};
// node_modules/motion-dom/dist/es/projection/styles/scale-border-radius.mjs
function Ye(e, t) {
	return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
var G = { correct: (e, t) => {
	if (!t.target) return e;
	if (typeof e == "string") {
		if (S.test(e)) e = parseFloat(e);
		else return e;
	}
	return `${Ye(e, t.target.x)}% ${Ye(e, t.target.y)}%`;
} }, Xe, K, Ze, Qe = {
	borderRadius: /* @__PURE__ */ Object.assign({}, G, { applyTo: /* @__PURE__ */ B.slice() }),
	borderTopLeftRadius: G,
	borderTopRightRadius: G,
	borderBottomLeftRadius: G,
	borderBottomRightRadius: G,
	boxShadow: { correct: (e, { treeScale: t, projectionDelta: n }) => {
		if (e !== Xe) {
			let t = a(e);
			Xe = e, K = t.values, Ze = c(t);
		}
		if (K.length > 5) return e;
		let r = K.slice(), i = Ze, o = typeof r[0] == "number" ? 0 : 1, s = n.x.scale * t.x, l = n.y.scale * t.y;
		r[0 + o] /= s, r[1 + o] /= l;
		let u = b(s, l, .5);
		return typeof r[2 + o] == "number" && (r[2 + o] /= u), typeof r[3 + o] == "number" && (r[3 + o] /= u), i(r);
	} }
};
// node_modules/motion-dom/dist/es/projection/styles/transform.mjs
function $e(e, t, n) {
	let r = "", i = e.x.translate / t.x, a = e.y.translate / t.y, o = n?.z || 0;
	o ? r = `translate3d(${i}px, ${a}px, ${o}px) ` : (i || a) && (r = `translate(${i}px, ${a}px) `);
	let s = "";
	if (n) {
		let { transformPerspective: e } = n;
		e && (r = `perspective(${e}px) ${r}`);
		for (let e = 0; e < O.length; e++) {
			let t = O[e], r = n[t];
			r && (s += `${t}(${r}deg) `), !e && n.pathRotation && (s += `rotate(${n.pathRotation}deg) `);
		}
	}
	if (s) {
		(t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `), r += s;
		let n = e.x.scale * t.x, i = e.y.scale * t.y;
		(n !== 1 || i !== 1) && (r += `scale(${n}, ${i})`);
	} else e.x.scale !== 1 || e.y.scale !== 1 ? r += `scale(${e.x.scale}, ${e.y.scale})` : r || t.x === 1 && t.y === 1 || (r = "scale(1, 1)");
	return r || "none";
}
// node_modules/motion-dom/dist/es/projection/utils/compare-by-depth.mjs
var et = (e, t) => e.depth - t.depth, tt = class {
	constructor() {
		this.children = /* @__PURE__ */ new Set();
	}
	add(e) {
		this.children.add(e), this.sorted = void 0;
	}
	remove(e) {
		this.children.delete(e) && (this.sorted = void 0);
	}
	forEach(e) {
		let { children: t } = this, n = this.sorted ||= [...t].sort(et);
		for (let r = 0; r < n.length; r++) {
			let i = n[r];
			(n === this.sorted || t.has(i)) && e(i);
		}
	}
}, q = {
	hasAnimatedSinceResize: !0,
	hasEverUpdated: !1
}, nt = 1e3, rt = () => window.matchMedia?.("(pointer: coarse)").matches ? 100 : 400, J = 0, Y = [], it = (e) => {
	let { projectionDelta: t, treeScale: n } = e;
	if (t.x.scale * n.x !== 1 || t.y.scale * n.y !== 1) {
		let t = e.animationValues || e.latestValues;
		for (let e in E) if (t[e] !== void 0) return !0;
	}
}, at = (e) => it(e) || ne(e.instance), ot = (e) => {
	let { projectionDelta: t, treeScale: n } = e;
	(e.relativeTarget || e.targetDelta) && e.layout ? e.hasLayer ? at(e) ? e.hasLayer = !1 : J++ : e.hasLayer === void 0 && t && (!U(t) || n.x !== 1 || n.y !== 1) && (at(e) ? e.hasLayer = !1 : Y.push(e)) : e.hasLayer = void 0;
}, st = (e) => !!(e.scroll?.wasRoot || e.options.layoutScroll || F(e.latestValues)), ct = (e, t, n, r) => Math.max(e.max, t.max) > n - r && Math.min(e.min, t.min) < n + r * 2, lt = (e, t, n, r, i) => !e.target || st(e) || e.path.some((e, t) => !!t && st(e)) || ct(e.target.x, e.layout.layoutBox.x, t, r) && ct(e.target.y, e.layout.layoutBox.y, n, i), ut = 0, X = (e) => e.instance && me.get(e.instance)?.demote() && e.resetSkewAndRotation();
function dt(e) {
	if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
	let { visualElement: t } = e.options;
	if (!t) return;
	let n = y(t);
	if (window.MotionHasOptimisedAnimation(n, "transform")) {
		let { layout: t, layoutId: r } = e.options;
		window.MotionCancelOptimisedAnimation(n, "transform", g, !(t || r));
	}
	let { parent: r } = e;
	r && !r.hasCheckedOptimisedAppear && dt(r);
}
function ft(e) {
	if (e) return e.options.allowProjection !== !1 && !e.projection?.isMeasureOnly ? e.projection : ft(e.parent);
}
function pt({ attachResizeListener: t, defaultParent: n, measureScroll: r, checkIsScrollRoot: i, resetTransform: a }) {
	return Object.assign(E, {
		...Qe,
		...E
	}), class {
		static create(e, t, n) {
			let r = e.projection;
			if (r && !r.isMeasureOnly) return;
			let { layoutId: i, layout: a, drag: o, dragConstraints: s, layoutScroll: c, layoutRoot: l, layoutAnchor: u, layoutCrossfade: d } = t, f = e.projection = new this(e.latestValues, t["data-framer-portal-id"] ? void 0 : ft(e.parent));
			f.setOptions({
				layoutId: i,
				layout: a,
				alwaysMeasureLayout: !!o || s && Te(s),
				visualElement: e,
				animationType: typeof a == "string" ? a : "both",
				initialPromotionConfig: n,
				crossfade: d,
				layoutScroll: c,
				layoutRoot: l,
				layoutAnchor: u
			}), r?.isMeasureOnly && r.upgrade?.([f]), e.current && !f.instance && f.mount(e.current);
			let p = f.getStack()?.lead;
			p && !f.root.isUpdateBlocked() && (p.willUpdate(), p.scheduleCheckAfterUnmount());
		}
		constructor(e = {}, t = n?.()) {
			this.id = ut++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
				x: 1,
				y: 1
			}, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
				this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
			}, this.updateProjection = () => {
				if (this.projectionUpdateScheduled = !1, this.nodes.forEach(gt), this.nodes.forEach(kt), this.nodes.forEach(At), this.nodes.forEach(_t), J = p, this.nodes.forEach(ot), Y.length) {
					let { x: e, y: t } = this.scroll?.offset || {
						x: 0,
						y: 0
					}, { innerWidth: n, innerHeight: r } = window, i = Y.filter((i) => i.hasLayer = lt(i, e, t, n, r));
					J + i.length > rt() && i.forEach((e) => e.hasLayer = !1), Y.length = 0;
				}
				z.countProjection?.();
			}, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.written = {}, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.stacksChanged = 0, this.latestValues = e, this.root = t ? t.root || t : this, this.path = t ? [...t.path, t] : [], this.parent = t, this.depth = t ? t.depth + 1 : 0;
			for (let e = 0; e < this.path.length; e++) this.path[e].shouldResetTransform = !0;
			this.root === this && (this.nodes = new tt());
		}
		addEventListener(t, n) {
			return this.eventHandlers.has(t) || this.eventHandlers.set(t, new e()), this.eventHandlers.get(t).add(n);
		}
		notifyListeners(e, ...t) {
			this.eventHandlers.get(e)?.notify(...t);
		}
		hasListeners(e) {
			return this.eventHandlers.has(e);
		}
		mount(e) {
			if (this.instance) return;
			this.isSVG = re(e) && !Ee(e), this.instance = e, this.written = {};
			let { layoutId: n, layout: r, visualElement: i } = this.options;
			if (i && !i.current && i.mount(e), this.inTree ? this.root.nodes.add(this) : Z(this), this.parent?.children.add(this), this.root.hasTreeAnimated && (r || n) && (this.isLayoutDirty = !0), t) {
				let n, r = 0, i = () => this.root.updateBlockedByResize = !1;
				g.read(() => {
					r = window.innerWidth;
				}), t(e, () => {
					let e = window.innerWidth;
					e !== r && (r = e, this.root.updateBlockedByResize = !0, n?.(), n = we(i, 250), q.hasAnimatedSinceResize && (q.hasAnimatedSinceResize = !1, this.nodes.forEach(Ot)));
				});
			}
			n && this.root.registerSharedNode(n, this), this.addLayoutListener();
		}
		addLayoutListener() {
			let { layoutId: e, layout: t, visualElement: n, animate: r } = this.options;
			this.instance && !this.hasLayoutListener && r !== !1 && n && (e || t) && (this.hasLayoutListener = !0, this.addEventListener("didUpdate", ({ delta: e, hasLayoutChanged: t, hasRelativeLayoutChanged: r, layout: i }) => {
				if (this.isAnimationBlocked) {
					this.target = void 0, this.relativeTarget = void 0;
					return;
				}
				let a = this.options.transition || n.getDefaultTransition() || Bt, { onLayoutAnimationStart: o, onLayoutAnimationComplete: s } = n.getProps(), c = !this.targetLayout || !W(this.targetLayout, i), l = !t && r;
				if (this.options.layoutRoot || this.resumeFrom || l || t && (c || !this.currentAnimation)) {
					this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
					let t = {
						...te(a, "layout"),
						onPlay: o,
						onComplete: s
					};
					(n.shouldReduceMotion || this.options.layoutRoot) && (t.delay = 0, t.type = !1), this.startAnimation(t), this.setAnimationOrigin(e, l, t.path);
				} else t || Ot(this), this.isLead() && this.options.onExitComplete?.();
				this.targetLayout = i;
			}));
		}
		unmount() {
			this.options.layoutId && this.willUpdate(!0, !0), this.root.nodes.remove(this), this.getStack()?.remove(this), this.parent?.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), this.hasLayoutListener = !1, u(this.updateProjection);
		}
		blockUpdate() {
			this.updateManuallyBlocked = !0;
		}
		unblockUpdate() {
			this.updateManuallyBlocked = !1;
		}
		isUpdateBlocked() {
			return this.updateManuallyBlocked || this.updateBlockedByResize;
		}
		startUpdate(e) {
			this.isUpdateBlocked() || (this.isUpdating = !0, this.pageBoxes = /* @__PURE__ */ new Map(), this.nodes?.forEach(jt), this.animationId++, e || this.nodes?.forEach(wt));
		}
		getTransformTemplate() {
			let { visualElement: e } = this.options;
			return e?.getProps().transformTemplate;
		}
		willUpdate(e = !0, t) {
			if (this.root.hasTreeAnimated = !0, Z(this, !0), this.root.isUpdateBlocked()) {
				this.options.onExitComplete?.();
				return;
			}
			if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && dt(this), !this.root.isUpdating && this.root.startUpdate(t), t && (this.root.pageBoxes = void 0), this.isLayoutDirty) return;
			X(this), this.isLayoutDirty = !0;
			for (let e = 0; e < this.path.length; e++) {
				let t = this.path[e];
				Ct(t), t.options.layoutRoot && t.willUpdate(!1), t.isAnimationBlocked && (t.dragSnapshot ||= t.measure(), this.dragAncestor = t);
			}
			let { layoutId: n, layout: r } = this.options;
			if (n === void 0 && !r) return;
			let i = this.getTransformTemplate();
			this.prevTransformTemplateValue = i ? i(this.latestValues, "") : void 0, this.updateSnapshot(), e && this.notifyListeners("willUpdate");
		}
		update() {
			if (this.updateScheduled = !1, this.pageBoxes = void 0, this.isUpdateBlocked()) {
				let e = this.updateBlockedByResize;
				this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), e && this.nodes.forEach(bt), this.nodes.forEach(yt);
			} else this.animationId <= this.animationCommitId ? this.nodes.forEach(xt) : (this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(Tt), this.nodes.forEach(Et), this.nodes.forEach(Dt), this.pageBoxes = /* @__PURE__ */ new Map(), this.nodes.forEach(mt), this.pageBoxes = void 0, this.nodes.forEach(ht)) : this.nodes.forEach(xt), this.clearAllSnapshots(), Ce());
		}
		didUpdate() {
			this.updateScheduled || (this.updateScheduled = !0, ie.read(this.scheduleUpdate));
		}
		clearAllSnapshots() {
			this.pageBoxes = void 0, this.nodes.forEach(vt), this.sharedNodes.forEach((e, t) => e.members.length ? e.removeLeadSnapshot() : this.sharedNodes.delete(t) && this.stacksChanged++);
		}
		scheduleUpdateProjection() {
			this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, g.preRender(this.updateProjection, !1, !0));
		}
		scheduleCheckAfterUnmount() {
			g.postRender(() => {
				this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
			});
		}
		updateSnapshot() {
			if (this.snapshot || !this.instance) return;
			let e = this.measure(), { x: t, y: n } = e.measuredBox;
			if (this.snapshot = A(t) || A(n) ? e : void 0, this.snapshot) {
				let { visualElement: e } = this.options, t = this.currentAnimation?.state === "running", n = t && this.animationEdges;
				t && this.relativeTarget && (this.snapshot.relativeVelocity = this.relativeVelocity?.slice() || []);
				let r = this.motionValue, i = n && (r.current - r.prevFrameValue) / (r.updatedAt - r.prevUpdatedAt) || 0, a = [
					0,
					1,
					2,
					3,
					4,
					5
				].map((t) => (t < 4 ? n && (this.edgeValues ? this.edgeVelocity(t) : -n[t] * i) : e?.getValue(t < 5 ? "x" : "y")?.getVelocity()) || 0);
				a.some(Boolean) && (this.snapshot.velocity = a);
			}
		}
		updateLayout() {
			if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
			if (this.resumeFrom && !this.resumeFrom.instance) for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
			let e = this.layout;
			this.layout = this.measure(!1), this.layoutCorrected ||= m(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
			let { visualElement: t } = this.options;
			t?.notify("LayoutMeasure", this.layout.layoutBox, e?.layoutBox);
		}
		updateScroll(e = "measure") {
			let { scroll: t, instance: n } = this, { animationId: a } = this.root;
			if (this.options.layoutScroll && n && !(t && t.animationId === a && t.phase === e)) {
				let o = i(n);
				this.scroll = {
					animationId: a,
					phase: e,
					isRoot: o,
					offset: r(n),
					wasRoot: t ? t.isRoot : o
				};
			}
		}
		resetTransform() {
			if (!a) return;
			let e = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
			e && X(this);
			let t = this.projectionDelta && !U(this.projectionDelta), n = this.getTransformTemplate(), r = n ? n(this.latestValues, "") : void 0, i = r !== this.prevTransformTemplateValue;
			e && this.instance && (t || F(this.latestValues) || i) && (a(this.instance, r), this.shouldResetTransform = !1, this.scheduleRender());
		}
		measure(e = !0) {
			let t = this.measurePageBox(), n = this.removeElementScroll(t);
			return e && (n = this.removeTransform(n)), Se(n), {
				animationId: this.root.animationId,
				measuredBox: t,
				layoutBox: n,
				latestValues: {},
				source: this.id
			};
		}
		measurePageBox() {
			let { visualElement: e } = this.options;
			if (!e) return m();
			let t = e.measureViewportBox();
			if (!(this.scroll?.wasRoot || this.path.some(Ut))) {
				let { scroll: e } = this.root;
				e && (R(t.x, e.offset.x), R(t.y, e.offset.y));
			}
			return t;
		}
		removeElementScroll(e) {
			let t = m();
			if (H(t, e), this.scroll?.wasRoot) return t;
			for (let n = 0; n < this.path.length; n++) {
				let r = this.path[n], { scroll: i, options: a } = r;
				r !== this.root && i && a.layoutScroll && (i.wasRoot && H(t, e), R(t.x, i.offset.x), R(t.y, i.offset.y));
			}
			return t;
		}
		applyTransform(e, t = !1, n, r, i = 0) {
			let a = n || m();
			H(a, e);
			for (let e = i; e < this.path.length; e++) {
				let n = this.path[e];
				!t && n.options.layoutScroll && n.scroll && n !== n.root && (R(a.x, -n.scroll.offset.x), R(a.y, -n.scroll.offset.y)), F(n.latestValues) && L(a, n.latestValues, n.layout?.layoutBox);
			}
			return !r && F(this.latestValues) && L(a, this.latestValues, this.layout?.layoutBox), a;
		}
		removeTransform(e) {
			let t = m();
			H(t, e);
			for (let e = 0; e < this.path.length; e++) {
				let n = this.path[e];
				if (!F(n.latestValues)) continue;
				let r;
				if (n.instance) {
					P(n.latestValues) && n.updateSnapshot();
					let { pageBoxes: e } = this.root;
					r = e?.get(n), r || (r = m(), H(r, n.measurePageBox()), e?.set(n, r));
				}
				Ve(t, n.latestValues, n.snapshot?.layoutBox, r);
			}
			return F(this.latestValues) && Ve(t, this.latestValues), t;
		}
		setTargetDelta(e) {
			this.targetDelta = e, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
		}
		setOptions(e) {
			this.options = {
				...this.options,
				...e
			}, this.addLayoutListener(), Z(this);
		}
		clearMeasurements() {
			this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
		}
		forceRelativeParentToResolveTarget() {
			let { relativeParent: e } = this;
			e && e.resolvedRelativeTargetAt !== _.timestamp && e.resolveTargetDelta(!0);
		}
		resolveTargetDelta(e = !1) {
			let t = this.getLead();
			this.isProjectionDirty ||= t.isProjectionDirty, this.isTransformDirty ||= t.isTransformDirty, this.isSharedProjectionDirty ||= t.isSharedProjectionDirty;
			let n = !!this.resumingFrom || this !== t;
			if (!(e || n && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
			let { layout: r, layoutId: i } = this.options;
			if (!this.layout || !(r || i)) return;
			this.resolvedRelativeTargetAt = _.timestamp;
			let a = this.getClosestProjectingParent();
			!this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && a?.layout ? this.createRelativeTarget(a, this.layout.layoutBox, a.layout.layoutBox) : this.removeRelativeTarget()), (this.relativeTarget || this.targetDelta) && (this.target || (this.target = m(), this.targetWithTransforms = m()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent?.target ? (this.forceRelativeParentToResolveTarget(), ve(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target, !0) : H(this.target, this.layout.layoutBox), ge(this.target, this.targetDelta)) : H(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && a && (!a.resumingFrom == !this.resumingFrom || a.options.layoutRoot && !a.resumingFrom) && !a.options.layoutScroll && a.target && this.animationProgress !== 1 ? this.createRelativeTarget(a, this.target, a.target) : this.relativeParent = this.relativeTarget = void 0), z.countProjection?.(1));
		}
		getClosestProjectingParent() {
			if (!(!this.parent || P(this.parent.latestValues) || N(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
		}
		isProjecting() {
			return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
		}
		createRelativeTarget(e, t, n) {
			this.relativeParent = e, this.forceRelativeParentToResolveTarget(), this.relativeTarget = m(), this.relativeTargetOrigin = m(), j(this.relativeTargetOrigin, t, n, this.options.layoutAnchor || void 0), H(this.relativeTarget, this.relativeTargetOrigin);
		}
		removeRelativeTarget() {
			this.relativeParent = this.relativeTarget = void 0;
		}
		prepareFlush(e) {
			e.isProjectionPending && (e.isProjectionPending = !1, e.isAllPending || e.queueAll(It)), (e.numPending || e.isAllPending) && (this.written = {});
		}
		calcProjection() {
			let e = this.getLead(), t = !!this.resumingFrom || this !== e;
			if (!(this.isProjectionDirty || this.parent?.isProjectionDirty || t && (this.isSharedProjectionDirty || this.isTransformDirty) || this.resolvedRelativeTargetAt === _.timestamp)) return;
			let { layout: n, layoutId: r } = this.options;
			if (this.isTreeAnimating = !!(this.parent?.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(n || r)) return;
			H(this.layoutCorrected, this.layout.layoutBox);
			let i = this.treeScale.x, a = this.treeScale.y;
			_e(this.layoutCorrected, this.treeScale, this.path, t && (e.relativeTarget && !e.relativeParent.resumingFrom ? e.relativeParent : !0)), e.layout && !e.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (e.target = e.layout.layoutBox, e.targetWithTransforms = m());
			let { target: o } = e;
			o ? (!this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Fe(this.prevProjectionDelta.x, this.projectionDelta.x), Fe(this.prevProjectionDelta.y, this.projectionDelta.y)), k(this.projectionDelta, this.layoutCorrected, o, this.latestValues), this.treeScale.x === i && this.treeScale.y === a && qe(this.projectionDelta.x, this.prevProjectionDelta.x) && qe(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", o)), z.countProjection?.(2)) : this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
		}
		hide() {
			this.isVisible = !1;
		}
		show() {
			this.isVisible = !0;
		}
		scheduleRender(e = !0) {
			let t = this.options.visualElement;
			t?.current && (t.isProjectionPending = !0, t.requestFlush()), e && this.getStack()?.scheduleRender(), this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
		}
		createProjectionDeltas() {
			this.prevProjectionDelta = h(), this.projectionDelta = h(), this.projectionDeltaWithTransform = h();
		}
		setAnimationOrigin(e, t = !1, n) {
			let r = this.snapshot, i = r ? r.latestValues : {}, a = { ...this.latestValues }, o = h();
			this.relativeParent?.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !t;
			let s = m(), c = r?.source !== this.layout?.source, l = this.getStack(), u = !l || l.members.length <= 1, d = c && !u && this.options.crossfade !== !1 && !this.path.some(zt);
			this.animationProgress = 0;
			let f, p = n?.interpolateProjection(e), g = this.layout?.layoutBox, _ = g && [
				g.x.min,
				g.x.max,
				g.y.min,
				g.y.max
			].map((t, n) => {
				let { translate: r, scale: i, originPoint: a } = e[n < 2 ? "x" : "y"];
				return (t - a) * (i - 1) + r;
			});
			_?.every(isFinite) || (_ = void 0), this.animationEdges = _, this.edgeValues = this.startVelocity = this.impulse = this.relativeVelocity = this.relativeStart = void 0;
			let v = r?.velocity, y = r?.relativeVelocity || v;
			if (y?.slice(0, 4).some(Boolean) && this.getClosestProjectingParent() && (this.relativeStart = y), v && _) {
				let t = v.slice(0, 4).map((e, t) => e + (c ? v[4 + (t >> 1)] : 0));
				t.some(Boolean) && (this.startVelocity = p ? Ne(e.x.translate, e.y.translate, {
					x: (t[0] + t[1]) / 2,
					y: (t[2] + t[3]) / 2
				}) : t);
			}
			this.mixTargetDelta = (t) => {
				let n = t / 1e3, r = p?.(n), l = this.edgeValues;
				for (let t = 0; t < 2; t++) {
					let r = t ? "y" : "x";
					l ? Mt(o[r], e[r], this.layout.layoutBox[r], l[t * 2], l[t * 2 + 1]) : Nt(o[r], e[r], n);
				}
				if (r && (o.x.translate = r.x, o.y.translate = r.y), this.setTargetDelta(o), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent?.layout) {
					j(s, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0);
					let e = this.relativeTargetOrigin, t = s;
					if (Ft(this.relativeTarget, e, t, n), this.isSpringLayout) {
						let e = this.relativeTarget, t = this.impulse || 0, n = this.relativeStart, r = D.now(), i = (r - this.relativeTime) / 1e3;
						this.relativeTime = r;
						let a = this.relativeVelocity ||= [
							0,
							0,
							0,
							0
						];
						for (let r = 0; r < 4; r++) {
							let o = r < 2 ? "x" : "y", s = r & 1 ? "max" : "min";
							n && (e[o][s] += n[r] * t), f && i > 0 && (a[r] = (e[o][s] - f[o][s]) / i);
						}
					}
					f && We(this.relativeTarget, f) && (this.isProjectionDirty = !1), f ||= m(), H(f, this.relativeTarget);
				}
				c && (this.animationValues = a, Oe(a, i, this.latestValues, n, d, u)), r?.rotate !== void 0 && (this.animationValues ||= a, this.animationValues.pathRotation = r.rotate), this.animationValues && this.scheduleRender(), this.animationProgress = n;
			}, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
		}
		startAnimation(e) {
			this.notifyListeners("animationStart");
			let t = this.isSpringLayout = e.type === "spring", { transition: n } = this.options;
			this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.resumingFrom && (this.resumingFrom.edgeValues = void 0), this.pendingAnimation && u(this.pendingAnimation), this.pendingAnimation = g.update(() => {
				q.hasAnimatedSinceResize = !0, this.motionValue ||= ae(0), this.motionValue.jump(0, !1);
				let r = this.startVelocity;
				this.startVelocity = void 0;
				let i = e, a = 0;
				if (t) {
					if (e.mass === "auto") {
						let t = this.layout?.layoutBox;
						i = Pe(e, t && Math.sqrt(A(t.x) * A(t.y)));
					}
					let t = this.relativeStart;
					if ((r || t) && !e.repeat) {
						if (typeof r == "number") a = r;
						else {
							let e = r && this.animationEdges;
							i = {
								...i,
								type: (n) => {
									let i = [n.velocity, ...r || []].map((t, r) => fe({
										...n,
										keyframes: r ? [e[r - 1], 0] : n.keyframes,
										velocity: t
									})), a = i.length;
									t && i.push(fe({
										...n,
										keyframes: [0, 0],
										velocity: 1e3,
										restDelta: .5,
										restSpeed: 5
									}));
									let o = 0, s = [], c = {
										calculatedDuration: null,
										next: (t) => {
											o = t;
											let n = i[0].next(t), r = n.done;
											for (let e = 1; e < i.length; e++) {
												let { value: n, done: o } = i[e].next(t);
												e < a ? s[e - 1] = n : this.impulse = n / 1e3, r &&= o;
											}
											return e && (this.edgeValues = s), n.done = r, n;
										}
									};
									return c.calculatedDuration = l(c), c.next(0), this.edgeVelocity = (e) => i[e + 1].velocity(o), c;
								}
							};
						}
					}
				}
				this.motionValue.run(pe(Lt(n), "", this.motionValue, [0, 1e3], {
					...i,
					velocity: a,
					isSync: !0,
					onUpdate: (t) => {
						this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t);
					},
					onComplete: () => {
						e.onComplete && e.onComplete(), this.completeAnimation();
					}
				})), this.currentAnimation = this.motionValue.animation, se(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
			});
		}
		completeAnimation() {
			this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0), this.getStack()?.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = this.edgeValues = this.edgeVelocity = this.impulse = void 0, this.notifyListeners("animationComplete");
		}
		finishAnimation() {
			this.currentAnimation && (this.edgeValues = this.impulse = void 0, this.mixTargetDelta?.(nt), this.currentAnimation.stop()), this.completeAnimation();
		}
		applyTransformsToTarget() {
			let e = this.getLead(), { targetWithTransforms: t, layout: n, latestValues: r } = e, { target: i } = e;
			if (t && i && n) {
				if (this !== e && this.layout && Ht(this.options.animationType, this.layout.layoutBox, n.layoutBox)) {
					let { layoutBox: e } = this.layout, t = i;
					i = this.target || m(), Vt(i.x, t.x, e.x), Vt(i.y, t.y, e.y);
				}
				H(t, i), L(t, r), k(this.projectionDeltaWithTransform, this.layoutCorrected, t, r);
			}
		}
		registerSharedNode(e, t) {
			this.sharedNodes.has(e) || (this.sharedNodes.set(e, new Je()), this.stacksChanged++), this.sharedNodes.get(e).add(t);
			let n = t.options.initialPromotionConfig;
			t.promote({
				transition: n?.transition,
				preserveFollowOpacity: n?.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(t) : void 0
			});
		}
		isLead() {
			let e = this.getStack();
			return !e || e.lead === this;
		}
		getLead() {
			return this.getStack()?.lead || this;
		}
		getPrevLead() {
			return this.getStack()?.prevLead;
		}
		getStack() {
			let { layoutId: e } = this.options;
			if (!e) return;
			let { root: t } = this, n = t.stacksChanged + ":" + e;
			return this.stackFor !== n && (this.stack = t.sharedNodes.get(e), this.stackFor = n), this.stack;
		}
		promote({ needsReset: e, transition: t, preserveFollowOpacity: n } = {}) {
			this.getStack()?.promote(this, n), e && (this.projectionDelta = void 0, this.needsReset = !0), t && this.setOptions({ transition: t });
		}
		relegate() {
			return this.getStack()?.relegate(this) || !1;
		}
		resetSkewAndRotation() {
			let { visualElement: e } = this.options;
			if (!e) return;
			let { latestValues: t } = e;
			if (!ye(t)) return;
			let n = {};
			[
				"z",
				"skew",
				"skewZ",
				...O
			].forEach((r) => {
				t[r] && (n[r] = t[r], e.setStaticValue(r, 0), this.animationValues && (this.animationValues[r] = 0));
			}), e.render();
			for (let t in n) e.setStaticValue(t, n[t]), this.animationValues && (this.animationValues[t] = n[t]);
			e.scheduleRender();
		}
		applyProjectionStyles(e, t) {
			if (!this.instance || this.isSVG) return;
			let { written: n } = this, r = (t, r) => {
				n[t] !== r && (e[t] = n[t] = r);
			}, i = this.getLead(), a = (e) => {
				(e || this.wroteLayer) && !t?.willChange && !this.latestValues.willChange && (this.wroteLayer = e, r("willChange", e ? "transform" : ""));
			};
			if (!this.isVisible && i !== this) {
				r("visibility", "hidden"), a();
				return;
			}
			let o = this.getTransformTemplate();
			if (this.needsReset) {
				this.needsReset = !1, r("visibility", ""), r("opacity", ""), r("pointerEvents", w(t?.pointerEvents) || ""), e.transform = o ? o(this.latestValues, "") : "none", a();
				return;
			}
			if (!this.projectionDelta || !this.layout || !i.target) {
				(this.options.layoutId || this.needsShow) && (this.needsShow = !1, r("visibility", ""), r("opacity", this.latestValues.opacity === void 0 ? 1 : this.latestValues.opacity), r("pointerEvents", w(t?.pointerEvents) || "")), this.hasProjected && !F(this.latestValues) && (e.transform = o ? o({}, "") : "none", this.hasProjected = !1), a();
				return;
			}
			r("visibility", "");
			let s = i.animationValues || i.latestValues, c = $e(i !== this || P(this.latestValues) || N(this.latestValues) ? (this.applyTransformsToTarget(), this.projectionDeltaWithTransform) : this.projectionDelta, this.treeScale, s);
			a(c !== "none" && this.hasLayer), o && (c = o(s, c)), e.transform = c;
			let { x: l, y: u } = this.projectionDelta;
			r("transformOrigin", `${l.origin * 100}% ${u.origin * 100}% 0`), r("opacity", i.animationValues ? i === this ? s.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : s.opacityExit : i === this ? s.opacity === void 0 ? "" : s.opacity : s.opacityExit === void 0 ? 0 : s.opacityExit);
			for (let t in E) {
				if (s[t] === void 0) continue;
				let { correct: n, applyTo: r, isCSSVariable: a } = E[t], o = c === "none" ? s[t] : n(s[t], i);
				if (r) {
					let t = r.length;
					for (let n = 0; n < t; n++) e[r[n]] = o;
				} else a ? e.setProperty(t, o) : e[t] = o;
			}
			this.options.layoutId && r("pointerEvents", i === this ? w(t?.pointerEvents) || "" : "none");
		}
		clearSnapshot() {
			this.resumeFrom = this.snapshot = this.dragSnapshot = this.dragAncestor = void 0;
		}
		resetTree() {
			this.root.nodes.forEach((e) => e.currentAnimation?.stop()), this.root.nodes.forEach(yt), this.root.sharedNodes.clear(), this.root.stacksChanged++;
		}
	};
}
function Z(e, t) {
	let { options: n } = e;
	!e.inTree && (t || n.layout || n.layoutId || n.alwaysMeasureLayout || !e.parent || n.visualElement?.getProps().onBeforeLayoutMeasure) && (e.inTree = !0, e.parent && Z(e.parent, !0), e.instance && (e.root.nodes.add(e), t && e.root.isUpdating && e.resetSkewAndRotation()));
}
function mt(e) {
	e.updateLayout(), St(e);
}
function ht(e) {
	let t = e.resumeFrom?.snapshot || e.snapshot;
	if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
		let { layoutBox: n, measuredBox: r } = e.layout, { animationType: i } = e.options, a = t.source !== e.layout.source, o = (r, a) => {
			if (i === "size") M((e) => {
				let t = A(r[e]);
				r[e].min = a[e].min, r[e].max = r[e].min + t;
			});
			else if (i === "x" || i === "y") {
				let e = i === "x" ? "y" : "x";
				V(r[e], a[e]);
			} else Ht(i, t.layoutBox, n) && M((t) => {
				let n = A(a[t]);
				r[t].max = r[t].min + n, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[t].max = e.relativeTarget[t].min + n);
			});
		}, s = a ? t.measuredBox : t.layoutBox;
		o(s, n);
		let c = h();
		k(c, n, t.layoutBox);
		let l = h();
		k(l, a ? e.applyTransform(r, !0) : n, s);
		let u = !U(c), d = !1, f = e.getClosestProjectingParent();
		if ((!a || f?.options.layoutRoot && e.resumeFrom?.path.includes(f)) && f && !f.resumeFrom) {
			let { snapshot: r, layout: i } = f;
			if (r && i) {
				let s = e.options.layoutAnchor || void 0, c = m();
				j(c, a ? e.resumeFrom.applyTransform(t.layoutBox, !0, void 0, !0, f.depth + 1) : t.layoutBox, r.layoutBox, s);
				let l = m();
				j(l, n, i.layoutBox, s), a && o(c, l), W(c, l) || (d = !0), f.options.layoutRoot && (e.relativeTarget = l, e.relativeTargetOrigin = c, e.relativeParent = f);
			}
		}
		e.notifyListeners("didUpdate", {
			layout: n,
			snapshot: t,
			delta: l,
			layoutDelta: c,
			hasLayoutChanged: u,
			hasRelativeLayoutChanged: d
		});
	} else e.isLead() && e.options.onExitComplete?.();
	e.options.transition = void 0;
}
function gt(e) {
	z.countProjection?.(0), e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty ||= !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty), e.isTransformDirty ||= e.parent.isTransformDirty);
}
function _t(e) {
	e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function vt(e) {
	e.clearSnapshot();
}
function yt(e) {
	e.clearMeasurements();
}
function bt(e) {
	e.isLayoutDirty = !0, e.updateLayout();
}
function xt(e) {
	e.isLayoutDirty = !1;
}
function St(e) {
	let { snapshot: t, dragAncestor: n } = e, r = n?.isAnimationBlocked && n.layout;
	if (!t || !r || e.resumeFrom || e.isAnimationBlocked) return;
	let i = n.dragSnapshot;
	M((e) => R(t.layoutBox[e], r.layoutBox[e].min - i.layoutBox[e].min));
}
function Ct(e) {
	e.shouldResetTransform = !0, X(e), (typeof e.latestValues.x == "string" || typeof e.latestValues.y == "string") && (e.isLayoutDirty = !0), e.updateScroll("snapshot");
}
function wt(e) {
	e.isAnimationBlocked && e.layout && (e.path.forEach(Ct), X(e), e.dragSnapshot = e.measure());
}
function Tt(e) {
	e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.dragSnapshot || e.layout, e.isLayoutDirty = !0);
}
function Et(e) {
	e.relativeTarget && e.relativeParent?.isLayoutDirty && (e.currentAnimation ? e.isLayoutDirty = !0 : (e.targetDelta = void 0, e.removeRelativeTarget()));
}
function Dt(e) {
	let { visualElement: t } = e.options;
	t?.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function Ot(e) {
	e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function kt(e) {
	e.resolveTargetDelta();
}
function At(e) {
	e.calcProjection();
}
function jt(e) {
	e.resetSkewAndRotation();
}
function Mt(e, t, n, r, i) {
	let a = n.max - n.min, o = a ? Math.max(0, (a + i - r) / a) : 1, s = e.originPoint = t.originPoint;
	e.origin = t.origin, e.scale = o, e.translate = n.min + r - (s + (n.min - s) * o);
}
function Nt(e, t, n) {
	e.translate = b(t.translate, 0, n), e.scale = b(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function Pt(e, t, n, r) {
	e.min = b(t.min, n.min, r), e.max = b(t.max, n.max, r);
}
function Ft(e, t, n, r) {
	Pt(e.x, t.x, n.x, r), Pt(e.y, t.y, n.y, r);
}
var It = (e) => he.has(e) || !!E[e] || /^(transform|origin|opacity|visibility|pointerEvents)/.test(e), Q;
function Lt(e) {
	Q || (Q = /* @__PURE__ */ new Map(), g.update(Rt, !1, !0));
	let t = Q.get(e);
	return t || Q.set(e, t = {}), t;
}
function Rt() {
	let e = Q;
	Q = void 0, e.forEach((e) => e.animation?.start());
}
function zt(e) {
	return e.animationValues?.opacityExit !== void 0;
}
var Bt = {
	duration: .45,
	ease: [
		.4,
		0,
		.1,
		1
	]
};
function Vt(e, t, n) {
	e.max = A(n) + (e.min = t.min);
}
function Ht(e, t, n) {
	return e === "position" || e === "preserve-aspect" && !be(Ke(t), Ke(n), .2);
}
function Ut(e) {
	return e !== e.root && e.scroll?.wasRoot;
}
// node_modules/motion-dom/dist/es/projection/node/DocumentProjectionNode.mjs
var Wt = /* @__PURE__ */ pt({
	attachResizeListener: (e, t) => n(e, "resize", t),
	measureScroll: xe,
	checkIsScrollRoot: () => !0
}), Gt = /* @__PURE__ */ pt({
	measureScroll: (e) => ({
		x: e.scrollLeft,
		y: e.scrollTop
	}),
	defaultParent: () => {
		if (!T.current) {
			let e = new Wt({});
			e.mount(window), e.setOptions({ layoutScroll: !0 }), T.current = e;
		}
		return T.current;
	},
	resetTransform: (e, t) => {
		e.style.transform = t === void 0 ? "none" : t;
	},
	checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
});
le();
var Kt = /* @__PURE__ */ t(ue(), 1), $ = !1, qt = ({ layout: e, layoutDependency: t, layoutAnchor: n }) => ({
	layout: e,
	layoutDependency: t,
	layoutAnchor: n,
	animationType: typeof e == "string" ? e : "both"
}), Jt = (e, t) => {
	let { snapshot: n } = e, r = e.getStack();
	r?.remove(e);
	let i = r?.lead;
	if (r?.prevLead === e && i.resumeFrom === e && (i.resumeFrom = i.currentAnimation = e.resumingFrom = void 0), e.options.layoutId = t, !t) e.needsShow = !0;
	else return e.root.registerSharedNode(t, e), () => {
		let { resumeFrom: t } = e;
		t?.isPresent !== !1 && e.getStack().members.includes(t) && (t.hide(), e.resumeFrom = void 0, e.snapshot = n);
	};
}, Yt = ({ projection: e }) => e?.isMeasureOnly ? void 0 : e, Xt = { layout: {
	ProjectionNode: Gt,
	Lifecycle: class extends Kt.Component {
		componentDidMount() {
			this.attach();
		}
		attach() {
			let { visualElement: e, layoutGroup: t, switchLayoutGroup: n, layoutId: r } = this.props, i = Yt(e);
			q.hasEverUpdated = !0, i && i !== this.node && (this.node = i, t.group?.add(i), r && n?.register?.(i), $ && i.root.didUpdate(), i.options.layoutId !== r && Jt(i, r)?.(), i.addEventListener("animationComplete", () => this.safeToRemove()), i.setOptions({
				...qt(this.props),
				onExitComplete: () => this.safeToRemove()
			}));
		}
		getSnapshotBeforeUpdate(e) {
			let { layoutDependency: t, layoutId: n, drag: r, isPresent: i } = this.props;
			this.attach();
			let a = this.node;
			return a && (a.isPresent = i, this.takeOver = e.layoutId === n ? void 0 : (a.willUpdate(), Jt(a, n)), a.setOptions(qt(this.props)), $ = !0, r || e.layoutDependency !== t || t === void 0 || e.isPresent !== i ? a.willUpdate() : this.safeToRemove(), e.isPresent !== i && (i ? a.promote() : a.relegate() || g.postRender(() => {
				a.getStack()?.members.length || this.safeToRemove();
			}))), null;
		}
		componentDidUpdate() {
			let e = this.node;
			e && (this.takeOver?.(), e.root.didUpdate(), ie.postRender(() => {
				!e.currentAnimation && e.isLead() && this.safeToRemove();
			}));
		}
		componentWillUnmount() {
			let { layoutGroup: e, switchLayoutGroup: t } = this.props, n = this.node;
			$ = !0, n && (n.scheduleCheckAfterUnmount(), e.group?.remove(n), t?.deregister?.(n), this.node = void 0);
		}
		safeToRemove() {
			this.props.safeToRemove?.();
		}
		render() {
			return null;
		}
	}
} };
export { Xt as layout };

//# debugId=4fea8583-306d-43ce-b832-6559ffea7306