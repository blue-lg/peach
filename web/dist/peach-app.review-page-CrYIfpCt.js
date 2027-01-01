(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "260f0287-08b2-48bf-a228-bd2c1cfb586c", e._sentryDebugIdIdentifier = "sentry-dbid-260f0287-08b2-48bf-a228-bd2c1cfb586c");
	} catch {}
})();
import { $d1116acdf220c2da$export$35a3bebf7ef2d934 as e, $ea3928288112382f$export$439d29a4e110a164 as t, $fe21c36db05242bb$export$d7b12c4107be0d61 as n, Button as r, ButtonLink as i, Checkbox as a, CheckboxGlyph as o, Chip as s, CollapseChevron as c, CollapseRegion as l, DEFAULT_CATEGORY as u, DataTable as d, DataTableFooter as f, ENTITY_REVIEW_KINDS as ee, Ea as p, EmptyState as te, ExternalLink as ne, FIELDSET_FOOT as m, FilterGlassRows as re, FilterSearch as h, InputBase as g, LEGACY_AVATAR_IMG as _, LinkButton as v, Note as y, OpenDetailsIcon as ie, REVIEW_CATEGORIES as ae, REVIEW_DECISION_LABELS as b, REVIEW_KEY as x, REVIEW_LABELS as S, REVIEW_QUEUES as C, REVIEW_QUEUE_LABELS as w, RadioDot as T, RadioGroup as E, Select as D, SelectItem as O, SelectItemsIcon as oe, SelectionActions as k, SelectionDock as A, SortableBoardTabs as se, TextField as j, Tooltip as ce, TooltipTrigger as M, Wt as N, Xf as P, Yt as le, __toESM as F, apiGet as I, apiSend as L, avatarInner as ue, b1 as de, busyProps as R, canApprove as fe, cardClass as z, codedText as B, commonReviewSources as pe, composingKey as me, currentReviewRow as he, cx as V, decisionPayload as ge, decisionReceipt as _e, defaultChoice as ve, enterPageSelection as ye, errorMessage as H, exitPageSelection as U, fetchReview as be, filterReviewRows as xe, gB as W, groupReviewRows as Se, isReviewCategory as Ce, joinList as G, localTime as we, m7 as Te, mirrorText as Ee, pendingGenres as De, queryClient as Oe, quoted as ke, radioGroupKeys as Ae, radioKey as je, recordGenre as K, reloadReview as Me, require_jsx_runtime as q, require_react as Ne, reviewGroupingOptions as Pe, reviewQueueData as Fe, reviewQueueOf as Ie, reviewWindow as Le, rowEvidence as Re, rowFieldName as ze, rowSelectionOperation as Be, rowSubject as Ve, rowTags as He, rowTitle as Ue, s7 as We, selectReviewRange as Ge, serverLabel as Ke, serverLabelList as qe, settleReviewRows as Je, submitDecision as Ye, t as J, useMutation as Xe, useNavigationOrder as Ze, useOverlayScrollbar as Qe, usePageSelection as $e, useQuery as et, useRectangleSelection as tt, useViewGlide as nt, useWorkContextMenu as rt } from "./peach-app.js";
import { Page as it } from "./peach-app.page-QAncjzM1.js";
import { ComparisonText as at } from "./peach-app.comparison-text-CyF--PA8.js";
// src/react/review/auto-landings.ts
var Y = /* @__PURE__ */ F(Ne(), 1), ot = "/api/review/auto-landings", st = "/api/review/auto-landings/revert", ct = ["review", "auto-landings"], X = (e) => Ke(e.field_code ?? "", e.field), Z = (e) => Ke(e.label_code ?? "", e.label), lt = (e) => I(ot, e), ut = (e) => I(`${ot}?items=${encodeURIComponent(e.join("\n"))}`), dt = (e, t) => L(st, {
	items: e,
	token: t
}), ft = (e) => e.at === null ? "" : we((/* @__PURE__ */ new Date(e.at * 1e3)).toISOString()), Q = (e) => e.code || e.name || (e.asset_id ? `#${e.asset_id}` : J("manage:autoLandings.unknownVideo")), pt = (e) => e ? ke(e) : J("manage:autoLandings.emptyValue"), mt = (e) => e.tags.length ? G(e.tags) : e.value, ht = (e) => e.tags.length ? J("manage:autoLandings.existingTagsKept") : J("manage:autoLandings.previousValue", { value: e.previous.length ? G(e.previous.map(pt)) : J("manage:autoLandings.emptyValue") });
function gt(e) {
	return [
		...e.restores.map((e) => J("manage:autoLandings.previewRestore", {
			video: Q(e),
			field: X(e),
			current: pt(e.current),
			previous: pt(e.previous)
		})),
		...e.tags.map((e) => J("manage:autoLandings.previewRemoveTag", {
			video: Q(e),
			tag: e.tag
		})),
		...e.changed.map((e) => e.gone ? J("manage:autoLandings.previewGone", {
			video: Q(e),
			field: X(e)
		}) : J("manage:autoLandings.previewEdited", {
			video: Q(e),
			field: X(e)
		}))
	];
}
function _t(e) {
	let t = [e.restores.length ? J("manage:autoLandings.previewRestoreCount", { count: e.restores.length }) : "", e.tags.length ? J("manage:autoLandings.previewRemoveTags", { count: e.tags.length }) : ""].filter(Boolean);
	return [
		t.length ? J("manage:autoLandings.previewRevert", {
			count: e.decisions,
			details: t.join(J("shell:format.clauseSeparator"))
		}) : J("manage:autoLandings.previewRevertNothing", { count: e.decisions }),
		e.changed.length ? J("manage:autoLandings.previewUnchanged", { count: e.changed.length }) : "",
		J("manage:autoLandings.revertBackupNote")
	].filter(Boolean).join(J("shell:format.sentenceGap"));
}
function vt(e) {
	let t = [e.restored ? J("manage:autoLandings.resultRestoreCount", { count: e.restored }) : "", e.removed_tags ? J("manage:autoLandings.resultRemovedTags", { count: e.removed_tags }) : ""].filter(Boolean);
	return t.length ? J("manage:autoLandings.resultSummaryDetails", {
		count: e.decisions,
		details: t.join(J("shell:format.clauseSeparator"))
	}) : J("manage:autoLandings.resultSummary", { count: e.decisions });
}
// src/react/review/auto-landings-card.tsx
var $ = q(), yt = J("manage:autoLandings.description");
function bt({ item: e, openItem: n }) {
	let r = e.asset_id && !e.gone ? () => n(e.asset_id) : void 0;
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			disabled: !r,
			onClick: r,
			className: "flex aspect-card-cover w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring disabled:cursor-default",
			children: [e.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: e.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: J("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(t, { children: J("manage:autoLandings.openVideo", { name: Q(e) }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsxs)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: [Q(e), e.assets > 1 ? /* @__PURE__ */ (0, $.jsx)("small", {
					className: "ml-1 text-caption-1-regular text-text-secondary",
					children: J("manage:autoLandings.fileCount", { count: e.assets })
				}) : null]
			}), /* @__PURE__ */ (0, $.jsx)("small", {
				title: e.name,
				className: "truncate text-caption-1-regular text-text-secondary",
				children: e.gone ? J("manage:autoLandings.videoGone") : e.name
			})]
		})]
	});
}
function xt({ item: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-0.5",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			title: mt(e),
			className: "truncate text-body-regular text-text-primary",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-text-secondary",
				children: J("shell:format.labelPrefix", { label: X(e) })
			}), mt(e)]
		}), /* @__PURE__ */ (0, $.jsx)("small", {
			title: ht(e),
			className: "truncate text-caption-1-regular text-text-secondary",
			children: ht(e)
		})]
	});
}
function St({ locked: e, openItem: t, toast: n }) {
	let [r, i] = (0, Y.useState)([]), [a, o] = (0, Y.useState)(null), s = et({
		queryKey: ct,
		queryFn: ({ signal: e }) => lt(e)
	}), c = s.data?.items ?? [], l = (e) => {
		let t = null, n = null;
		return {
			key: "revert",
			label: J("manage:autoLandings.revertSelected", { count: e }),
			reversal: "irreversible",
			confirm: async (e) => (t = await ut(e.map((e) => e.item_key)), {
				title: J("manage:autoLandings.revertTitle"),
				body: _t(t),
				items: gt(t),
				confirmLabel: J("manage:shared.revert")
			}),
			run: async () => {
				n = await dt(t.items, t.token), o(n), Oe.invalidateQueries({ queryKey: x });
			},
			receipt: () => n ? vt(n) : ""
		};
	}, u = {
		receipt: n,
		failure: (e) => n(H(e))
	};
	if (!c.length && !a && !s.isError) return null;
	let f = [
		{
			id: "work",
			label: J("manage:shared.video"),
			width: 300,
			min: 240,
			value: (e) => Q(e),
			render: (e) => /* @__PURE__ */ (0, $.jsx)(bt, {
				item: e,
				openItem: t
			})
		},
		{
			id: "written",
			label: J("manage:autoLandings.columnWritten"),
			width: 320,
			min: 220,
			value: (e) => `${X(e)}${mt(e)}`,
			filter: { values: X },
			render: (e) => /* @__PURE__ */ (0, $.jsx)(xt, { item: e })
		},
		{
			id: "rule",
			label: J("manage:autoLandings.columnRule"),
			width: 142,
			min: 100,
			value: Z,
			filter: { values: Z },
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				title: Z(e),
				className: "block truncate text-body-2-regular text-text-secondary",
				children: Z(e)
			})
		},
		{
			id: "at",
			label: J("manage:autoLandings.columnTime"),
			width: 152,
			min: 132,
			value: (e) => e.at ?? 0,
			filter: {
				range: "timestamp",
				value: (e) => e.at
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				title: e.batch,
				className: "whitespace-nowrap tabular-nums text-caption-1-regular text-text-secondary",
				children: ft(e) || J("manage:autoLandings.timeUnknown")
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-labelledby": "auto-landings-title",
		className: "flex flex-col gap-4",
		children: [a ? /* @__PURE__ */ (0, $.jsxs)(y, {
			tone: "success",
			title: vt(a),
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular",
				children: J("manage:autoLandings.backupDone", { path: a.backup })
			}), a.changed.length ? /* @__PURE__ */ (0, $.jsxs)("p", {
				className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-body-2-regular",
				children: [J("manage:autoLandings.leftUnchanged", { count: a.changed.length }), a.changed.map((e) => e.gone ? /* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-text-secondary",
					children: J("manage:autoLandings.deletedAsset", { id: e.asset_id })
				}, `${e.asset_id}:${e.field}`) : /* @__PURE__ */ (0, $.jsx)(v, {
					size: "small",
					onClick: () => t(e.asset_id),
					children: Q(e)
				}, `${e.asset_id}:${e.field}`))]
			}) : null]
		}) : null, s.isError ? /* @__PURE__ */ (0, $.jsx)(y, {
			tone: "error",
			title: J("manage:autoLandings.loadFailed"),
			children: H(s.error)
		}) : c.length ? /* @__PURE__ */ (0, $.jsx)(d, {
			preferenceId: "auto-landings",
			label: J("manage:autoLandings.title"),
			items: c,
			columns: f,
			title: J("manage:autoLandings.title"),
			titleId: "auto-landings-title",
			unit: J("manage:autoLandings.unit"),
			description: yt,
			searchText: (e) => [
				Q(e),
				X(e),
				mt(e),
				Z(e)
			].join(" "),
			rowId: (e) => e.item_key,
			rowLabel: (e) => `${Q(e)} ${X(e)}`,
			selected: r,
			onSelected: i,
			contextOperations: ({ asset_id: e, gone: n }) => e && !n ? [{
				id: "open",
				label: J("catalog:mediaActions.open"),
				icon: ie,
				run: () => t(e)
			}] : [],
			actions: (t, n) => [{
				action: l(t.length),
				items: t,
				host: u,
				disabled: e,
				done: n,
				rowAction: {
					label: J("manage:shared.revert"),
					icon: de
				}
			}]
		}) : null]
	});
}
// src/react/review/bulk-toolbar.tsx
function Ct(e) {
	let { groupOptions: t, groupBy: n, onGroupBy: i, groups: a, filter: o, onFilter: s, pageKeys: c, allKeys: l = c, selected: u, onSelected: d, selectedRows: f, metadata: ee, busy: p, feedback: te, onUnifySource: ne, actions: m, queueView: g = "pending", queueCounts: _, onQueueChange: v, locked: y, fields: ie, fieldFilter: ae, onFieldFilter: b, search: x = "", onSearch: S } = e, T = c.length > 0 || !!S && !!x, E = c.filter((e) => u.has(e)), k = E.length > 0 && E.length === c.length, se = l.length > c.length && l.every((e) => u.has(e)), j = pe(f), ce = ee && f.some((e) => (e.candidates?.length || 0) > 1), M = j.length ? J("manage:reviewToolbar.sourceForAll") : J("manage:reviewToolbar.noCommonSource"), N = (0, Y.useRef)(null), P = (0, Y.useRef)(null), le = (0, Y.useRef)(null), [F, I] = (0, Y.useState)(!1), L = nt(N, P, "[data-entity-state][aria-checked=\"true\"]", g);
	return (0, Y.useLayoutEffect)(() => {
		let e = P.current, t = le.current, n = e?.parentElement, r = e?.closest("[data-review-filter]");
		if (!e || !t || !n || !r) return;
		let i = () => I(t.offsetHeight > 0 && Math.abs(n.getBoundingClientRect().top - t.getBoundingClientRect().top) < 1), a = new ResizeObserver(i);
		for (let n of [
			r,
			e,
			t
		]) a.observe(n);
		return i(), () => a.disconnect();
	}, []), /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(re, {
		label: J("manage:reviewToolbar.filters"),
		topLabel: J("manage:reviewToolbar.processingStatus"),
		attrs: { "data-review-filter": "" },
		className: "mb-0 flex-row flex-wrap",
		topClassName: "max-w-full flex-none",
		bottomClassName: T ? "min-h-12 max-w-full flex-none [&>*]:shrink-0" : "hidden",
		bottomRef: le,
		panes: /* @__PURE__ */ (0, $.jsx)("span", {
			ref: N,
			"data-view-glide": "",
			"aria-hidden": "true"
		}),
		top: /* @__PURE__ */ (0, $.jsxs)("div", {
			ref: P,
			role: "radiogroup",
			"aria-label": J("manage:reviewToolbar.reviewStatus"),
			"data-entity-states": "",
			onPointerLeave: L.leave,
			onKeyDown: Ae,
			children: [C.map((e) => /* @__PURE__ */ (0, $.jsxs)("button", {
				type: "button",
				"data-entity-state": e,
				"data-entity-press": "",
				disabled: p,
				...je(g === e),
				onPointerEnter: L.hover,
				onClick: () => {
					e !== g && v(e);
				},
				children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": `review.queue.${e}`,
						children: w[e]
					}),
					" ",
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: "ms-1.5 tabular-nums text-caption-1-medium text-text-secondary",
						children: _ ? _[e].toLocaleString() : /* @__PURE__ */ (0, $.jsx)("span", {
							className: "skeleton-sheen inline-block h-3.5 w-4 rounded-md align-middle",
							"aria-hidden": !0
						})
					})
				]
			}, e)), /* @__PURE__ */ (0, $.jsx)("span", {
				"data-entity-sep": "",
				"aria-hidden": "true",
				className: F ? void 0 : "invisible"
			})]
		}),
		bottom: T ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [S ? /* @__PURE__ */ (0, $.jsx)(h, {
			compact: !0,
			label: J("manage:reviewPage.search"),
			value: x,
			onQuery: S
		}) : null, c.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			ee && ie.length ? /* @__PURE__ */ (0, $.jsxs)(D, {
				"aria-label": J("manage:reviewToolbar.filterField"),
				size: "sm",
				prefix: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "review.filter.field",
					className: "pointer-events-auto",
					children: J("manage:reviewToolbar.field")
				}),
				selectedKey: ae || "*",
				isDisabled: p,
				onSelectionChange: (e) => {
					e !== null && b(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(O, {
					id: "*",
					children: J("manage:shared.all")
				}), ie.map((e) => /* @__PURE__ */ (0, $.jsx)(O, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(D, {
				"aria-label": J("manage:reviewToolbar.groupBy"),
				size: "sm",
				selectedKey: n,
				onSelectionChange: (e) => {
					e !== null && i(String(e));
				},
				children: t.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(O, {
					id: e,
					children: t
				}, e))
			}),
			a.length > 1 ? /* @__PURE__ */ (0, $.jsxs)(D, {
				"aria-label": J(n === "field" ? "manage:reviewToolbar.filterFieldGroup" : "manage:reviewToolbar.filterGroup"),
				size: "sm",
				prefix: J("manage:reviewToolbar.group"),
				selectedKey: o || "*",
				onSelectionChange: (e) => {
					e !== null && s(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(O, {
					id: "*",
					children: J("manage:shared.all")
				}), a.map((e) => /* @__PURE__ */ (0, $.jsx)(O, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			y ? null : /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				leadingIcon: oe,
				disabled: p,
				onClick: () => {
					let e = new Set(u);
					for (let t of c) k ? e.delete(t) : e.add(t);
					d(e);
				},
				children: J(k ? "manage:reviewToolbar.clearSelection" : o ? "manage:reviewToolbar.selectGroup" : "manage:reviewToolbar.selectPage")
			}),
			y || l.length <= c.length || se ? null : /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: p,
				onClick: () => d(/* @__PURE__ */ new Set([...u, ...l])),
				children: J("manage:reviewToolbar.selectAll", { count: l.length })
			})
		] }) : null] }) : null
	}), /* @__PURE__ */ (0, $.jsxs)(A, {
		label: J("manage:reviewToolbar.selectedDock"),
		visible: !y && u.size > 0,
		count: J("manage:reviewToolbar.selectedCount", { count: u.size }),
		actions: m,
		leading: ce && g !== "ignored" ? /* @__PURE__ */ (0, $.jsxs)(D, {
			"aria-label": J("manage:reviewToolbar.sourceForAll"),
			size: "sm",
			selectedKey: "",
			isDisabled: p || !j.length,
			onSelectionChange: (e) => {
				e !== null && e !== "" && ne(String(e));
			},
			children: [/* @__PURE__ */ (0, $.jsx)(O, {
				id: "",
				children: M
			}), j.map((e) => /* @__PURE__ */ (0, $.jsx)(O, {
				id: e,
				children: e
			}, e))]
		}) : null,
		children: [/* @__PURE__ */ (0, $.jsx)(r, {
			variant: "ghost",
			size: "small",
			disabled: p,
			onClick: U,
			children: J("manage:reviewToolbar.deselect")
		}), te ? /* @__PURE__ */ (0, $.jsx)("p", {
			role: "status",
			className: "w-full text-body-2-regular text-text-secondary",
			children: te
		}) : null]
	})] });
}
// src/react/boardui/components/base/radio/radio-card.tsx
function wt({ className: e, title: t, description: r, ref: i, ...a }) {
	return /* @__PURE__ */ (0, $.jsx)(n, {
		ref: i,
		...a,
		className: (t) => V("group flex w-full items-center justify-between gap-3 rounded-2lg border border-border-button-default py-3 pe-5 ps-4 select-none", "transition-colors duration-150 ease", t.isHovered && !t.isDisabled ? "bg-background-primary-hover" : "bg-background-primary-default", t.isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer", typeof e == "function" ? e(t) : e),
		children: (e) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: t
			}), r != null && /* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-regular text-text-secondary",
				children: r
			})]
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "flex shrink-0 items-center py-1",
			children: /* @__PURE__ */ (0, $.jsx)(T, {
				size: "md",
				selected: e.isSelected,
				focusVisible: e.isFocusVisible
			})
		})] })
	});
}
// src/react/review/candidate-form.tsx
var Tt = {
	title: J("manage:shared.title"),
	original_title: J("manage:reviewCandidate.originalTitle"),
	runtime: J("manage:reviewCandidate.sourceRuntime"),
	director: J("manage:reviewCandidate.director"),
	label: "Label",
	poster_url: J("manage:reviewCandidate.poster"),
	cover_url: J("manage:shared.cover"),
	screenshot_urls: J("manage:reviewCandidate.screenshots"),
	trailer_url: J("manage:reviewCandidate.trailer")
}, Et = "reviewgenretags";
function Dt({ tags: e }) {
	return e.length ? /* @__PURE__ */ (0, $.jsx)("datalist", {
		id: Et,
		children: e.map((e) => /* @__PURE__ */ (0, $.jsx)("option", { value: e }, e))
	}) : null;
}
function Ot({ candidate: e, row: t }) {
	let [n, i] = (0, Y.useState)(!1), a = (0, Y.useId)(), o = Object.entries(e.catalog_evidence || {}).filter(([, e]) => e && e.display_value);
	return o.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, $.jsxs)(r, {
			variant: "secondary",
			size: "small",
			leadingIcon: c,
			"aria-expanded": n,
			"aria-controls": a,
			"aria-label": J(n ? "manage:reviewCandidate.collapseEvidence" : "manage:reviewCandidate.expandEvidence", { source: e.source || J("manage:reviewCandidate.thisSource") }),
			onClick: () => i(!n),
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "review.card.source_evidence",
				children: J("manage:reviewCandidate.sourceEvidence")
			}), ` · ${o.length}`]
		}), /* @__PURE__ */ (0, $.jsx)(l, {
			id: a,
			open: n,
			children: /* @__PURE__ */ (0, $.jsx)("dl", {
				className: "flex min-w-0 flex-col gap-2 px-3 pt-2 pb-1",
				children: o.map(([n, r]) => /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-wrap gap-x-2",
					children: [
						/* @__PURE__ */ (0, $.jsx)("dt", {
							className: "text-caption-1-regular text-text-tertiary",
							children: Tt[n] || n
						}),
						/* @__PURE__ */ (0, $.jsx)("dd", {
							className: "min-w-0 text-body-2-regular break-words text-text-primary",
							children: /* @__PURE__ */ (0, $.jsx)(at, {
								value: B(r, "display_value"),
								reference: n === t.field && t.current_value ? t.current_value : B(t.candidates?.find((t) => t.candidate_key !== e.candidate_key && t.catalog_evidence?.[n]?.display_value)?.catalog_evidence?.[n], "display_value")
							})
						}),
						qe(r.warnings, r.warning_codes, r.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("small", {
							className: "w-full text-caption-1-regular text-status-yellow-text",
							children: e
						}, e))
					]
				}, n))
			})
		})]
	}) : null;
}
function kt(e) {
	let t = e.content_id || e.provider_id;
	return `${e.source || J("manage:reviewQueue.unspecifiedSource")}${e.official ? ` · ${J("manage:reviewCandidate.officialFirst")}` : ""}${t ? ` · ID ${t}` : ""}`;
}
function At({ candidate: e, reference: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-2 whitespace-normal wrap-anywhere",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-regular text-text-primary",
			children: /* @__PURE__ */ (0, $.jsx)(at, {
				value: e.display_value || "",
				reference: t
			})
		}), qe(e.warnings, e.warning_codes, e.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-status-yellow-text",
			children: e
		}, e))]
	});
}
function jt({ row: e, fieldName: t, value: n, onChange: r, locked: i }) {
	let a = e.candidates || [];
	return a.length ? a.length === 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-2 rounded-2lg bg-background-primary-default px-4 py-3",
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-medium text-text-primary",
				children: kt(a[0])
			}), /* @__PURE__ */ (0, $.jsx)(At, {
				candidate: a[0],
				reference: e.current_value || void 0
			})]
		}), /* @__PURE__ */ (0, $.jsx)(Ot, {
			candidate: a[0],
			row: e
		})]
	}) : /* @__PURE__ */ (0, $.jsx)(E, {
		"aria-label": J("manage:reviewCandidate.sourceFor", { field: t || J("manage:scanFetch.slowWhatMetadata") }),
		value: n,
		isDisabled: i,
		onChange: r,
		children: /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex min-w-0 flex-col gap-3",
			children: a.map((t) => /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-1",
				children: [/* @__PURE__ */ (0, $.jsx)(wt, {
					value: t.candidate_key,
					className: "relative items-start",
					title: /* @__PURE__ */ (0, $.jsx)("span", {
						title: kt(t),
						children: kt(t)
					}),
					description: /* @__PURE__ */ (0, $.jsx)(At, {
						candidate: t,
						reference: e.current_value || a.find((e) => e.candidate_key !== t.candidate_key)?.display_value
					})
				}), /* @__PURE__ */ (0, $.jsx)(Ot, {
					candidate: t,
					row: e
				})]
			}, t.candidate_key))
		})
	}) : null;
}
function Mt({ genre: e, tags: t, locked: n, toast: i }) {
	let [a, o] = (0, Y.useState)(""), [s, c] = (0, Y.useState)(""), l = Xe({
		mutationFn: (t) => K(e, t),
		onSuccess: async (t, n) => {
			t.ok ? (i(n ? J("manage:reviewCandidate.mapped", {
				genre: e,
				tag: n
			}) : J("manage:reviewCandidate.markedNonContent", { genre: e })), await Me()) : c(t.error || J("manage:reviewCandidate.mapRejected"));
		},
		onError: (e) => c(H(e))
	}), u = () => {
		let e = a.trim();
		e ? (c(""), l.mutate(e)) : c(J("manage:reviewCandidate.tagRequired"));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, $.jsx)("b", {
				lang: "ja",
				className: "text-body-medium text-text-primary",
				children: e
			}),
			/* @__PURE__ */ (0, $.jsx)(j, {
				"aria-label": J("manage:reviewCandidate.tagFor", { genre: e }),
				value: a,
				onChange: o,
				maxLength: 40,
				isDisabled: n || l.isPending,
				className: "min-w-40 flex-1",
				children: /* @__PURE__ */ (0, $.jsx)(g, {
					size: "small",
					list: t.length ? Et : void 0,
					autoComplete: "off",
					placeholder: J("manage:reviewCandidate.tagPlaceholder"),
					onKeyDown: (e) => {
						e.key !== "Enter" || me(e.nativeEvent) || (e.preventDefault(), u());
					}
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: n || l.isPending,
				onClick: u,
				children: J("manage:reviewCandidate.map")
			}),
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: n || l.isPending,
				onClick: () => {
					c(""), l.mutate("");
				},
				children: J("manage:reviewCandidate.notContent")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "error",
				className: "w-full",
				children: s
			}) : null
		]
	});
}
function Nt({ row: e, tags: t, locked: n, toast: r }) {
	let i = De(e);
	return i.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		role: "group",
		"aria-label": J("manage:reviewCandidate.unmappedGenres"),
		className: "flex flex-col gap-2 border-t border-separator-border pt-4",
		children: [/* @__PURE__ */ (0, $.jsx)("h5", {
			className: "text-body-2-medium text-text-secondary",
			children: J("manage:reviewCandidate.unmappedGenresCount", { count: i.length })
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			role: "list",
			className: "flex flex-col",
			children: i.map((e, i) => /* @__PURE__ */ (0, $.jsx)("div", {
				role: "listitem",
				className: V("py-3 first:pt-0 last:pb-0", i && "border-t border-separator-border"),
				children: /* @__PURE__ */ (0, $.jsx)(Mt, {
					genre: e,
					tags: t,
					locked: n,
					toast: r
				})
			}, e))
		})]
	}) : null;
}
// src/react/review/review-evidence.tsx
var Pt = (e = "") => /^https?:\/\//i.test(e) ? e : "", Ft = (e = "") => Pt(e) || (e.startsWith("/") && !e.startsWith("//") ? e : "");
function It({ url: e }) {
	let t = Ft(e || "");
	return /* @__PURE__ */ (0, $.jsx)(Lt, { source: t }, t);
}
function Lt({ source: e }) {
	let [t, n] = (0, Y.useState)("idle");
	return (0, Y.useEffect)(() => {
		if (t !== "loading") return;
		let e = setTimeout(() => n("failed"), 3e4);
		return () => clearTimeout(e);
	}, [t]), /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "relative flex h-review-image items-center justify-center overflow-hidden rounded-surface bg-background-secondary-default",
		children: [t === "loading" ? /* @__PURE__ */ (0, $.jsx)("span", {
			role: "status",
			"aria-busy": "true",
			"aria-label": J("manage:reviewEvidence.loadingImage"),
			"data-skeleton": "",
			className: "absolute inset-0 skeleton-sheen"
		}) : null, e && (t === "loading" || t === "ready") ? /* @__PURE__ */ (0, $.jsx)("img", {
			src: e,
			alt: J("manage:reviewEvidence.candidateImageAlt"),
			referrerPolicy: "no-referrer",
			decoding: "async",
			className: V("size-full object-contain", t === "loading" && "invisible"),
			onLoad: () => n("ready"),
			onError: () => n("failed")
		}) : e ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex flex-col items-center gap-2",
			children: [t === "failed" ? /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-body-2-regular text-text-secondary",
				children: J("manage:reviewEvidence.imageNotFound")
			}) : null, /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				"aria-label": t === "failed" ? J("manage:reviewEvidence.retryImage") : void 0,
				onClick: () => n("loading"),
				children: J(t === "failed" ? "manage:shared.retryNow" : "manage:reviewEvidence.viewImage")
			})]
		}) : /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-text-secondary",
			children: J("manage:reviewEvidence.imageNotFound")
		})]
	});
}
function Rt({ asset: e, openItem: n }) {
	let i = e.name || "";
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			onClick: () => n(e.id),
			className: "flex aspect-card-cover w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
			children: [e.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: e.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: J("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(t, { children: J("manage:reviewEvidence.openOriginalNamed", { name: i }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col items-start gap-1",
			children: [/* @__PURE__ */ (0, $.jsx)("b", {
				title: i,
				className: "w-full truncate text-body-medium text-text-primary",
				children: e.code || i || J("manage:reviewEvidence.originalVideo")
			}), /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				leadingIcon: ie,
				onClick: () => n(e.id),
				children: J("manage:reviewEvidence.openOriginal")
			})]
		})]
	});
}
function zt({ kind: e, name: t, works: n, avatar: r, openEntity: i }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("button", {
			type: "button",
			"aria-label": J("manage:reviewEvidence.openCreator", { name: t }),
			onClick: () => i(e, t),
			className: V("relative inline-grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring", _),
			dangerouslySetInnerHTML: { __html: r }
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col items-start",
			children: [/* @__PURE__ */ (0, $.jsx)("button", {
				type: "button",
				onClick: () => i(e, t),
				"data-inline-action": "",
				className: "max-w-full cursor-pointer truncate text-body-medium text-text-primary",
				children: t
			}), n ? /* @__PURE__ */ (0, $.jsx)("small", {
				className: "tabular-nums text-body-2-regular text-text-secondary",
				children: J("manage:reviewEvidence.videoCount", { count: n })
			}) : null]
		})]
	});
}
function Bt({ row: e, openItem: t, openEntity: n, onReveal: a, revealing: o, note: s }) {
	let c = Pt(e.profile_url || ""), l = (e.preview_assets || []).slice(0, 6), u = Math.max(0, Number(e.video_count || e.videos || 0));
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: J("manage:reviewEvidence.pendingPerson", { name: e.babepedia_name || J("manage:reviewEvidence.unlabeled") })
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [c ? /* @__PURE__ */ (0, $.jsx)(i, {
					"data-button-link": "",
					variant: "secondary",
					size: "small",
					trailingIcon: N,
					href: c,
					target: "_blank",
					rel: "noopener noreferrer",
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-external-link-label": "",
						children: J("manage:reviewEvidence.sourceProfile")
					})
				}) : null, /* @__PURE__ */ (0, $.jsx)(r, {
					variant: "secondary",
					size: "small",
					onClick: () => n("creator", e.creator || ""),
					children: J("manage:reviewEvidence.viewAllVideos", { count: u })
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(It, { url: e.preview_url }),
			l.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: J("manage:reviewEvidence.localSamples")
			}), /* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex flex-col gap-1",
				children: l.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
					className: "flex min-w-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						className: "min-w-0",
						onClick: () => t(e.id),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							title: e.name,
							className: "block max-w-full truncate",
							children: e.name
						})
					}), /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						"aria-label": J("manage:reviewEvidence.revealNamed", { name: e.name }),
						...R(o === e.id),
						onClick: () => a(e.id),
						children: J("manage:reviewEvidence.fileLocation")
					})]
				}, e.id))
			})] }) : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular text-text-secondary",
				children: J("manage:reviewEvidence.noLocalSamples")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "error",
				children: s
			}) : null
		]
	});
}
function Vt({ assets: e, picked: n, onPicked: r, locked: i }) {
	let [a, s] = (0, Y.useState)(null), c = new Set(n), l = (t, n) => {
		if (i) return;
		let o = new Set(c);
		if (n && a !== null) {
			let [n, r] = [Math.min(a, t), Math.max(a, t)];
			for (let t = n; t <= r; t++) o.add(e[t].id);
		} else {
			let n = e[t].id;
			o.has(n) ? o.delete(n) : o.add(n);
		}
		s(t), r(e.filter((e) => o.has(e.id)).map((e) => e.id));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)(k, {
			prefix: /* @__PURE__ */ (0, $.jsx)("span", {
				className: "tabular-nums text-body-2-regular text-text-secondary",
				children: J("manage:reviewEvidence.selectedOfTotal", {
					count: c.size,
					total: e.length
				})
			}),
			actions: [{
				label: J("manage:shared.selectAll"),
				disabled: i,
				onPress: () => r(e.map((e) => e.id))
			}, {
				label: J("manage:reviewEvidence.clearSelection"),
				disabled: i,
				onPress: () => r([])
			}]
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			className: "review-asset-grid gap-1.5",
			children: e.map((e, n) => {
				let r = c.has(e.id);
				return /* @__PURE__ */ (0, $.jsxs)("button", {
					type: "button",
					"aria-pressed": r,
					title: e.name,
					onClick: (e) => l(n, e.shiftKey),
					className: V("relative aspect-card-cover cursor-pointer overflow-hidden rounded-surface bg-media-placeholder outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-border-focus-ring", r ? "opacity-100 ring-2 ring-border-button-active ring-inset" : "opacity-50"),
					children: [
						/* @__PURE__ */ (0, $.jsx)("img", {
							src: `/poster?id=${e.id}&c=4`,
							alt: "",
							loading: "lazy",
							className: "size-full object-cover"
						}),
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "absolute top-1 right-1",
							children: /* @__PURE__ */ (0, $.jsx)(o, {
								size: "sm",
								state: {
									isSelected: r,
									isIndeterminate: !1,
									isFocusVisible: !1,
									isDisabled: i,
									isHovered: !1
								}
							})
						}),
						/* @__PURE__ */ (0, $.jsx)(t, { children: J(r ? "manage:reviewEvidence.assetSelected" : "manage:reviewEvidence.assetUnselected", { name: e.name || e.id }) })
					]
				}, e.id);
			})
		})]
	});
}
// src/react/review/review-card.tsx
var Ht = z({
	variant: "filled",
	padding: "none",
	className: "flex flex-col overflow-hidden"
}), Ut = "flex min-h-6 min-w-0 items-center", Wt = 2, Gt = (e) => e === "western_identity" ? "sm:h-review-card-tall" : "sm:h-review-card";
function Kt(t) {
	let { category: n, row: i, choice: o, onChoice: c, selected: l, onSelect: u, locked: d, busy: f, problem: ne, genreTags: re, onDecide: h, handlers: g, queueView: _ = "pending" } = t, v = (0, Y.useRef)(!1), ae = Qe(), x = n === "metadata_fields", S = ee[n] || "", C = String(i.creator || "").trim(), w = !!S && !!C, T = Ue(n, i), E = ze(n, i), D = Ve(n, i), O = Re(i), oe = He(i), k = fe(n, i), A = i.comparison_assets || [], se = i.preview_assets || [], j = b[i.decision || ""], N = A.length > 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [A.slice(0, Wt).map((e) => /* @__PURE__ */ (0, $.jsx)(Rt, {
			asset: e,
			openItem: g.openItem
		}, e.id)), A.length > Wt ? /* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-body-2-regular text-text-secondary",
			children: J("manage:reviewCard.moreComparison", { count: A.length - Wt })
		}) : null]
	}) : w ? /* @__PURE__ */ (0, $.jsx)(zt, {
		kind: S,
		name: C,
		works: Number(i.video_count || i.videos || 0),
		openEntity: g.openEntity,
		avatar: ue(C, i.entity_id ? {
			id: i.entity_id,
			has_image: !!i.has_image,
			image_version: i.image_version,
			avatar_focus: i.avatar_focus
		} : null, null, S)
	}) : i.asset_id ? /* @__PURE__ */ (0, $.jsx)(Rt, {
		openItem: g.openItem,
		asset: {
			id: i.asset_id,
			name: i.asset_name,
			code: i.code,
			preview_url: i.asset_preview_url
		}
	}) : null, F = x ? /* @__PURE__ */ (0, $.jsx)(jt, {
		row: i,
		fieldName: E,
		value: o.candidateKey,
		onChange: (e) => c({
			...o,
			candidateKey: e
		}),
		locked: d
	}) : n === "creator_tags" ? se.length ? /* @__PURE__ */ (0, $.jsx)(Vt, {
		assets: se,
		picked: o.assets,
		locked: d,
		onPicked: (e) => c({
			...o,
			assets: e
		})
	}) : /* @__PURE__ */ (0, $.jsx)(te, {
		size: "compact",
		icon: p,
		title: J("manage:reviewCard.noFramesTitle"),
		children: i.video_count ? J("manage:reviewCard.noFramesBody", { count: i.video_count }) : J("manage:reviewCard.noFramesBodyUncounted")
	}) : n === "fc2_similarity" ? null : n === "western_identity" ? /* @__PURE__ */ (0, $.jsx)(Bt, {
		row: i,
		openItem: g.openItem,
		openEntity: g.openEntity,
		onReveal: g.onReveal,
		revealing: g.revealing,
		note: g.revealNote
	}) : /* @__PURE__ */ (0, $.jsx)(It, { url: i.preview_url }), I = w ? N : E ? /* @__PURE__ */ (0, $.jsxs)("h4", {
		className: V(Ut, "flex-wrap gap-2"),
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			title: E,
			className: "flex max-w-full min-w-0 overflow-hidden rounded-md",
			children: /* @__PURE__ */ (0, $.jsx)(s, {
				variant: "caption",
				color: "neutral",
				children: E
			})
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			title: D,
			className: "min-w-0 wrap-anywhere text-body-medium text-text-primary sm:truncate",
			children: D
		})]
	}) : /* @__PURE__ */ (0, $.jsx)("h4", {
		className: Ut,
		children: /* @__PURE__ */ (0, $.jsx)("span", {
			title: T,
			className: "min-w-0 wrap-anywhere text-body-medium text-text-primary sm:truncate",
			children: T
		})
	}), L = rt(), z = [];
	if (A.length <= 1) {
		if (w) z.push({
			id: "entity",
			label: C,
			icon: P,
			run: () => g.openEntity(S, C)
		});
		else if (i.asset_id) {
			let e = i.asset_id;
			z.push({
				id: "open",
				label: J("catalog:mediaActions.open"),
				icon: ie,
				run: () => g.openItem(e)
			});
		}
	}
	d || (z.push(Be(l, () => u(!1, !l))), _ !== "ignored" && z.push({
		id: "approve",
		label: J("manage:reviewDecision.approve"),
		icon: We,
		disabled: f || !k,
		run: () => h("approved")
	}), z.push(_ === "pending" ? {
		id: "later",
		label: J("manage:reviewDecision.later"),
		icon: W,
		disabled: f,
		run: () => h("skipped")
	} : {
		id: "restore",
		label: J("manage:reviewDecision.moveToPending"),
		icon: de,
		disabled: f,
		run: () => h("restore")
	}), _ !== "ignored" && z.push({
		id: "ignore",
		label: J("manage:shared.ignore"),
		icon: le,
		disabled: f,
		run: () => h("rejected")
	}));
	let B = {
		key: i.item_key,
		operations: z
	};
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": T,
		"data-review-key": i.item_key,
		"data-rectangle-key": i.item_key,
		tabIndex: -1,
		className: V(Ht, Gt(n)),
		onContextMenu: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || L.onContextMenu(e, B);
		},
		onKeyDown: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || L.onKeyDown(e, B);
		},
		children: [
			L.menu,
			/* @__PURE__ */ (0, $.jsxs)("header", {
				className: "flex min-w-0 shrink-0 items-center gap-2 border-b border-separator-border px-5 py-4",
				children: [
					d ? null : /* @__PURE__ */ (0, $.jsx)("span", {
						className: V(Ut, "shrink-0"),
						onPointerDownCapture: (e) => {
							v.current = e.shiftKey;
						},
						onKeyDownCapture: (e) => {
							v.current = e.shiftKey;
						},
						children: /* @__PURE__ */ (0, $.jsx)(a, {
							isSelected: l,
							"aria-label": J("manage:reviewCard.selectItem", { title: T }),
							onChange: (e) => u(v.current, e)
						})
					}),
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "min-w-0 flex-1",
						children: I
					}),
					j ? /* @__PURE__ */ (0, $.jsx)(s, {
						variant: "caption",
						color: "neutral",
						children: j
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "relative mx-5 flex min-w-0 min-h-0 flex-1 flex-col",
				children: /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: ae,
					className: "flex min-w-0 min-h-0 flex-1 flex-col gap-4 py-4 sm:overflow-y-auto",
					children: [
						i.source_name ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: J("manage:reviewCard.sourceSpelling", { name: i.source_name })
						}) : null,
						!w && (i.board || i.assets) ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: J("manage:reviewCard.comparisonFiles", { count: Number(i.video_count || i.assets || 0) })
						}) : null,
						!w && N ? N : null,
						x && (O || i.current_value !== void 0) ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "region",
							"aria-label": J("manage:reviewCard.currentInfo"),
							className: "flex min-w-0 flex-col gap-1 border-b border-separator-border pb-4",
							children: [
								/* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h5", {
										"data-copy-key": "review.card.current_value",
										className: "text-caption-1-medium text-text-secondary",
										children: J("manage:reviewCard.currentValue")
									}), i.current_owner?.startsWith("user:") || i.current_owner?.startsWith("review:") ? /* @__PURE__ */ (0, $.jsx)(s, {
										variant: "caption",
										color: "neutral",
										children: J("manage:reviewCard.manuallyConfirmed")
									}) : null]
								}),
								/* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-body-2-regular text-text-primary wrap-anywhere",
									children: i.current_value === void 0 ? O : i.current_value ? /* @__PURE__ */ (0, $.jsx)(at, {
										value: i.current_value,
										reference: (i.candidates?.find((e) => e.candidate_key === o.candidateKey) || i.candidates?.[0])?.display_value
									}) : J("manage:reviewCard.noMetadata")
								}),
								i.videos === void 0 ? null : /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-caption-1-regular text-text-secondary",
									children: J(i.asset_path ? "manage:reviewCard.matchingFiles" : "manage:reviewCard.sameCodeFiles", { count: Number(i.videos) })
								})
							]
						}) : null,
						oe.length || n === "creator_tags" ? /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: oe.length ? oe.map((e) => /* @__PURE__ */ (0, $.jsx)(s, {
								variant: "caption",
								color: "soft",
								children: e
							}, e)) : /* @__PURE__ */ (0, $.jsx)("small", {
								className: "text-body-2-regular text-text-secondary",
								children: J("manage:reviewCard.noPendingTags")
							})
						}) : null,
						x ? /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, $.jsxs)("h5", {
								className: "text-caption-1-medium text-text-secondary",
								children: [/* @__PURE__ */ (0, $.jsx)("span", {
									"data-copy-key": "review.card.candidate_sources",
									children: J("manage:reviewCard.candidateSources")
								}), ` · ${i.candidates?.length || 0}`]
							}), i.current_value || (i.candidates?.length || 0) > 1 ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-copy-key": i.current_value ? "review.card.compare_current" : "review.card.compare_sources",
								className: "text-caption-1-regular text-text-tertiary",
								children: i.current_value ? J("manage:reviewCard.comparedToCurrent") : J("manage:reviewCard.sourceDifferences")
							}) : null]
						}) : null,
						F,
						/* @__PURE__ */ (0, $.jsx)(Nt, {
							row: i,
							tags: re,
							locked: d,
							toast: g.toast
						}),
						!x && O ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary wrap-anywhere",
							children: O
						}) : null
					]
				})
			}),
			/* @__PURE__ */ (0, $.jsxs)("footer", {
				className: V(m.stack, "shrink-0"),
				children: [
					_ === "ignored" ? null : /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						className: "me-auto",
						disabled: d,
						...R(f),
						onClick: () => h("rejected"),
						children: J("manage:shared.ignore")
					}),
					_ === "pending" ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "secondary",
						size: "small",
						disabled: d,
						...R(f),
						onClick: () => h("skipped"),
						children: J("manage:reviewDecision.later")
					}) : /* @__PURE__ */ (0, $.jsx)(r, {
						variant: _ === "ignored" ? "primary" : "secondary",
						size: "small",
						disabled: d,
						...R(f),
						onClick: () => h("restore"),
						children: J("manage:reviewDecision.moveToPending")
					}),
					_ === "ignored" ? null : k ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "primary",
						size: "small",
						disabled: d,
						...R(f),
						onClick: () => h("approved"),
						children: J("manage:reviewDecision.approve")
					}) : /* @__PURE__ */ (0, $.jsxs)(M, { children: [/* @__PURE__ */ (0, $.jsx)(e, { children: /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "primary",
						size: "small",
						"aria-disabled": !0,
						disabled: d,
						children: J("manage:reviewCard.cannotApprove")
					}) }), /* @__PURE__ */ (0, $.jsx)(ce, {
						size: "md",
						children: J("manage:reviewCard.cannotApproveHint")
					})] }),
					ne ? /* @__PURE__ */ (0, $.jsx)(y, {
						tone: "error",
						className: "w-full",
						children: ne
					}) : null
				]
			})
		]
	});
}
// src/react/review/review-page.tsx
var qt = "flex cursor-pointer items-center justify-between gap-2";
function Jt(e) {
	let t = Ze("review").keys.filter(Ce), [n, i] = (0, Y.useState)(() => matchMedia("(max-width:900px)").matches);
	(0, Y.useEffect)(() => {
		let e = matchMedia("(max-width:900px)"), t = () => i(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let { route: a, openItem: o, openEntity: s, revealSource: c, toast: l, readOnly: d, readOnlyMessage: ee, writerUrl: p } = e, [m, re] = (0, Y.useState)(Ce(e.category) ? e.category : u), [h, g] = (0, Y.useState)(() => Ie(e.queue)), [_, v] = (0, Y.useState)("candidates"), [ie, b] = (0, Y.useState)(""), [w, T] = (0, Y.useState)(""), [E, D] = (0, Y.useState)(1), [O, oe] = (0, Y.useState)(20), [k, A] = (0, Y.useState)(/* @__PURE__ */ new Set()), j = $e(() => A(/* @__PURE__ */ new Set()));
	(0, Y.useEffect)(() => {
		k.size && ye();
	}, [k]);
	let [ce, M] = (0, Y.useState)(/* @__PURE__ */ new Map()), [N, P] = (0, Y.useState)(/* @__PURE__ */ new Map()), [le, F] = (0, Y.useState)(""), I = (0, Y.useRef)(null), [L, ue] = (0, Y.useState)(0), [de, R] = (0, Y.useState)(""), z = (0, Y.useRef)(!0);
	(0, Y.useEffect)(() => () => {
		z.current = !1;
	}, []);
	let B = et({
		queryKey: x,
		queryFn: ({ signal: e }) => be(e)
	}), pe = B.data || {
		sections: {},
		counts: {},
		queues: {
			later: {
				sections: {},
				counts: {}
			},
			ignored: {
				sections: {},
				counts: {}
			}
		}
	}, me = Fe(pe, h), V = B.data ? Object.fromEntries(C.map((e) => [e, ae.reduce((t, n) => t + Number(Fe(pe, e).counts[n] || 0), 0)])) : void 0, U = me.sections[m] || [], W = m === "metadata_fields", G = d;
	(0, Y.useEffect)(() => {
		let e = new Set(U.map((e) => e.item_key));
		A((t) => {
			let n = [...t].filter((t) => e.has(t));
			return n.length === t.size ? t : new Set(n);
		}), M((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		}), P((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		});
	}, [U]);
	let [we, De] = (0, Y.useState)(""), ke = (0, Y.useMemo)(() => {
		let e = we.toLocaleLowerCase();
		return e ? U.filter((t) => Object.values(t).some((t) => typeof t == "string" && t.toLocaleLowerCase().includes(e))) : U;
	}, [U, we]), Ae = (0, Y.useMemo)(() => W ? Se(ke, "field") : [], [ke, W]), je = Ae.some((e) => e.key === w) ? w : "", K = (0, Y.useMemo)(() => W ? xe(ke, "field", je) : ke, [
		ke,
		W,
		je
	]), Me = (0, Y.useMemo)(() => Pe(K, W), [K, W]), q = Me.some(([e]) => e === _) ? _ : "candidates", Ne = (0, Y.useMemo)(() => Se(K, q), [K, q]), Re = Ne.some((e) => e.key === ie) ? ie : "", ze = (0, Y.useMemo)(() => xe(K, q, Re), [
		K,
		q,
		Re
	]), Be = (0, Y.useMemo)(() => Le(ze, E, O), [
		ze,
		E,
		O
	]), Ve = Be.rows.map((e) => e.item_key), He = new Set(Ve), Ue = Ne.map((e) => ({
		...e,
		rows: e.rows.filter((e) => He.has(e.item_key))
	})).filter((e) => e.rows.length), We = (0, Y.useRef)(null), Ke = (0, Y.useRef)(null), qe = tt(G ? void 0 : (e, t) => A((n) => /* @__PURE__ */ new Set([...t ? n : [], ...e])), {
		selecting: j,
		items: "[data-review-key]",
		start: ".review-grid"
	});
	(0, Y.useLayoutEffect)(() => {
		let e = Ke.current;
		if (!e || e.card.isConnected || (Ke.current = null, document.activeElement !== document.body)) return;
		let t = [...We.current?.querySelectorAll("[data-review-key]") ?? []];
		(e.following.map((e) => t.find((t) => t.dataset.reviewKey === e)).find(Boolean) ?? t[0] ?? We.current)?.focus();
	});
	let Qe = (e) => ce.get(e.item_key) || ve(e), nt = (0, Y.useMemo)(() => U.filter((e) => k.has(e.item_key)), [U, k]), rt = (e) => {
		let t = new Set(e);
		A((e) => new Set([...e].filter((e) => !t.has(e)))), M((e) => new Map([...e].filter(([e]) => !t.has(e)))), P((e) => new Map([...e].filter(([e]) => !t.has(e))));
	}, at = (e, t) => P((n) => new Map(n).set(e, t)), ot = () => {
		Ke.current = null, v("candidates"), b(""), T(""), D(1), A(/* @__PURE__ */ new Set()), M(/* @__PURE__ */ new Map()), P(/* @__PURE__ */ new Map()), F(""), I.current = null;
	}, st = (e) => {
		re(e), ot(), a({
			category: e === "metadata_fields" ? "" : e,
			queue: h === "pending" ? "" : h
		});
	}, ct = (e) => {
		g(e), ot(), a({
			category: m === "metadata_fields" ? "" : m,
			queue: e === "pending" ? "" : e
		});
	}, X = Xe({
		mutationFn: ({ row: e, status: t, category: n }) => Ye(ge(n, he(n, e), t, Qe(e))),
		onSuccess: (e, { row: t, status: n, category: r }) => {
			if (!e.ok) {
				at(t.item_key, e.error || J("manage:reviewPage.decisionRejected"));
				return;
			}
			let i = document.activeElement?.closest("[data-review-key]");
			if (i?.dataset.reviewKey === t.item_key && We.current?.contains(i)) {
				let e = [...We.current.querySelectorAll("[data-review-key]")], t = e.indexOf(i), n = [...e.slice(t + 1), ...e.slice(0, t).reverse()].map((e) => e.dataset.reviewKey);
				Ke.current = {
					card: i,
					following: n
				};
			}
			Je(r, [t.item_key], n), rt([t.item_key]), l(_e(n));
		},
		onError: (e, { row: t }) => at(t.item_key, H(e))
	}), Z = Xe({
		mutationFn: async ({ status: e, category: t, rows: n }) => {
			let r = [], i = [];
			for (let [a, o] of n.entries()) {
				if (!z.current) break;
				F(J("manage:reviewPage.processingProgress", {
					current: a,
					total: n.length
				}));
				try {
					let n = await Ye(ge(t, he(t, o), e, Qe(o)));
					if (!n.ok) throw Error(n.error || J("manage:reviewPage.itemNotAccepted"));
					r.push(o.item_key);
				} catch (e) {
					i.push([o.item_key, H(e)]);
				}
			}
			return {
				status: e,
				category: t,
				done: r,
				failures: i
			};
		},
		onSuccess: ({ status: e, category: t, done: n, failures: r }) => {
			Je(t, n, e), rt(n), r.forEach(([e, t]) => at(e, t)), F("");
		},
		onError: (e) => {
			F(H(e));
		}
	}), lt = {
		receipt: l,
		failure: (e) => F(H(e))
	}, ut = {
		ignored: "rejected",
		later: "skipped"
	}, dt = (e, t) => {
		let n = {
			done: [],
			failures: []
		};
		return {
			key: e,
			label: t,
			reversal: e === "approved" ? "irreversible" : "undo",
			danger: !1,
			confirm: (n) => {
				if (e === "approved" && W && n.some((e) => !Qe(e).candidateKey)) throw Error(J("manage:reviewPage.chooseSourceFirst"));
				return F(""), {
					title: t,
					body: J(`manage:reviewPage.confirm.${e}`, { count: n.length })
				};
			},
			run: async (t) => {
				n = await Z.mutateAsync({
					status: e,
					category: m,
					rows: [...t]
				});
				let { done: r } = n;
				if (e === "approved") return;
				let i = m, a = t.filter((e) => r.includes(e.item_key)), o = e === "restore" ? ut[h] : "restore";
				return async () => {
					for (let e of a) await Ye(ge(i, he(i, e), o, Qe(e)));
					await Oe.invalidateQueries({ queryKey: x });
				};
			},
			receipt: () => J({
				approved: "manage:reviewPage.approvedCount",
				rejected: "manage:reviewPage.ignoredCount",
				skipped: "manage:reviewPage.laterCount",
				restore: "manage:reviewPage.pendingCount"
			}[e], { count: n.done.length }) + (n.failures.length ? J("manage:reviewPage.notCompletedSuffix", { count: n.failures.length }) : "")
		};
	}, ft = nt.every((e) => fe(m, e)), Q = [
		...h === "ignored" ? [] : [dt("rejected", J("manage:reviewToolbar.ignoreSelected"))],
		h === "pending" ? dt("skipped", J("manage:reviewToolbar.laterSelected")) : dt("restore", J("manage:reviewToolbar.restoreSelected")),
		...h === "ignored" ? [] : [dt("approved", J("manage:reviewToolbar.approveSelected"))]
	].map((e) => ({
		action: e,
		items: nt,
		host: lt,
		variant: e.key === "approved" || h === "ignored" && e.key === "restore" ? "primary" : void 0,
		disabled: Z.isPending || X.isPending || e.key === "approved" && !ft
	})), pt = (e) => {
		M((t) => {
			let n = new Map(t);
			for (let t of nt) {
				let r = t.candidates?.find((t) => t.source === e);
				r && n.set(t.item_key, {
					...Qe(t),
					candidateKey: r.candidate_key
				});
			}
			return n;
		}), F(J("manage:reviewPage.sourceChosen", { source: e }));
	}, mt = async (e) => {
		if (L) return;
		ue(e), R("");
		let t = await c(e);
		z.current && (ue(0), R(t));
	}, ht = Ee(pe.mirror, ee), gt = pe.genre_tags || [], _t = {
		openItem: o,
		openEntity: s,
		onReveal: mt,
		revealing: L,
		revealNote: de,
		toast: l
	};
	return /* @__PURE__ */ (0, $.jsx)(it, { children: /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-5 pb-10",
		children: [
			G ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "warning",
				title: J("manage:reviewPage.readOnly"),
				extra: p ? /* @__PURE__ */ (0, $.jsx)("p", {
					className: "text-body-2-regular",
					children: /* @__PURE__ */ (0, $.jsx)(ne, {
						href: p,
						children: J("manage:reviewPage.goToPrimary")
					})
				}) : void 0,
				children: ht
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(Dt, { tags: gt }),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-5 review-split:flex-row review-split:items-start review-split:gap-6",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					"data-section-nav": !0,
					className: "w-full min-w-0 review-split:sticky review-split:top-topbar review-split:w-review-tabs review-split:shrink-0",
					children: [/* @__PURE__ */ (0, $.jsx)("h2", {
						id: "reviewcategories",
						"data-copy-key": "manage.reviewPage.categories",
						children: J("manage:reviewPage.categories")
					}), /* @__PURE__ */ (0, $.jsx)(se, {
						group: "review",
						label: J("manage:reviewPage.categories"),
						value: m,
						onChange: st,
						orientation: n ? "horizontal" : "vertical",
						panelPrefix: "review",
						sectionItems: !0,
						className: "",
						itemClassName: qt,
						disabled: X.isPending || Z.isPending,
						tabs: ae.map((e) => {
							let t = Number(me.counts[e] || 0);
							return {
								value: e,
								label: S[e],
								badge: t ? /* @__PURE__ */ (0, $.jsx)("span", {
									className: "tabular-nums text-caption-1-medium text-text-secondary",
									children: t.toLocaleString()
								}) : null
							};
						})
					})]
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: We,
					role: "tabpanel",
					id: `review-panel-${m}`,
					"aria-labelledby": `review-tab-${m}`,
					tabIndex: -1,
					className: "flex min-w-0 flex-1 flex-col gap-5",
					children: [
						/* @__PURE__ */ (0, $.jsx)(Ct, {
							search: we,
							onSearch: (e) => {
								De(e), b(""), D(1);
							},
							queueView: h,
							queueCounts: V,
							onQueueChange: ct,
							locked: G,
							fields: Ae,
							fieldFilter: je,
							onFieldFilter: (e) => {
								T(e), b(""), D(1);
							},
							groupOptions: Me,
							groupBy: q,
							onGroupBy: (e) => {
								v(e), b(""), D(1);
							},
							groups: Ne,
							filter: Re,
							onFilter: (e) => {
								b(e), D(1);
							},
							pageKeys: Ve,
							allKeys: ze.map((e) => e.item_key),
							selected: k,
							onSelected: A,
							selectedRows: nt,
							metadata: W,
							busy: Z.isPending || X.isPending,
							feedback: le,
							onUnifySource: pt,
							actions: Q
						}),
						Be.rows.length ? /* @__PURE__ */ (0, $.jsx)("div", {
							"data-rectangle-gutter": "",
							...qe,
							className: "flex flex-col gap-5",
							children: Ue.map((e) => /* @__PURE__ */ (0, $.jsxs)("section", {
								"data-rectangle-gap": "",
								className: "flex flex-col gap-3",
								children: [Ue.length > 1 || q !== "candidates" ? /* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h3", {
										className: "text-body-medium text-text-primary",
										children: `${e.title} · ${e.rows.length}`
									}), G ? null : /* @__PURE__ */ (0, $.jsx)(r, {
										variant: "ghost",
										size: "small",
										onClick: () => {
											let t = e.rows.map((e) => e.item_key), n = t.every((e) => k.has(e)), r = new Set(k);
											for (let e of t) n ? r.delete(e) : r.add(e);
											A(r);
										},
										children: e.rows.every((e) => k.has(e.item_key)) ? J("manage:reviewPage.clearGroup") : J("manage:reviewPage.selectGroup")
									})]
								}) : null, /* @__PURE__ */ (0, $.jsx)("div", {
									className: "review-grid gap-5",
									children: e.rows.map((e) => /* @__PURE__ */ (0, $.jsx)(Kt, {
										category: m,
										row: e,
										queueView: h,
										choice: Qe(e),
										onChoice: (t) => M((n) => new Map(n).set(e.item_key, t)),
										selected: k.has(e.item_key),
										onSelect: (t, n) => A((r) => {
											let i = new Set(r);
											return I.current = Ge(i, Ve, I.current, e.item_key, t, n), i;
										}),
										locked: G,
										busy: Z.isPending || X.isPending && X.variables?.row.item_key === e.item_key,
										problem: N.get(e.item_key) || "",
										genreTags: gt,
										onDecide: (t) => {
											X.isPending || Z.isPending || (P((t) => new Map([...t].filter(([t]) => t !== e.item_key))), X.mutate({
												row: e,
												status: t,
												category: m
											}));
										},
										handlers: _t
									}, e.item_key))
								})]
							}, e.key))
						}) : B.isError && !B.data ? /* @__PURE__ */ (0, $.jsx)(y, {
							tone: "error",
							title: J("manage:reviewPage.queueLoadFailed"),
							action: /* @__PURE__ */ (0, $.jsx)(r, {
								variant: "secondary",
								size: "small",
								disabled: B.isFetching,
								onClick: () => void B.refetch(),
								children: J("manage:shared.retryNow")
							}),
							children: H(B.error)
						}) : /* @__PURE__ */ (0, $.jsx)(te, {
							icon: Te,
							title: J({
								pending: "manage:reviewPage.emptyPending",
								later: "manage:reviewPage.emptyLater",
								ignored: "manage:reviewPage.emptyIgnored"
							}[h]),
							actions: ae.some((e) => e !== m && Number(me.counts[e] || 0) > 0) ? /* @__PURE__ */ (0, $.jsx)(r, {
								size: "small",
								onClick: () => {
									let e = t.find((e) => e !== m && Number(me.counts[e] || 0) > 0);
									e && st(e);
								},
								children: J("manage:reviewPage.viewOtherCategories")
							}) : void 0,
							children: J(h === "pending" ? "manage:reviewPage.switchCategoryHint" : h === "later" ? "manage:reviewPage.laterKeptHint" : "manage:reviewPage.ignoredKeptHint")
						}),
						ze.length ? /* @__PURE__ */ (0, $.jsx)(f, {
							label: J("manage:reviewPage.footerLabel"),
							total: ze.length,
							pagination: {
								pageIndex: Be.page - 1,
								pageSize: O
							},
							onChange: (e) => {
								D(e.pageIndex + 1), oe(e.pageSize);
							}
						}) : null,
						W && h === "pending" ? /* @__PURE__ */ (0, $.jsx)(St, {
							locked: G,
							openItem: o,
							toast: l
						}) : null
					]
				})]
			})
		]
	}) });
}
export { Jt as ReviewPage };

//# debugId=260f0287-08b2-48bf-a228-bd2c1cfb586c