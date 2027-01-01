(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "e8dbad06-8116-43a6-8240-42ba0f598598", e._sentryDebugIdIdentifier = "sentry-dbid-e8dbad06-8116-43a6-8240-42ba0f598598");
	} catch {}
})();
import { Feature as e, SubscriptionManager as t, addDomEvent as n, addPointerInfo as r, addToScope as i, addValueToWillChange as a, cancelFrame as o, clamp as s, convertBoundingBoxToBox as c, convertBoxToBoundingBox as l, createBox as u, earlyPress as d, extractEventInfo as ee, frame as f, getVariableValue as p, isCSSVariableToken as te, isDragging as m, isPrimaryPointer as ne, millisecondsToSeconds as re, mixNumber as h, noop$1 as g, percent as ie, pipe as _, progress as v, px as y, secondsToMilliseconds as b, startValueAnimation as ae, time as x } from "./peach-app.js";
import { calcLength as S, eachAxis as C, measureDocumentScroll as oe, measurePageBox as w, roundBox as T } from "./peach-app.measure-DIYNNafw.js";
// node_modules/motion-dom/dist/es/animation/interfaces/motion-value.mjs
var E = (e, t, n, r = {}, i, a) => (o) => {
	let s = {}, c = ae(s, e, t, n, r, i, !1, a)(o);
	return s.animation?.start(), c;
}, D = { updateScroll: () => {
	D.scroll ||= { offset: oe() };
} };
function se(e, n, r) {
	let i = {
		measure: new t(),
		didUpdate: new t()
	}, a, o = [], s = {
		instance: n,
		root: D,
		path: [D],
		options: {},
		isMeasureOnly: !0,
		setOptions: (e) => {
			s.options = {
				...s.options,
				...e
			}, a?.setOptions(e);
		},
		isProjecting: g,
		applyProjectionStyles: g,
		prepareFlush: g,
		removeElementScroll: (e) => e,
		mount: (e) => {
			s.instance = e;
		},
		updateLayout: () => {
			let { instance: t } = s;
			if (!t) return;
			let { style: n } = t, { transform: r } = n, { transformTemplate: a } = e.getProps();
			n.transform = a ? a({}, "") : "none";
			let o = w(t, D, e.getTransformPagePoint());
			n.transform = r, T(o), s.layout = { layoutBox: o }, i.measure.notify();
		},
		addEventListener: (e, t) => a ? a.addEventListener(e, t) : i[e]?.add(t) || g,
		upgrade: ([e, t]) => {
			r?.delete(s), a = e, e.setOptions(s.options), s.isAnimationBlocked && (e.isAnimationBlocked = !0), o = ["measure", "didUpdate"].map((t) => e.addEventListener(t, (...e) => i[t].notify(...e))), t && o.push(t);
		},
		unmount: () => {
			s.instance = void 0;
		}
	};
	return e.projection = s, r?.add(s), [s, () => {
		r?.delete(s), o.forEach((e) => e()), s.unmount(), e.projection === s && (e.projection = void 0);
	}];
}
// node_modules/motion-dom/dist/es/events/add-pointer-event.mjs
function O(e, t, i, a) {
	return n(e, t, r(i), a);
}
// node_modules/motion-dom/dist/es/gestures/pan/PanSession.mjs
var k = /*#__PURE__*/ new Set(["auto", "scroll"]), A = class {
	constructor(e, t, { transformPagePoint: n, contextWindow: r, dragSnapToOrigin: i = !1, distanceThreshold: a = 3, element: o, immediate: s } = {}) {
		if (this.handlers = {}, this.scrollPositions = /* @__PURE__ */ new Map(), this.onElementScroll = (e) => {
			this.handleScroll(e.target);
		}, this.onWindowScroll = () => {
			this.handleScroll(window);
		}, this.updatePoint = () => {
			if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = M(this.lastRawMoveEventInfo, this.transformPagePoint));
			let e = P(this.lastMoveEventInfo, this.history), t = !!this.startEvent, { point: n, offset: r } = e;
			if (!t && !(Math.sqrt(r.x ** 2 + r.y ** 2) >= this.distanceThreshold)) return;
			this.history.push({
				...n,
				timestamp: x.now()
			});
			let { onStart: i, onMove: a } = this.handlers;
			t || (i?.(this.lastMoveEvent, e), this.startEvent = this.lastMoveEvent), a?.(this.lastMoveEvent, e);
		}, this.handlePointerMove = (e, t) => {
			this.handleScroll(window), this.lastMoveEvent = e, this.lastRawMoveEventInfo = t, this.lastMoveEventInfo = M(t, this.transformPagePoint), this.hasPendingMove = !0, f.update(this.updatePoint, !0);
		}, this.handlePointerUp = (e, t) => {
			this.hasPendingMove && this.updatePoint(), this.end();
			let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
			if ((this.dragSnapToOrigin || !this.startEvent) && i?.(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			let a = P(e.type === "pointercancel" ? this.lastMoveEventInfo : M(t, this.transformPagePoint), this.history);
			this.startEvent && n?.(e, a), r?.(e, a);
		}, !ne(e)) return;
		this.dragSnapToOrigin = i, this.handlers = t, this.transformPagePoint = n, this.distanceThreshold = s ? 0 : a, this.contextWindow = r || window;
		let c = ee(e), l = M(c, this.transformPagePoint), { point: u } = l;
		this.history = [{
			...u,
			timestamp: x.now()
		}];
		let { onSessionStart: d } = t;
		d && d(e, P(l, this.history));
		let p = {
			passive: !0,
			capture: !0
		};
		this.removeListeners = _(O(this.contextWindow, "pointermove", this.handlePointerMove, p), O(this.contextWindow, "pointerup", this.handlePointerUp, p), O(this.contextWindow, "pointercancel", this.handlePointerUp, p)), o && this.startScrollTracking(o), s && (this.handlePointerMove(e, c), this.updatePoint());
	}
	startScrollTracking(e) {
		let t = e.parentElement;
		for (; t;) {
			let e = getComputedStyle(t);
			(k.has(e.overflowX) || k.has(e.overflowY)) && this.scrollPositions.set(t, j(t)), t = t.parentElement;
		}
		this.scrollPositions.set(window, j(window)), this.removeScrollListeners = _(n(window, "scroll", this.onElementScroll, { capture: !0 }), n(window, "scroll", this.onWindowScroll, {}));
	}
	handleScroll(e) {
		let t = this.scrollPositions.get(e);
		if (!t) return;
		let n = e === window, r = j(e), i = {
			x: r.x - t.x,
			y: r.y - t.y
		};
		(i.x !== 0 || i.y !== 0) && (n ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x, this.lastMoveEventInfo.point.y += i.y) : (this.history[0].x -= i.x, this.history[0].y -= i.y), this.scrollPositions.set(e, r), f.update(this.updatePoint, !0));
	}
	updateHandlers(e) {
		this.handlers = e;
	}
	end() {
		this.removeListeners?.(), this.removeScrollListeners?.(), this.scrollPositions.clear(), o(this.updatePoint);
	}
}, j = (e) => e === window ? {
	x: window.scrollX,
	y: window.scrollY
} : {
	x: e.scrollLeft,
	y: e.scrollTop
};
function M(e, t) {
	return t ? { point: t(e.point) } : e;
}
function N(e, t) {
	return {
		x: e.x - t.x,
		y: e.y - t.y
	};
}
function P({ point: e }, t) {
	return {
		point: e,
		delta: N(e, F(t)),
		offset: N(e, ce(t)),
		velocity: I(t, .1)
	};
}
function ce(e) {
	return e[0];
}
function F(e) {
	return e[e.length - 1];
}
function I(e, t) {
	if (e.length < 2) return {
		x: 0,
		y: 0
	};
	let n = e.length - 1, r, i = F(e);
	for (; n >= 0 && (r = e[n], !(i.timestamp - r.timestamp > b(t)));) n--;
	r === e[0] && e.length > 2 && i.timestamp - r.timestamp > b(t) * 2 && (r = e[1]);
	let a = re(i.timestamp - r.timestamp);
	if (a === 0) return {
		x: 0,
		y: 0
	};
	let o = {
		x: (i.x - r.x) / a,
		y: (i.y - r.y) / a
	};
	return o.x === 1e400 && (o.x = 0), o.y === 1e400 && (o.y = 0), o;
}
// node_modules/motion-dom/dist/es/gestures/press/utils/is-text-input.mjs
var L = /* @__PURE__ */ new Set([
	"INPUT",
	"SELECT",
	"TEXTAREA"
]);
function R(e) {
	return L.has(e.tagName) || e.isContentEditable === !0;
}
// node_modules/motion-dom/dist/es/gestures/drag/state/controls.mjs
var z = /* @__PURE__ */ new WeakMap();
// node_modules/motion-dom/dist/es/gestures/drag/state/set-active.mjs
function B(e) {
	return e === "x" || e === "y" ? m[e] ? null : (m[e] = !0, () => {
		m[e] = !1;
	}) : m.x || m.y ? null : (m.x = m.y = !0, () => {
		m.x = m.y = !1;
	});
}
// node_modules/motion-dom/dist/es/gestures/drag/utils/constraints.mjs
function V(e, { min: t, max: n }, r) {
	return t !== void 0 && e < t ? e = r ? h(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? h(n, e, r.max) : Math.min(e, n)), e;
}
function H(e, t) {
	let n = {};
	return e !== void 0 && (n.min = e), t !== void 0 && (n.max = t), n;
}
function U(e, t) {
	let n = t.min - e.min, r = t.max - e.max;
	return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), {
		min: n,
		max: r
	};
}
function W(e, t) {
	return {
		x: U(e.x, t.x),
		y: U(e.y, t.y)
	};
}
function le(e, t) {
	let n = .5, r = S(e), i = S(t);
	return i > r ? n = v(t.min, t.max - r, e.min) : r > i && (n = v(e.min, e.max - i, t.min)), s(0, 1, n);
}
var G = .35;
function ue(e = G) {
	return e === !1 ? e = 0 : e === !0 && (e = G), {
		x: K(e, "left", "right"),
		y: K(e, "top", "bottom")
	};
}
function K(e, t, n) {
	return {
		min: q(e, t),
		max: q(e, n)
	};
}
function q(e, t) {
	return typeof e == "number" ? e : e[t] || 0;
}
// node_modules/motion-dom/dist/es/gestures/drag/VisualElementDragControls.mjs
function J(e) {
	let t = "";
	for (let n of e.path) {
		n.scroll = void 0, n.updateScroll();
		let { scroll: r } = n;
		n !== e.root && r && (t += r.offset.x + "," + r.offset.y + ",");
	}
	return t;
}
var de = class {
	constructor(e, t = () => e.getProps()) {
		this.isDragging = !1, this.currentDirection = null, this.originPoint = {
			x: 0,
			y: 0
		}, this.constraints = !1, this.elastic = u(), this.press = (e) => {
			let t = this.visualElement.current, { drag: n, dragListener: r = !0 } = this.getProps(), i = e.target, a = i !== t && R(i);
			n && r && !a && this.start(e);
		}, this.visualElement = e, this.readProps = t;
	}
	start(e, t = {}) {
		if (this.visualElement.presenceContext?.isPresent === !1) return;
		let n = (e) => {
			t.snapToCursor && this.snapToCursor(e), this.stopAnimation();
		}, r = (e, t) => {
			let { drag: n, dragConstraints: r, dragPropagation: i, onDragStart: o } = this.getProps();
			if (n && !i && (this.openDragLock?.(), this.openDragLock = B(n), !this.openDragLock)) return;
			this.latestPointerEvent = e, this.latestPanInfo = t, this.isDragging = !0, this.currentDirection = null;
			let { projection: s } = this.visualElement;
			s?.isMeasureOnly && (J(s), s.updateLayout()), this.resolveConstraints(), s && (s.isAnimationBlocked = !0, s.target = void 0), C((e) => {
				let t = this.getAxisMotionValue(e).get() || 0;
				if (te(t) && (t = p(t, this.visualElement.current) || 0), y.test(t)) t = parseFloat(t);
				else if (ie.test(t)) {
					let n = s?.layout?.layoutBox[e];
					n && (t = S(n) * (parseFloat(t) / 100));
				}
				this.originPoint[e] = t;
			}), this.point = typeof r == "function" && r(this), o && f.update(() => o(e, t), !1, !0), a(this.visualElement, "transform"), this.visualElement.animationState?.setActive("whileDrag", !0);
		}, i = (e, t) => {
			this.latestPointerEvent = e, this.latestPanInfo = t;
			let { dragPropagation: n, dragDirectionLock: r, onDirectionLock: i, onDrag: a } = this.getProps();
			if (!n && !this.openDragLock) return;
			let { offset: o } = t;
			if (r && this.currentDirection === null) {
				if (this.currentDirection = pe(o), this.currentDirection === null) return;
				i && i(this.currentDirection);
			}
			this.updateAxis("x", o), this.updateAxis("y", o), this.point && this.point.move(), this.visualElement.render(), a && f.update(() => a(e, t), !1, !0);
		}, o = (e, t) => {
			this.stop(e, t), this.latestPointerEvent = this.latestPanInfo = null;
		}, s = () => {
			let { dragSnapToOrigin: e } = this.getProps();
			(e || this.constraints || this.point) && this.startAnimation({
				x: 0,
				y: 0
			});
		}, { dragSnapToOrigin: c } = this.getProps();
		this.panSession = new A(e, {
			onSessionStart: n,
			onStart: r,
			onMove: i,
			onSessionEnd: o,
			resumeAnimation: s
		}, {
			...t,
			transformPagePoint: this.visualElement.getTransformPagePoint(),
			dragSnapToOrigin: c,
			contextWindow: this.visualElement.current?.ownerDocument.defaultView,
			element: this.visualElement.current
		});
	}
	stop(e, t, n) {
		let r = e || this.latestPointerEvent, i = t || this.latestPanInfo, a = this.isDragging;
		if (this.cancel(), !a || !i || !r) return;
		let { velocity: o } = i;
		this.startAnimation(o, n);
		let { onDragEnd: s } = this.getProps();
		s && f.postRender(() => s(r, i));
	}
	cancel() {
		this.isDragging = !1;
		let { projection: e, animationState: t } = this.visualElement;
		e && (e.isAnimationBlocked = !1), this.endPanSession(), !this.getProps().dragPropagation && this.openDragLock && (this.openDragLock(), this.openDragLock = null), t?.setActive("whileDrag", !1);
	}
	endPanSession() {
		this.panSession?.end(), this.panSession = void 0;
	}
	updateAxis(e, t) {
		let { drag: n } = this.readProps();
		if (!t || !Z(e, n, this.currentDirection)) return;
		let r = this.getAxisMotionValue(e), i = this.originPoint[e] + t[e], a = this.constraints && this.constraints[e];
		a && (i = V(i, a, this.elastic[e])), this.point ? this.point[e] = i : r.set(i);
	}
	resolveConstraints() {
		let { dragConstraints: e, dragElastic: t } = this.getProps();
		if (Y(e)) this.constraints && this.scroll === J(this.visualElement.projection) || (this.constraints = this.resolveRefConstraints());
		else if (e && typeof e == "object") {
			let { top: t, left: n, bottom: r, right: i } = e;
			this.constraints = {
				x: H(n, i),
				y: H(t, r)
			};
		} else this.constraints = !1;
		this.elastic = ue(t);
	}
	resolveRefConstraints() {
		let { dragConstraints: e, onMeasureDragConstraints: t } = this.getProps();
		if (!Y(e)) return !1;
		let n = X(e), { projection: r } = this.visualElement;
		if (!r || !r.layout) return !1;
		this.scroll = J(r);
		let i = w(n, r.root, this.visualElement.getTransformPagePoint()), a = W(r.layout.layoutBox, r.removeElementScroll(i));
		if (t) {
			let e = t(l(a));
			e && (a = c(e));
		}
		return a;
	}
	startAnimation(e, t) {
		let { drag: n, dragMomentum: r, dragElastic: i, dragTransition: a, dragSnapToOrigin: o, onDragTransitionEnd: s } = this.getProps(), c = {
			bounceStiffness: i ? 200 : 1e6,
			bounceDamping: i ? 40 : 1e7,
			timeConstant: 750,
			restDelta: 1,
			restSpeed: 10,
			...a
		}, l = (i) => r && !(this.point && o) && Z(i, t || n, this.currentDirection) ? e[i] : 0;
		if (this.point && !o) return this.point.release({
			x: l("x"),
			y: l("y")
		}, c).then(s);
		let u = this.constraints || {}, d = C((e) => {
			if (!Z(e, t || n, this.currentDirection)) return;
			let r = u[e] || {};
			(o === !0 || o === e) && (r = {
				min: 0,
				max: 0
			});
			let i = {
				type: "inertia",
				velocity: l(e),
				...c,
				...r
			};
			return this.startAxisValueAnimation(e, i);
		});
		return Promise.all(d).then(s);
	}
	startAxisValueAnimation(e, t) {
		let n = this.getAxisMotionValue(e);
		return a(this.visualElement, e), n.start(E(e, n, 0, t, this.visualElement, !1));
	}
	stopAnimation() {
		C((e) => this.getAxisMotionValue(e).stop());
	}
	getAxisMotionValue(e) {
		let t = `_drag${e.toUpperCase()}`;
		return this.readProps()[t] || this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0);
	}
	snapToCursor({ clientX: e, clientY: t }) {
		let { drag: n } = this.getProps(), r = {
			x: e,
			y: t
		}, i = this.visualElement.getTransformPagePoint()?.(r) || r, a = this.visualElement.measureViewportBox();
		C((e) => {
			if (!Z(e, n, this.currentDirection)) return;
			let t = this.getAxisMotionValue(e), { min: r, max: o } = a[e];
			t.set((t.get() || 0) + i[e] - h(r, o, .5));
		});
	}
	scalePositionWithinConstraints() {
		if (!this.visualElement.current) return;
		let { drag: e, dragConstraints: t } = this.getProps(), { projection: n } = this.visualElement;
		if (!Y(t) || !n || !this.constraints) return;
		this.stopAnimation();
		let r = this.constraints, i = {
			x: 0,
			y: 0
		};
		C((e) => {
			let t = this.getAxisMotionValue(e).get();
			i[e] = le({
				min: t,
				max: t
			}, r[e]);
		});
		let { transformTemplate: a } = this.visualElement.getProps();
		this.visualElement.current.style.transform = a ? a({}, "") : "none", n.root?.updateScroll(), n.updateLayout(), this.constraints = !1, this.resolveConstraints(), C((t) => {
			let n = this.getAxisMotionValue(t);
			if (!Z(t, e, null) || !n.get()) return;
			let { min: r, max: a } = this.constraints[t];
			n.set(h(r, a, i[t]));
		}), this.visualElement.render();
	}
	addListeners() {
		if (!this.visualElement.current) return;
		z.set(this.visualElement, this);
		let e = this.visualElement.current, t = O(e, "pointerdown", this.press), r, i = () => {
			let { dragConstraints: t } = this.getProps(), n = Y(t) && X(t);
			n && (this.constraints = this.resolveRefConstraints(), r ||= fe(e, n, () => this.scalePositionWithinConstraints()));
		}, { projection: a } = this.visualElement, o = a.addEventListener("measure", i);
		a.layout || (a.root?.updateScroll(), a.updateLayout()), f.read(i);
		let s = n(window, "resize", () => this.scalePositionWithinConstraints()), c = a.addEventListener("didUpdate", (({ delta: e, hasLayoutChanged: t }) => {
			this.isDragging && t && (C((t) => {
				if (!Z(t, this.getProps().drag, this.currentDirection)) return;
				let n = this.getAxisMotionValue(t);
				this.originPoint[t] += e[t].translate, n.set(n.get() + e[t].translate);
			}), this.visualElement.render());
		}));
		return () => {
			s(), t(), o(), c(), r?.();
		};
	}
	getProps() {
		let e = this.readProps(), { dragElastic: t = G, dragMomentum: n = !0 } = e;
		return {
			...e,
			dragElastic: t,
			dragMomentum: n
		};
	}
};
function Y(e) {
	return !!e && typeof e == "object" && ("current" in e || "nodeType" in e);
}
var X = (e) => "current" in e ? e.current : e;
function fe(e, t, n) {
	if (typeof ResizeObserver > "u") return g;
	let r = /* @__PURE__ */ new Set([e, t]), a = new ResizeObserver((e) => e.forEach(({ target: e }) => r.delete(e) || n()));
	return r.forEach((e) => a.observe(e)), i(() => a.disconnect());
}
function Z(e, t, n) {
	return (t === !0 || t === e) && (n === null || n === e);
}
var pe = (e, t = 10) => Math.abs(e.y) > t ? "y" : Math.abs(e.x) > t ? "x" : null, Q = class extends e {
	constructor(e) {
		super(e), this.removeGroupControls = g, this.removeListeners = g, this.controls = new de(e);
	}
	mount() {
		let { dragControls: e } = this.node.getProps();
		e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || g;
		let { current: t } = this.node;
		d && t?.contains(d.target) && this.controls.press(d);
	}
	update() {
		let { dragControls: e, drag: t } = this.node.getProps(), { dragControls: n, drag: r } = this.node.prevProps || {};
		e !== n && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls))), r && !t && this.controls.stop(void 0, void 0, r);
	}
	unmount() {
		this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
	}
}, $ = (e) => (t, n) => {
	e && f.update(() => e(t, n), !1, !0);
}, me = /* @__PURE__ */ Object.assign({}, {
	pan: { Feature: class extends e {
		onPointerDown(e) {
			this.session = new A(e, this.createPanHandlers(), {
				transformPagePoint: this.node.getTransformPagePoint(),
				contextWindow: this.node.current?.ownerDocument.defaultView
			});
		}
		createPanHandlers() {
			let { onPanSessionStart: e, onPanStart: t, onPan: n, onPanEnd: r } = this.node.getProps();
			return {
				onSessionStart: $(e),
				onStart: $(t),
				onMove: $(n),
				onEnd: (e, t) => {
					delete this.session, r && f.postRender(() => r(e, t));
				}
			};
		}
		mount() {
			this.removePointerDownListener = O(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
		}
		update() {
			this.session?.updateHandlers(this.createPanHandlers());
		}
		unmount() {
			this.removePointerDownListener(), this.session?.end();
		}
	} },
	drag: { Feature: Q }
}, { drag: {
	Feature: Q,
	ProjectionNode: { create(e, t) {
		!e.projection && (t.drag || t.dragControls) && se(e, e.current || void 0);
	} }
} });
export { me as dragMeasure };

//# debugId=e8dbad06-8116-43a6-8240-42ba0f598598