(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "5961b069-c4e1-4ad1-8436-4387d5ab1206", e._sentryDebugIdIdentifier = "sentry-dbid-5961b069-c4e1-4ad1-8436-4387d5ab1206");
	} catch {}
})();
import { $76d00c5a4edb230a$export$76ccd210b9029917 as e, $76d00c5a4edb230a$export$816b5d811295e6bc as t, $76d00c5a4edb230a$export$b59bdbef9ce70de2 as n, $76d00c5a4edb230a$export$f6f0c3fe4ec306ea as r, $76d00c5a4edb230a$export$f850895b287ef28e as i, $ea3928288112382f$export$439d29a4e110a164 as a, $l as o, ActionSpinner as s, Button as c, ButtonLink as l, Bx as u, COLUMN_SORT as d, Checkbox as f, ChevronSortDown as p, Chip as m, CollapseChevron as h, CollapseRegion as g, ColumnFilterAvatar as _, ColumnFilterChips as v, Ct as y, DataTableFooter as b, DataTableFrame as ee, DataTableSort as x, DeleteIcon as S, EmptyFocusButton as C, EmptyState as te, ErrorText as ne, ExternalLink as w, FEEDS_KEY as re, FEED_SOURCE_CARD as T, FEED_SOURCE_COLUMNS as ie, FEED_SOURCE_COLUMN_LABELS as E, FEED_SOURCE_FOOTER as D, FEED_SOURCE_TABLE as O, FOLLOW_CHECK_KEY as k, FOLLOW_CHECK_TASK as ae, FOLLOW_CREDENTIALS_KEY$1 as A, FOLLOW_MANAGE_KEY as j, FOLLOW_MANAGE_NAV as M, FOLLOW_RESOLVE_KEY as N, FieldLabel as P, FollowSearch as oe, Gg as se, Help as F, IndexSearch as ce, Input as I, LAYOUTS as le, LEGACY_AVATAR_IMG as L, LR as ue, LinkButton as de, ModalFrame as fe, ModalHeader as R, Note as z, OV as pe, P7 as me, QueryErrorNote as B, Rt as V, SORT_DEFAULT_DIR as H, SORT_OPTIONS as he, STAT_STRIP_SIX as ge, Select as _e, SelectItem as ve, SelectItemsIcon as U, SelectionDock as ye, SelectionPopover as be, SiteIcon as W, SiteLabel as xe, SortDirectionIcon as Se, SortableBoardTabs as Ce, StatButton as we, Switch as Te, Table as Ee, TableColumnControls as De, TableColumnResizer as Oe, TableSelectionHeader as ke, TableToolbar as G, TaskProgress as Ae, Un as je, Wt as K, Xf as Me, Xl as Ne, __toESM as Pe, activityKind as Fe, addAlias as Ie, addSource as Le, apiGet as Re, authorGroups as ze, authorName as Be, avatarInner as Ve, busyProps as q, cardClass as He, checkEvidenceGap as Ue, checkFailures as We, checkFeeds as Ge, checkReceipt as Ke, checkSummary as qe, checkedText as Je, clickedBlank as Ye, codedText as Xe, columnOrderingFeature as Ze, columnVisibilityFeature as Qe, confirmModal as $e, createColumnHelper as et, createPaginatedRowModel as tt, createSortedRowModel as J, credentialDone as nt, cx as rt, dZ as it, dropSources as at, du as ot, enterPageSelection as st, errorHeadline as ct, errorMessage as Y, exitPageSelection as lt, feedIntervalText as ut, feedSourcesSkeleton as dt, fetchCheckJob as ft, fetchCredentials as pt, fetchFeeds as mt, fetchFollow as ht, fetchResolveJob as gt, fetchSuggestions as _t, flexRender as vt, followFeedPages as yt, followListSurfaceSkeleton as bt, groupByAuthor as xt, isBroken as St, isLayout as Ct, jf as wt, jobText as Tt, joinList as Et, keepSelected as Dt, localTime as Ot, lookupFeedActor as kt, mapLimit as At, markAllPending as jt, pageSizeOf as Mt, pageWindow as Nt, patchSource as Pt, queryClient as Ft, quoted as It, radioGroupKeys as Lt, radioKey as Rt, reloadFollowManage as zt, removeAlias as Bt, removeFeed as Vt, removeSource as Ht, renameAliasGroup as Ut, require_jsx_runtime as Wt, require_react as Gt, resolveFollowSort as Kt, rowPaginationFeature as qt, rowSelectionFeature as Jt, rowSelectionOperation as Yt, rowSortingFeature as Xt, runBulkAction as Zt, selectionState as Qt, serverLabel as $t, setFeedEnabled as en, setSourceEnabled as tn, sortLabel as nn, startCheck as rn, startResolve as an, statHostClass as on, statSkeletonHtml as sn, statusText as cn, suggestFeedActors as ln, t as X, tableFeatures as un, tableRows as dn, th as fn, toggleGroup as pn, unmarkItems as mn, useAction as hn, useBackgroundJob as gn, useMutation as _n, usePageSelection as vn, useQuery as yn, useRectangleSelection as bn, useRememberedPageSize as xn, useRememberedPagination as Sn, useRowWorkContext as Cn, useTable as wn, useTableFilters as Tn, useTablePreferences as En, useTableSelection as Dn, useWorkContextMenu as On, utcDate as kn, zH as An } from "./peach-app.js";
import { Page as jn } from "./peach-app.page-QAncjzM1.js";
import { AuthorAvatar as Mn, ErrorLine as Nn, FeedPageAlias as Pn, SourceIcon as Fn, SourceLink as In, StatusBadge as Ln } from "./peach-app.source-view-Cxwe9GbI.js";
import { StatusCount as Rn } from "./peach-app.status-count-yvlPnLnE.js";
import { SnapshotStat as zn } from "./peach-app.snapshot-stat-DUcHhH00.js";
// src/react/follow-manage/search-results.tsx
var Z = /* @__PURE__ */ Pe(Gt(), 1), Q = Wt(), Bn = un({ rowSelectionFeature: Jt }), Vn = et(), Hn = Vn.columns([
	Vn.display({
		id: "select",
		cell: ({ row: e }) => /* @__PURE__ */ (0, Q.jsx)(f, {
			"data-table-selection": "",
			slot: null,
			"aria-label": X("follow:shared.selectNamed", { name: `${e.original.providerLabel} · ${e.original.selectionName ?? e.original.name}` }),
			isSelected: e.getIsSelected(),
			isDisabled: !e.getCanSelect(),
			onChange: (t) => e.toggleSelected(t)
		})
	}),
	Vn.display({
		id: "name",
		header: () => X("follow:searchResults.name"),
		cell: ({ row: { original: e } }) => /* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "flex min-w-0 items-center gap-2",
			children: [/* @__PURE__ */ (0, Q.jsx)(_, {
				size: "medium",
				person: {
					...e.portrait,
					name: e.name,
					source_avatar_url: e.avatar ?? void 0
				}
			}), /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-0.5",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					className: "text-body-medium wrap-anywhere text-text-primary",
					children: e.name
				}), e.details ? /* @__PURE__ */ (0, Q.jsx)("div", {
					className: "text-caption-1-regular wrap-anywhere text-text-secondary",
					children: e.details
				}) : null]
			})]
		})
	}),
	Vn.display({
		id: "provider",
		header: () => X("follow:searchResults.source"),
		cell: ({ row: { original: e } }) => /* @__PURE__ */ (0, Q.jsxs)("span", {
			className: "inline-flex items-center gap-1.5 whitespace-nowrap",
			children: [e.provider === "javdb" || e.provider === "dmm" ? /* @__PURE__ */ (0, Q.jsx)(W, { site: e.provider }) : /* @__PURE__ */ (0, Q.jsx)(Fn, { provider: e.provider }), e.providerLabel]
		})
	}),
	Vn.display({
		id: "address",
		header: () => X("follow:searchResults.address"),
		cell: ({ row: { original: { url: e } } }) => /* @__PURE__ */ (0, Q.jsx)(de, {
			href: e,
			target: "_blank",
			rel: "noopener noreferrer",
			size: "small",
			trailingIcon: K,
			title: e,
			"aria-label": e,
			className: "min-w-0 justify-start [&>span]:min-w-0",
			children: /* @__PURE__ */ (0, Q.jsx)("span", {
				"data-middle-truncate": "",
				"data-external-link-label": "",
				className: "block truncate",
				children: e.replace(/^https?:\/\//, "")
			})
		})
	})
]);
function Un({ label: a, items: o, onPick: s }) {
	let [c, l] = (0, Z.useState)(""), u = c.trim().normalize("NFKC").toLocaleLowerCase(), d = u ? o.filter((e) => [
		e.name,
		e.selectionName,
		e.providerLabel,
		e.url
	].join(" ").normalize("NFKC").toLocaleLowerCase().includes(u)) : o, f = Object.fromEntries(o.filter((e) => e.picked).map((e) => [e.id, !0])), p = wn({
		features: Bn,
		data: d,
		columns: Hn,
		getRowId: (e) => e.id,
		state: { rowSelection: f },
		enableRowSelection: (e) => e.original.selectable !== !1,
		onRowSelectionChange: (e) => {
			let t = typeof e == "function" ? e(f) : e;
			for (let e of d) {
				let n = !!t[e.id];
				e.selectable !== !1 && n !== !!f[e.id] && s?.(e.id, n);
			}
		}
	}), m = d.some((e) => e.selectable !== !1);
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-table-surface": "",
		children: [/* @__PURE__ */ (0, Q.jsx)(G, {
			responsive: !0,
			label: X("shell:dataTable.toolbar", { label: a }),
			heading: a,
			search: /* @__PURE__ */ (0, Q.jsx)(ce, {
				fullWidth: !0,
				label: X("shell:dataTable.searchIn", { label: a }),
				value: c,
				onQuery: l
			}),
			children: null
		}), /* @__PURE__ */ (0, Q.jsx)(ee, {
			follow: !0,
			onRowClick: s ? (e) => p.getRow(e).toggleSelected() : void 0,
			onRectangle: s && m ? (e, t) => p.setRowSelection({
				...t ? f : {},
				...Object.fromEntries(e.map((e) => [e, !0]))
			}) : void 0,
			children: /* @__PURE__ */ (0, Q.jsxs)(Ee, {
				"aria-label": a,
				className: "min-w-144 table-fixed",
				children: [/* @__PURE__ */ (0, Q.jsx)(i, { children: p.getHeaderGroups()[0].headers.filter((e) => s || e.id !== "select").map((e) => /* @__PURE__ */ (0, Q.jsx)(t, {
					id: e.id,
					isRowHeader: e.id === "name",
					className: e.id === "select" ? "w-12" : e.id === "provider" ? "w-36" : e.id === "address" ? "w-52" : void 0,
					children: e.id === "select" ? /* @__PURE__ */ (0, Q.jsx)(ke, {
						table: p,
						label: X("shell:dataTable.selectAll", { label: a }),
						disabled: !m
					}) : /* @__PURE__ */ (0, Q.jsx)("span", {
						className: "text-body-2-medium",
						children: vt(e.column.columnDef.header, e.getContext())
					})
				}, e.id)) }), /* @__PURE__ */ (0, Q.jsx)(e, {
					renderEmptyState: () => X("shell:dataTable.noMatch"),
					children: p.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsx)(n, {
						id: e.id,
						"data-board-selected": e.getIsSelected() || void 0,
						"data-rectangle-disabled": !e.getCanSelect() || void 0,
						children: e.getAllCells().filter((e) => s || e.column.id !== "select").map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: vt(e.column.columnDef.cell, e.getContext()) }, e.id))
					}, e.id))
				})]
			})
		})]
	});
}
// src/react/follow-manage/add-source.tsx
var Wn = X("follow:addCreatorSource.placeholder"), Gn = X("follow:addCreatorSource.title"), Kn = X("follow:addCreatorSource.searchingByName"), qn = X("follow:addCreatorSource.recognizing"), Jn = X("follow:addCreatorSource.noSourceFound"), Yn = "/settings/subscriptions", Xn = (e, t) => `${e}:${t.url}`;
async function Zn(e, t) {
	let { groups: n } = await _t(e, t);
	return n.flatMap((e) => e.items.map((t) => ({
		value: t.value,
		matched: $t(t.matched_code ?? "", t.matched || ""),
		n: t.n,
		group: $t(e.label_code ?? "", e.label),
		portrait: e.kind === "tag" ? void 0 : { source_avatar_url: t.avatar_url ?? void 0 }
	})));
}
function Qn({ credentials: e, hidden: t, onHidden: n }) {
	let r = (e.providers || []).filter((e) => e.followable), i = r.filter((e) => !t.has(e.provider)).length, a = i === r.length ? X("follow:addCreatorSource.allSources") : X("follow:addCreatorSource.shownSources", {
		shown: i,
		count: r.length
	});
	return /* @__PURE__ */ (0, Q.jsx)(be, {
		label: X("follow:addCreatorSource.sourceFilter"),
		triggerLabel: a,
		leadingIcon: o,
		empty: X("follow:addCreatorSource.noSources"),
		items: r.map((e) => ({
			id: e.provider,
			selected: !t.has(e.provider),
			label: /* @__PURE__ */ (0, Q.jsxs)("span", {
				className: "flex min-w-0 items-center gap-1.5",
				children: [/* @__PURE__ */ (0, Q.jsx)(Fn, { provider: e.provider }), e.provider_label]
			})
		})),
		onChange: (e, r) => {
			let i = new Set(t);
			r ? i.delete(e) : i.add(e), n(i);
		},
		actions: [
			{
				label: X("follow:shared.selectAll"),
				disabled: !r.length,
				onPress: () => n(/* @__PURE__ */ new Set())
			},
			{
				label: X("follow:shared.selectNone"),
				disabled: !r.length,
				onPress: () => n(new Set(r.map((e) => e.provider)))
			},
			{
				label: X("follow:addCreatorSource.credentialSettings"),
				href: Yn
			}
		]
	});
}
function $n({ row: e, at: t, hidden: n, unpicked: r, onPick: i }) {
	if (e.kind === "error") return /* @__PURE__ */ (0, Q.jsx)(z, {
		tone: "error",
		title: e.line,
		children: Tt(e, "error") || X("follow:addCreatorSource.searchFailed")
	});
	let a = (e.candidates || []).filter((e) => !n.has(e.provider)), o = (e.external_searches || []).filter((e) => !n.has(e.provider)), s = Object.entries(e.failures || {}), c = s.filter(([e]) => !n.has(e) && !o.some((t) => t.provider === e)), l = e.candidates?.length || e.external_searches?.length || s.length, u = (t, n) => $t(e.failure_codes?.[t]?.code ?? "", n, e.failure_codes?.[t]?.params);
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [
			/* @__PURE__ */ (0, Q.jsx)("b", {
				hidden: a.length > 0,
				className: "text-body-medium text-text-primary",
				children: e.line
			}),
			a.length ? /* @__PURE__ */ (0, Q.jsx)(Un, {
				label: e.line,
				items: a.map((e) => {
					let n = Xn(t, e);
					return {
						id: n,
						name: Xe(e, "label"),
						provider: e.provider,
						providerLabel: e.provider_label,
						url: e.url,
						avatar: e.avatar_url,
						selectable: !e.known,
						picked: !e.known && !r.has(n),
						details: e.known ? X("follow:addCreatorSource.alreadyFollowing") : Xe(e, "evidence")
					};
				}),
				onPick: i
			}) : null,
			!a.length && !o.length && !c.length ? /* @__PURE__ */ (0, Q.jsx)(F, { children: l ? X("follow:searchResults.hiddenByFilter") : Jn }) : null,
			o.map((t) => {
				let n = e.failures?.[t.provider];
				return /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, Q.jsx)(F, { children: n ? u(t.provider, n) : Xe(t, "evidence") }), /* @__PURE__ */ (0, Q.jsx)(w, {
						href: t.url,
						children: X("follow:shared.labeled", {
							label: Xe(t, "label"),
							value: t.query
						})
					})]
				}, t.url);
			}),
			c.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(F, { children: X("follow:shared.labeled", {
				label: e,
				value: u(e, t)
			}) }, e))
		]
	});
}
function er({ data: e, credentials: t, readOnly: n, toast: r }) {
	let [i, a] = (0, Z.useState)(""), [o, s] = (0, Z.useState)(""), [l, u] = (0, Z.useState)(/* @__PURE__ */ new Set()), [d, f] = (0, Z.useState)(/* @__PURE__ */ new Set()), [p, m] = (0, Z.useState)(""), [h, g] = (0, Z.useState)(0), { job: _, running: v, outcome: y, start: b, dismiss: ee } = gn({
		queryKey: N,
		queryFn: ({ signal: e }) => gt(e),
		start: (e) => an([e]),
		onStarted: () => f(/* @__PURE__ */ new Set()),
		onError: (e) => m(Y(e)),
		onFinish: (e) => {
			e.status === "failed" && m(Tt(e, "error") || X("follow:addCreatorSource.searchFailed"));
		}
	}), x = (e) => {
		n || v || b.isPending || (m(""), s(e), a(e), b.mutate(e));
	}, S = y?.results || [], C = S.flatMap((e, t) => (e.candidates || []).filter((e) => !e.known && !l.has(e.provider)).map((e) => ({
		candidate: e,
		key: Xn(t, e)
	})).filter((e) => !d.has(e.key))), te = _n({
		mutationFn: async (e) => {
			let t = [], n = [];
			g(0);
			for (let r of e) {
				try {
					let e = await Le(r.candidate);
					n.push(e.source);
				} catch (e) {
					t.push(X("follow:shared.labeled", {
						label: r.candidate.label,
						value: Y(e)
					}));
				}
				g((e) => e + 1);
			}
			if (n.length) try {
				await rn(n);
			} catch (e) {
				t.push(Y(e));
			}
			return {
				failures: t,
				sources: n
			};
		},
		onSuccess: (e) => {
			zt(), e.failures.length ? m(Et(e.failures)) : (m(""), ee(), r(X("follow:addCreatorSource.sourcesAdded", { count: e.sources.length })));
		},
		onError: (e) => m(Y(e))
	}), ne = e.suggestions || [], w = !o.includes("/");
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		"aria-label": Gn,
		className: He({
			padding: "none",
			className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [
			/* @__PURE__ */ (0, Q.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: Gn
			}),
			/* @__PURE__ */ (0, Q.jsx)(oe, {
				label: X("follow:addCreatorSource.inputLabel"),
				placeholder: Wn,
				suggestionsLabel: X("follow:addCreatorSource.suggestions"),
				value: i,
				setValue: a,
				search: x,
				kind: "creator",
				suggest: Zn,
				readOnly: n,
				busy: v || b.isPending,
				actions: /* @__PURE__ */ (0, Q.jsx)(Qn, {
					credentials: t,
					hidden: l,
					onHidden: u
				})
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-3 empty:hidden",
				children: [v || b.isPending ? /* @__PURE__ */ (0, Q.jsx)(Ae, {
					embedded: !0,
					kind: Fe("follow-resolve"),
					label: Tt(_) || (_?.total ? X("follow:addCreatorSource.searchProgress", {
						checked: _.checked || 0,
						count: _.total
					}) : w ? Kn : qn),
					value: _?.checked,
					total: _?.total
				}) : null, p ? /* @__PURE__ */ (0, Q.jsx)(z, {
					tone: "error",
					title: X("follow:addJavFeed.notCompleted"),
					children: p
				}) : null]
			}),
			S.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(P, { children: X("follow:addCreatorSource.results") }),
					S.map((e, t) => /* @__PURE__ */ (0, Q.jsx)($n, {
						row: e,
						at: t,
						hidden: l,
						unpicked: d,
						onPick: (e, t) => f((n) => {
							let r = new Set(n);
							return t ? r.delete(e) : r.add(e), r;
						})
					}, `${e.line}-${t}`)),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => ee(),
								children: X("follow:shared.close")
							}),
							/* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "primary",
								size: "small",
								disabled: n || !C.length,
								...q(te.isPending),
								onClick: () => te.mutate(C),
								children: X("follow:addCreatorSource.addSelected", { count: C.length })
							}),
							te.isPending ? /* @__PURE__ */ (0, Q.jsx)("span", {
								role: "status",
								className: "text-body-2-regular text-text-secondary",
								children: X("follow:addCreatorSource.addingProgress", {
									added: h,
									count: C.length
								})
							}) : null
						]
					})
				]
			}) : null,
			ne.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					className: "text-body-2-regular text-text-secondary",
					children: X("follow:addCreatorSource.suggested")
				}), ne.map((e) => /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: n,
					title: e.origin ? X("follow:addCreatorSource.historyVisitsFrom", {
						count: e.visits,
						origin: e.origin
					}) : X("follow:addCreatorSource.historyVisits", { count: e.visits }),
					onClick: () => x(e.name),
					children: e.name
				}, e.name))]
			}) : null
		]
	});
}
// src/react/follow-manage/add-feed.tsx
var tr = X("follow:addJavFeed.placeholder"), nr = X("follow:addJavFeed.title");
function rr(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let { owner: e } of t) e && n.set(e.id, e.name);
	if (n.size > 1) return {
		text: X("follow:addJavFeed.cardsSplitAcrossPeople", { names: Et([...n.values()]) }),
		blocked: !0
	};
	let [r] = n.values();
	return r ? {
		text: X("follow:addJavFeed.willAddUnder", { name: r }),
		blocked: !1
	} : e.known ? {
		text: X("follow:addJavFeed.willAddUnderKnown", { name: e.known.name }),
		blocked: !1
	} : {
		text: X("follow:addJavFeed.willCreate", { name: e.q }),
		blocked: !1
	};
}
async function ir(e, t) {
	let n = new URLSearchParams({
		q: e,
		kind: "performer",
		limit: "8"
	}), { groups: r } = await Re(`/api/suggest?${n}`, t);
	return r.flatMap((e) => e.items.map((e) => ({
		group: X("follow:addJavFeed.librarySuggestions"),
		value: e.value,
		matched: e.matched,
		portrait: {
			...e,
			id: e.entity_id
		}
	})));
}
async function ar(e, t) {
	let { items: n } = await ln(e, t);
	return n.map((e) => ({
		group: X("follow:addJavFeed.onlineSuggestions"),
		value: e.name,
		matched: e.provider,
		portrait: {
			source_avatar_url: e.avatar_url,
			name: e.name
		}
	}));
}
function or({ name: e, names: t, record: n, subscription: r }) {
	let i = t.filter((t) => t !== e), a = X(r === "enabled" ? "follow:addJavFeed.sourceSubscribed" : r === "paused" ? "follow:shared.paused" : "follow:addJavFeed.sourceNotSubscribed");
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex flex-wrap items-center gap-x-2 gap-y-1",
		children: [
			i.length ? /* @__PURE__ */ (0, Q.jsx)(Pn, { name: Et(i) }) : null,
			n ? /* @__PURE__ */ (0, Q.jsx)(m, {
				variant: "caption",
				color: "neutral",
				children: n
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)(m, {
				variant: "caption",
				color: r === "enabled" ? "lime" : "neutral",
				children: a
			})
		]
	});
}
function sr(e, t) {
	let n = e.known, r = new Map((n?.sources || []).map((e) => [e.url, e])), i = [], a = [], o = [...e.candidates.map((e) => ({
		...e,
		provider: "javdb",
		providerLabel: "JavDB"
	})), ...(e.dmm_candidates ?? []).map((e) => ({
		...e,
		provider: "dmm",
		providerLabel: "DMM",
		record: ""
	}))];
	for (let e of o) {
		let o = `${e.provider}:${e.id}`, s = e.held_by?.name || e.names[0] || e.id, c = e.names.length ? e.names : r.get(e.url)?.names || [];
		(r.delete(e.url) || n && e.held_by?.id === n.id ? i : a).push({
			id: o,
			sourceId: e.id,
			owner: e.held_by ?? void 0,
			name: s,
			selectionName: [c[0] || s, e.record].filter(Boolean).join(" · "),
			provider: e.provider,
			providerLabel: e.providerLabel,
			url: e.url,
			avatar: e.avatar_url,
			portrait: e.portrait ?? void 0,
			selectable: e.subscription !== "enabled",
			picked: e.subscription === "enabled" || t.has(o),
			details: /* @__PURE__ */ (0, Q.jsx)(or, {
				name: s,
				names: c,
				record: e.record,
				subscription: e.subscription
			})
		});
	}
	if (n) for (let e of r.values()) {
		let r = `${e.provider}:${e.id}`;
		i.push({
			...e,
			id: r,
			sourceId: e.id,
			owner: n,
			name: n.name,
			selectionName: e.names[0] || e.id,
			portrait: n.portrait,
			providerLabel: e.provider === "dmm" ? "DMM" : "JavDB",
			selectable: e.subscription !== "enabled",
			picked: e.subscription === "enabled" || t.has(r),
			details: /* @__PURE__ */ (0, Q.jsx)(or, {
				name: n.name,
				names: e.names,
				subscription: e.subscription
			})
		});
	}
	return [...i, ...a];
}
function cr({ readOnly: e, toast: t, onAdded: n, initialName: r = "" }) {
	let [i, a] = (0, Z.useState)(r), [o, l] = (0, Z.useState)(null), [u, d] = (0, Z.useState)(/* @__PURE__ */ new Set()), f = hn(), p = (0, Z.useRef)(null), m = (0, Z.useRef)(""), h = (e) => {
		l(null), d(/* @__PURE__ */ new Set()), f.run("lookup", (t) => kt(e, t), (e) => {
			l(e);
			let t = new Set(e.suggested), n = e.known?.sources.filter((e) => e.provider === "javdb") ?? [];
			d(new Set(e.candidates.filter((r) => r.subscription !== "enabled" && t.has(r.id) && (!n.length || r.held_by?.id === e.known?.id || n.some((e) => e.url === r.url))).map((e) => `javdb:${e.id}`)));
		});
	}, g = () => {
		l(null), d(/* @__PURE__ */ new Set()), f.setError("");
	};
	(0, Z.useEffect)(() => {
		r && m.current !== r && (m.current = r, p.current?.scrollIntoView({ block: "start" }), a(r), h(r));
	}, [r]);
	let _ = () => {
		if (!o || !b || b.blocked) return;
		let e = y.filter((e) => e.provider === "javdb").map((e) => e.sourceId), r = y.filter((e) => e.provider === "dmm").map((e) => e.sourceId);
		f.run("follow", (t) => yt(o.q, e, r, o.dmm_selection, t), (e) => {
			t(e.created ? X("follow:addJavFeed.createdAndSubscribed", { name: e.entity_name }) : X("follow:addJavFeed.subscribed", { name: e.entity_name })), a(""), g(), n();
		});
	}, v = o ? sr(o, u) : [], y = v.filter((e) => e.selectable && e.picked), b = o && y.length ? rr(o, y) : null, ee = v.some((e) => e.selectable), x = f.busy === "follow";
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		id: "add-jav-subscription",
		ref: p,
		"aria-label": nr,
		className: He({
			padding: "none",
			className: "flex scroll-mt-24 flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [
			/* @__PURE__ */ (0, Q.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: /* @__PURE__ */ (0, Q.jsx)("span", {
					"data-copy-key": "follow.addJavFeed.title",
					children: nr
				})
			}),
			/* @__PURE__ */ (0, Q.jsx)(oe, {
				label: X("follow:addJavFeed.actressName"),
				placeholder: tr,
				suggestionsLabel: X("follow:addJavFeed.suggestions"),
				value: i,
				setValue: a,
				search: h,
				kind: "performer",
				suggest: ir,
				suggestOnline: ar,
				readOnly: e,
				busy: !!f.busy,
				lookup: { pending: f.busy === "lookup" }
			}),
			f.busy === "lookup" ? /* @__PURE__ */ (0, Q.jsx)(F, {
				role: "status",
				children: X("follow:addJavFeed.searching")
			}) : null,
			f.error ? /* @__PURE__ */ (0, Q.jsx)(z, {
				tone: "error",
				title: X("follow:addJavFeed.notCompleted"),
				children: f.error
			}) : null,
			o ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					o.unavailable ? /* @__PURE__ */ (0, Q.jsx)(z, {
						tone: "warning",
						title: X("follow:addJavFeed.javdbSearchFailed"),
						children: $t(o.unavailable_code ?? "", o.unavailable, o.unavailable_params)
					}) : null,
					o.dmm_unavailable ? /* @__PURE__ */ (0, Q.jsx)(z, {
						tone: "warning",
						title: X("follow:addJavFeed.dmmSearchFailed"),
						children: $t(o.dmm_unavailable.error_code ?? "", o.dmm_unavailable.error, o.dmm_unavailable.error_params)
					}) : null,
					v.length ? /* @__PURE__ */ (0, Q.jsx)(Q.Fragment, { children: /* @__PURE__ */ (0, Q.jsx)(Un, {
						label: X("follow:addJavFeed.searchResults"),
						items: x ? v.map((e) => ({
							...e,
							selectable: !1
						})) : v,
						onPick: (e, t) => d((n) => {
							let r = new Set(n);
							return t ? r.add(e) : r.delete(e), r;
						})
					}) }) : !o.unavailable && !o.dmm_unavailable ? /* @__PURE__ */ (0, Q.jsx)(F, { children: X("follow:addJavFeed.noMatch") }) : null,
					ee ? /* @__PURE__ */ (0, Q.jsx)(F, {
						role: "status",
						children: b?.text ?? X("follow:addJavFeed.pickCardsHint")
					}) : null,
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							disabled: x,
							onClick: g,
							children: X("follow:shared.close")
						}), ee ? /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "primary",
							size: "small",
							disabled: e || !b || b.blocked,
							leadingIcon: x ? s : void 0,
							...q(x),
							onClick: _,
							children: X("follow:addJavFeed.subscribePicked", { count: y.length })
						}) : null]
					})
				]
			}) : null
		]
	});
}
// src/react/follow-manage/alias-rename-dialog.tsx
function lr({ group: e, close: t, receipt: n }) {
	return /* @__PURE__ */ (0, Q.jsx)(fe, {
		isOpen: !!e,
		onOpenChange: (e) => {
			e || t();
		},
		width: "form",
		label: X("follow:creatorAliases.rename"),
		children: e ? /* @__PURE__ */ (0, Q.jsx)(ur, {
			group: e,
			close: t,
			receipt: n
		}, e.canonical_key) : null
	});
}
function ur({ group: e, close: t, receipt: n }) {
	let [r, i] = (0, Z.useState)(e.canonical_name), a = hn();
	return /* @__PURE__ */ (0, Q.jsxs)("form", {
		onSubmit: (i) => {
			i.preventDefault(), r.trim() && r.trim() !== e.canonical_name && a.run("rename", (t) => Ut(e.canonical_key, r.trim(), t), () => {
				zt(), n(X("follow:creatorAliases.renamed", { name: r.trim() })), t();
			});
		},
		className: "flex min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(R, {
				title: X("follow:creatorAliases.rename"),
				onClose: t
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-modal-body": "footer",
				"data-modal-content": "",
				className: "flex flex-col gap-4 overflow-y-auto",
				children: [
					/* @__PURE__ */ (0, Q.jsxs)("p", {
						className: "text-body-2-regular wrap-anywhere text-text-secondary",
						children: [X("follow:creatorAliases.currentName"), e.canonical_name]
					}),
					/* @__PURE__ */ (0, Q.jsx)(I, {
						"aria-label": X("follow:creatorAliases.displayName"),
						autoFocus: !0,
						value: r,
						onChange: i
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(P, { children: X("follow:creatorAliases.chooseExisting") }), /* @__PURE__ */ (0, Q.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: e.aliases.map((e) => /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => i(e.name),
								children: e.name
							}, e.key))
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: X("follow:creatorAliases.renameHint")
					}),
					a.error ? /* @__PURE__ */ (0, Q.jsx)(z, {
						tone: "error",
						children: a.error
					}) : null
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)("footer", {
				"data-modal-footer": "actions",
				children: [/* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					onClick: t,
					children: X("follow:shared.cancel")
				}), /* @__PURE__ */ (0, Q.jsx)(c, {
					type: "submit",
					variant: "primary",
					disabled: !r.trim() || r.trim() === e.canonical_name,
					...q(!!a.busy),
					children: X("follow:creatorAliases.rename")
				})]
			})
		]
	});
}
// src/react/follow-manage/alias-manager.tsx
var dr = (e) => X("follow:creatorAliases.removeBody", { alias: e }), fr = un({
	rowSelectionFeature: Jt,
	rowSortingFeature: Xt,
	rowPaginationFeature: qt,
	columnVisibilityFeature: Qe,
	columnOrderingFeature: Ze,
	sortedRowModel: J(),
	paginatedRowModel: tt()
}), pr = fr, mr = {
	id: "select",
	label: X("follow:shared.select"),
	width: 48,
	min: 48,
	max: 48,
	required: !0
}, hr = {
	id: "canonical",
	label: X("follow:creatorAliases.displayName"),
	width: 280,
	min: 240,
	required: !0,
	flex: !0
}, gr = [
	mr,
	hr,
	{
		id: "alias",
		label: X("follow:creatorAliases.platformAlias"),
		width: 240
	},
	{
		id: "evidence",
		label: X("follow:creatorAliases.evidence"),
		width: 320
	},
	{
		id: "actions",
		label: X("follow:shared.actions"),
		width: 112
	}
], _r = [
	mr,
	hr,
	{
		id: "aliases",
		label: X("follow:creatorAliases.platformAlias"),
		width: 400
	},
	{
		id: "actions",
		label: X("follow:shared.actions"),
		width: 184,
		min: 168
	}
], vr = (e) => e.alias;
function yr(e, t, n) {
	let r = n ? `name:${n}` : "", i = r && e.find((e) => e.author_key === r) || e.find((e) => e.author_name === t || e.entity_name === t);
	return i ? e.filter((e) => e.author_key === i.author_key) : [];
}
function br({ sources: e, name: t, canonicalKey: n }) {
	return /* @__PURE__ */ (0, Q.jsxs)("span", {
		className: "flex items-center gap-2",
		children: [/* @__PURE__ */ (0, Q.jsx)(Mn, {
			group: yr(e, t, n),
			name: t
		}), /* @__PURE__ */ (0, Q.jsx)("b", {
			className: "text-body-medium",
			children: t
		})]
	});
}
function xr({ groups: a, suggestions: o, sources: s = [], readOnly: l, toast: u }) {
	let d = En("alias-suggestions", gr), m = En("alias-saved", _r), [h, g] = (0, Z.useState)(null), [_, v] = (0, Z.useState)({}), [w, re] = (0, Z.useState)({}), T = vn(() => {
		v({}), re({});
	});
	(0, Z.useEffect)(() => {
		(Object.values(_).some(Boolean) || Object.values(w).some(Boolean)) && st();
	}, [_, w]);
	let ie = Dn(() => v({})), E = Dn(() => re({})), [D, O] = (0, Z.useState)([]), [k, ae] = (0, Z.useState)([]), [A, j] = Sn("alias-suggestions"), [M, N] = Sn("alias-saved"), oe = (0, Z.useRef)(null), se = (0, Z.useRef)(null), [F, le] = (0, Z.useState)(""), [L, ue] = (0, Z.useState)(""), de = F.trim().toLocaleLowerCase(), fe = L.trim().toLocaleLowerCase(), R = Tn(de ? o.filter((e) => [e.canonical, e.alias].some((e) => e.toLocaleLowerCase().includes(de))) : o, {
		canonical: {
			values: (e) => e.canonical,
			option: (e) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Mn, {
				group: yr(s, e),
				name: e,
				small: !0
			}) })
		},
		alias: {
			values: (e) => e.alias,
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Mn, {
				group: yr(s, t?.canonical ?? e),
				name: e,
				small: !0
			}) })
		},
		evidence: { values: (e) => $t(e.evidence_code ?? "", e.evidence, e.evidence_params) }
	}, () => j((e) => ({
		...e,
		pageIndex: 0
	}))), z = Tn(fe ? a.filter((e) => [e.canonical_name, ...e.aliases.map((e) => e.name)].some((e) => e.toLocaleLowerCase().includes(fe))) : a, {
		canonical: {
			values: (e) => e.canonical_name,
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Mn, {
				group: yr(s, e, t?.canonical_key),
				name: e,
				small: !0
			}) })
		},
		aliases: {
			values: (e) => e.aliases.map((e) => e.name),
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Mn, {
				group: yr(s, t?.canonical_name ?? e, t?.canonical_key),
				name: e,
				small: !0
			}) })
		}
	}, () => N((e) => ({
		...e,
		pageIndex: 0
	}))), pe = {
		...A,
		pageIndex: Math.min(A.pageIndex, Math.max(0, Math.ceil(R.items.length / A.pageSize) - 1))
	}, B = {
		...M,
		pageIndex: Math.min(M.pageIndex, Math.max(0, Math.ceil(z.items.length / M.pageSize) - 1))
	}, [V, H] = (0, Z.useState)(""), [he, ge] = (0, Z.useState)(""), [_e, ve] = (0, Z.useState)(""), U = _n({
		mutationFn: async (e) => {
			let t = 0;
			for (let n of e) {
				try {
					await Ie(n.canonical, n.alias);
				} catch (n) {
					throw t && zt(), Error(X("follow:creatorAliases.mergePartialError", {
						error: Y(n),
						count: e.length - t
					}));
				}
				t += 1;
			}
			return {
				done: t,
				items: e
			};
		},
		onSuccess: () => {
			H(""), v({}), zt();
		},
		onError: (e) => H(Y(e))
	}), be = _n({
		mutationFn: (e) => Ie(e.canonical, e.alias),
		onSuccess: () => {
			H(""), ge(""), ve(""), zt(), u(X("follow:creatorAliases.saved"));
		},
		onError: (e) => H(Y(e))
	}), W = _n({
		mutationFn: async (e) => {
			let t = typeof e == "string" ? [e] : e, n = 0;
			try {
				for (let e of t) await Bt(e), n += 1;
			} catch (e) {
				throw Error(X("follow:creatorAliases.removePartialError", {
					error: Y(e),
					removed: n,
					count: t.length - n
				}));
			} finally {
				zt();
			}
		},
		onSuccess: (e, t) => {
			H(""), re({}), typeof t == "string" && u(X("follow:creatorAliases.removed"));
		},
		onError: (e) => H(Y(e))
	}), xe = {
		receipt: u,
		failure: (e) => H(Y(e))
	}, Se = (e, t) => ({
		key: e ? "merge-all" : "merge",
		reversal: "undo",
		label: X(e ? "follow:creatorAliases.mergeAllCount" : "follow:creatorAliases.mergeSelectedCount", { count: t }),
		confirm: (t) => ({
			title: X(e ? "follow:creatorAliases.mergeAllTitle" : "follow:creatorAliases.mergeSelectedTitle"),
			body: X("follow:creatorAliases.mergeBody", {
				count: t.length,
				pairs: Et(t.map((e) => X("follow:creatorAliases.mergePair", {
					alias: It(e.alias),
					canonical: It(e.canonical)
				})))
			}),
			confirmLabel: X(e ? "follow:creatorAliases.mergeAllConfirm" : "follow:creatorAliases.mergeSelectedConfirm")
		}),
		run: async (e) => {
			let { done: t } = await U.mutateAsync([...e]);
			return async () => {
				for (let n of e.slice(0, t)) await Bt(n.alias);
				await zt();
			};
		},
		receipt: (e) => X("follow:creatorAliases.merged", { count: e.length })
	}), Ce = (e, t) => {
		e.length && Zt(Se(t, e.length), e, xe).catch(xe.failure);
	}, we = {
		key: "remove",
		reversal: "undo",
		label: X("follow:creatorAliases.removeSelectedCount", { count: 0 }),
		confirm: (e) => ({
			title: X("follow:creatorAliases.removeSelectedTitle"),
			body: X("follow:creatorAliases.removeSelectedBody", { count: e.length }),
			items: e.map((e) => e.name),
			confirmLabel: X("follow:creatorAliases.removeSelectedConfirm")
		}),
		run: async (e) => (await W.mutateAsync(e.map((e) => e.name)), async () => {
			for (let t of e) await Ie(t.canonical, t.name);
			await zt();
		}),
		receipt: () => X("follow:creatorAliases.removed")
	}, Te = (e) => void $e({
		title: X("follow:creatorAliases.removeTitle"),
		body: dr(e),
		confirmLabel: X("follow:creatorAliases.removeTitle"),
		onConfirm: () => W.mutateAsync(e)
	}), G = (0, Z.useRef)({
		sources: s,
		readOnly: l,
		merging: U.isPending,
		removing: W.isPending,
		merge: Ce,
		remove: Te,
		rename: g
	});
	G.current = {
		sources: s,
		readOnly: l,
		merging: U.isPending,
		removing: W.isPending,
		merge: Ce,
		remove: Te,
		rename: g
	};
	let Ae = (0, Z.useMemo)(() => {
		let e = et();
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Q.jsx)(ke, {
					table: e.table,
					label: X("follow:creatorAliases.selectAllPending")
				}),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					isSelected: e.row.getIsSelected(),
					"aria-label": X("follow:creatorAliases.selectPendingRow", {
						alias: e.row.original.alias,
						name: e.row.original.canonical
					}),
					onChange: (t) => e.row.toggleSelected(t)
				})
			}),
			e.accessor("canonical", {
				header: X("follow:creatorAliases.displayName"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(br, {
					sources: G.current.sources,
					name: e.getValue()
				})
			}),
			e.accessor("alias", {
				header: X("follow:creatorAliases.platformAlias"),
				cell: (e) => e.getValue()
			}),
			e.accessor((e) => $t(e.evidence_code ?? "", e.evidence, e.evidence_params), {
				id: "evidence",
				header: X("follow:creatorAliases.evidence"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "text-body-2-regular text-text-secondary",
					children: e.getValue()
				})
			}),
			e.display({
				id: "actions",
				header: X("follow:shared.actions"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: G.current.readOnly,
					...q(G.current.merging),
					onClick: () => G.current.merge([e.row.original], !1),
					children: X("follow:shared.merge")
				})
			})
		]);
	}, []), je = (0, Z.useMemo)(() => {
		let e = et();
		return e.columns([
			e.display({
				id: "select",
				header: ({ table: e }) => /* @__PURE__ */ (0, Q.jsx)(ke, {
					table: e,
					label: X("follow:creatorAliases.selectAllSaved")
				}),
				cell: ({ row: e }) => /* @__PURE__ */ (0, Q.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					"aria-label": X("follow:creatorAliases.selectSavedRow", { name: e.original.canonical_name }),
					isSelected: e.getIsSelected(),
					onChange: (t) => e.toggleSelected(t)
				})
			}),
			e.accessor("canonical_name", {
				id: "canonical",
				header: X("follow:creatorAliases.displayName"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(br, {
					sources: G.current.sources,
					name: e.getValue(),
					canonicalKey: e.row.original.canonical_key
				})
			}),
			e.accessor("aliases", {
				header: X("follow:creatorAliases.platformAlias"),
				sortFn: (e, t) => e.original.aliases.map((e) => e.name).join(" ").localeCompare(t.original.aliases.map((e) => e.name).join(" "), "zh-CN"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "flex flex-wrap items-center gap-1.5",
					children: e.getValue().map((e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
						className: "inline-flex items-center gap-1 rounded-md bg-background-secondary-default px-1.5 py-1 text-caption-1-medium text-text-secondary",
						children: [e.name, /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "ghost",
							size: "xs",
							iconOnly: !0,
							leadingIcon: me,
							"aria-label": X("follow:creatorAliases.removeAliasNamed", { name: e.name }),
							disabled: G.current.readOnly,
							...q(G.current.removing),
							onClick: () => G.current.remove(e.name)
						})]
					}, e.key))
				})
			}),
			e.display({
				id: "actions",
				header: X("follow:shared.actions"),
				cell: ({ row: e }) => /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: G.current.readOnly,
					"aria-label": X("follow:creatorAliases.renameRowLabel", { name: e.original.canonical_name }),
					onClick: () => G.current.rename(e.original),
					children: X("follow:creatorAliases.rename")
				})
			})
		]);
	}, []), K = wn({
		features: fr,
		data: R.items,
		columns: Ae,
		getRowId: vr,
		state: {
			rowSelection: _,
			sorting: D,
			pagination: pe,
			columnOrder: d.columnOrder,
			columnVisibility: d.visibility
		},
		onColumnVisibilityChange: d.change,
		onRowSelectionChange: (e) => {
			ie(), v(e);
		},
		onSortingChange: (e) => {
			O(e), j((e) => ({
				...e,
				pageIndex: 0
			}));
		},
		onPaginationChange: j,
		enableRowSelection: !0
	}), Ne = wn({
		features: pr,
		data: z.items,
		columns: je,
		getRowId: (e) => e.canonical_key,
		state: {
			rowSelection: w,
			sorting: k,
			pagination: B,
			columnOrder: m.columnOrder,
			columnVisibility: m.visibility
		},
		onColumnVisibilityChange: m.change,
		onRowSelectionChange: (e) => {
			E(), re(e);
		},
		enableRowSelection: !0,
		onSortingChange: (e) => {
			ae(e), N((e) => ({
				...e,
				pageIndex: 0
			}));
		},
		onPaginationChange: N
	}), Pe = o.filter((e) => _[vr(e)]), Fe = a.filter((e) => w[e.canonical_key]).flatMap((e) => e.aliases.map((t) => ({
		name: t.name,
		canonical: e.canonical_name
	}))), Le = Cn((e) => o.find((t) => vr(t) === e), (e) => {
		let t = K.getRow(vr(e));
		return [Yt(t.getIsSelected(), () => t.toggleSelected()), {
			id: "merge",
			label: X("follow:shared.merge"),
			icon: fn,
			disabled: l || U.isPending,
			run: () => Ce([e], !1)
		}];
	}), Re = Cn((e) => a.find((t) => t.canonical_key === e), (e) => {
		let t = Ne.getRow(e.canonical_key), n = e.aliases.map((t) => ({
			name: t.name,
			canonical: e.canonical_name
		}));
		return [
			{
				id: "rename",
				label: X("follow:creatorAliases.rename"),
				icon: y,
				disabled: l,
				run: () => g(e)
			},
			Yt(t.getIsSelected(), () => t.toggleSelected()),
			{
				id: "remove",
				label: X("follow:creatorAliases.removeRowAliases", { count: n.length }),
				icon: S,
				danger: !0,
				disabled: l || W.isPending || !n.length,
				run: async () => {
					await Zt(we, n, xe);
				}
			}
		];
	}), ze = q(U.isPending);
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: He({
			padding: "none",
			className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [
			/* @__PURE__ */ (0, Q.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: X("follow:creatorAliases.title")
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, Q.jsx)(P, { children: X("follow:creatorAliases.addManually") }), /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-wrap items-end gap-2",
					children: [
						/* @__PURE__ */ (0, Q.jsx)(I, {
							"aria-label": X("follow:creatorAliases.displayName"),
							placeholder: X("follow:creatorAliases.displayNamePlaceholder"),
							value: he,
							onChange: ge,
							isDisabled: l,
							className: "w-56"
						}),
						/* @__PURE__ */ (0, Q.jsx)(I, {
							"aria-label": X("follow:creatorAliases.platformAlias"),
							placeholder: X("follow:creatorAliases.platformAlias"),
							value: _e,
							onChange: ve,
							isDisabled: l,
							className: "w-56"
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "primary",
							disabled: l || !he.trim() || !_e.trim(),
							...q(be.isPending),
							onClick: () => be.mutate({
								canonical: he.trim(),
								alias: _e.trim()
							}),
							children: X("follow:creatorAliases.saveAlias")
						})
					]
				})]
			}),
			V ? /* @__PURE__ */ (0, Q.jsx)(ne, { children: V }) : null,
			o.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-table-surface": "",
				className: "flex flex-col gap-2",
				onKeyDown: Le.onKeyDown,
				children: [
					Le.menu,
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						"data-responsive-toolbar": "",
						children: [
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-toolbar-heading": "",
								children: [/* @__PURE__ */ (0, Q.jsx)(P, { children: X("follow:creatorAliases.pending") }), /* @__PURE__ */ (0, Q.jsx)("span", {
									className: "text-body-2-regular text-text-secondary",
									children: X("follow:creatorAliases.groupCount", { count: R.items.length })
								})]
							}),
							/* @__PURE__ */ (0, Q.jsx)("div", {
								"data-toolbar-search": "",
								children: /* @__PURE__ */ (0, Q.jsx)(ce, {
									fullWidth: !0,
									label: X("shell:dataTable.searchIn", { label: X("follow:creatorAliases.pendingTable") }),
									value: F,
									onQuery: (e) => {
										le(e), j((e) => ({
											...e,
											pageIndex: 0
										}));
									}
								})
							}),
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-toolbar-actions": "",
								children: [
									/* @__PURE__ */ (0, Q.jsx)(c, {
										variant: "primary",
										size: "small",
										disabled: l || !R.items.length,
										...ze,
										onClick: () => Ce(R.items, !0),
										children: X("follow:creatorAliases.mergeAllCount", { count: R.items.length })
									}),
									/* @__PURE__ */ (0, Q.jsx)(x, {
										label: X("follow:creatorAliases.pendingTable"),
										sorting: D,
										options: [
											{
												id: "canonical",
												label: X("follow:creatorAliases.displayName")
											},
											{
												id: "alias",
												label: X("follow:creatorAliases.platformAlias")
											},
											{
												id: "evidence",
												label: X("follow:creatorAliases.evidence")
											}
										],
										onChange: (e) => {
											O(e), j((e) => ({
												...e,
												pageIndex: 0
											}));
										}
									}),
									/* @__PURE__ */ (0, Q.jsx)(De, {
										preferences: d,
										label: X("follow:creatorAliases.pendingTable")
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, Q.jsx)(ye, {
						label: X("follow:creatorAliases.pendingBulkActions"),
						visible: Pe.length > 0,
						count: X("follow:creatorAliases.groupsSelected", { count: Pe.length }),
						actions: [{
							action: Se(!1, Pe.length),
							items: Pe,
							host: xe,
							disabled: l || U.isPending
						}],
						children: /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "ghost",
							size: "small",
							onClick: lt,
							children: X("follow:shared.clearSelection")
						})
					}),
					/* @__PURE__ */ (0, Q.jsx)(ee, {
						ref: oe,
						follow: !0,
						preferences: d,
						onRowClick: (e) => K.getRow(e)?.toggleSelected(),
						rectangleSelecting: T,
						onRectangle: U.isPending ? void 0 : (e, t) => K.setRowSelection({
							...t ? _ : {},
							...Object.fromEntries(e.map((e) => [e, !0]))
						}),
						children: /* @__PURE__ */ (0, Q.jsxs)(Ee, {
							"aria-label": X("follow:creatorAliases.pendingTable"),
							sortDescriptor: D[0] ? {
								column: D[0].id,
								direction: D[0].desc ? "descending" : "ascending"
							} : void 0,
							onSortChange: (e) => K.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
							children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [K.getHeaderGroups()[0].headers.map((e) => /* @__PURE__ */ (0, Q.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "canonical",
								allowsSorting: e.column.getCanSort(),
								...d.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [R.header(e.id, String(e.column.columnDef.header)) ?? vt(e.column.columnDef.header, e.getContext()), e.column.getCanSort() ? /* @__PURE__ */ (0, Q.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Q.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Q.jsx)(Oe, {
									preferences: d,
									id: e.id
								})] })
							}, e.id)), /* @__PURE__ */ (0, Q.jsx)(t, {
								id: "remaining-space",
								"aria-label": X("follow:shared.rowSpacer"),
								"data-table-space": "",
								width: d.spaceWidth,
								minWidth: 0
							})] }), /* @__PURE__ */ (0, Q.jsx)(e, {
								renderEmptyState: () => X("shell:dataTable.empty"),
								children: K.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
									id: e.id,
									"data-board-selected": e.getIsSelected() || void 0,
									"data-work-context-row": e.id,
									onContextMenu: (t) => Le.onContextMenu?.(t, e.original, e.id),
									children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: vt(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
								}, e.id))
							})]
						})
					}),
					/* @__PURE__ */ (0, Q.jsx)(b, {
						label: X("follow:creatorAliases.pendingTable"),
						unit: X("follow:creatorAliases.groupUnit"),
						total: R.items.length,
						pagination: pe,
						onChange: j,
						scrollTarget: oe
					})
				]
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-table-surface": "",
				className: "flex flex-col gap-2",
				onKeyDown: Re.onKeyDown,
				children: [
					Re.menu,
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						"data-responsive-toolbar": "",
						children: [
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-toolbar-heading": "",
								children: [/* @__PURE__ */ (0, Q.jsx)(P, { children: X("follow:creatorAliases.savedAliases") }), /* @__PURE__ */ (0, Q.jsx)("span", {
									className: "text-body-2-regular text-text-secondary",
									children: X("follow:creatorAliases.groupCount", { count: z.items.length })
								})]
							}),
							/* @__PURE__ */ (0, Q.jsx)("div", {
								"data-toolbar-search": "",
								children: /* @__PURE__ */ (0, Q.jsx)(ce, {
									fullWidth: !0,
									label: X("shell:dataTable.searchIn", { label: X("follow:creatorAliases.saved") }),
									value: L,
									onQuery: (e) => {
										ue(e), N((e) => ({
											...e,
											pageIndex: 0
										}));
									}
								})
							}),
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-toolbar-actions": "",
								children: [/* @__PURE__ */ (0, Q.jsx)(x, {
									label: X("follow:creatorAliases.saved"),
									sorting: k,
									options: [{
										id: "canonical",
										label: X("follow:creatorAliases.displayName")
									}, {
										id: "aliases",
										label: X("follow:creatorAliases.platformAlias")
									}],
									onChange: (e) => {
										ae(e), N((e) => ({
											...e,
											pageIndex: 0
										}));
									}
								}), /* @__PURE__ */ (0, Q.jsx)(De, {
									preferences: m,
									label: X("follow:creatorAliases.saved")
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, Q.jsx)(ye, {
						label: X("follow:creatorAliases.savedBulkActions"),
						visible: Fe.length > 0,
						count: X("follow:creatorAliases.aliasesSelected", { count: Fe.length }),
						actions: [{
							action: {
								...we,
								label: X("follow:creatorAliases.removeSelectedCount", { count: Fe.length })
							},
							items: Fe,
							host: xe,
							disabled: l || W.isPending
						}],
						children: /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "ghost",
							size: "small",
							onClick: lt,
							children: X("follow:shared.clearSelection")
						})
					}),
					a.length ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(ee, {
						ref: se,
						follow: !0,
						preferences: m,
						onRowClick: (e) => Ne.getRow(e)?.toggleSelected(),
						rectangleSelecting: T,
						onRectangle: W.isPending ? void 0 : (e, t) => Ne.setRowSelection({
							...t ? w : {},
							...Object.fromEntries(e.map((e) => [e, !0]))
						}),
						children: /* @__PURE__ */ (0, Q.jsxs)(Ee, {
							"aria-label": X("follow:creatorAliases.saved"),
							sortDescriptor: k[0] ? {
								column: k[0].id,
								direction: k[0].desc ? "descending" : "ascending"
							} : void 0,
							onSortChange: (e) => Ne.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
							children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [Ne.getHeaderGroups()[0].headers.map((e) => /* @__PURE__ */ (0, Q.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "canonical",
								allowsSorting: e.column.getCanSort(),
								...m.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [z.header(e.id, String(e.column.columnDef.header)) ?? vt(e.column.columnDef.header, e.getContext()), e.column.getCanSort() ? /* @__PURE__ */ (0, Q.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Q.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Q.jsx)(Oe, {
									preferences: m,
									id: e.id
								})] })
							}, e.id)), /* @__PURE__ */ (0, Q.jsx)(t, {
								id: "remaining-space",
								"aria-label": X("follow:shared.rowSpacer"),
								"data-table-space": "",
								width: m.spaceWidth,
								minWidth: 0
							})] }), /* @__PURE__ */ (0, Q.jsx)(e, {
								renderEmptyState: () => X("shell:dataTable.empty"),
								children: Ne.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
									id: e.id,
									"data-board-selected": e.getIsSelected() || void 0,
									"data-work-context-row": e.id,
									onContextMenu: (t) => Re.onContextMenu?.(t, e.original, e.id),
									children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: vt(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
								}, e.id))
							})]
						})
					}), /* @__PURE__ */ (0, Q.jsx)(b, {
						label: X("follow:creatorAliases.saved"),
						unit: X("follow:creatorAliases.groupUnit"),
						total: z.items.length,
						pagination: B,
						onChange: N,
						scrollTarget: se
					})] }) : /* @__PURE__ */ (0, Q.jsx)(te, {
						size: "compact",
						icon: Me,
						title: X("follow:creatorAliases.emptyTitle"),
						actions: l ? void 0 : /* @__PURE__ */ (0, Q.jsx)(C, {
							target: `input[aria-label="${X("follow:creatorAliases.displayName")}"]`,
							children: X("follow:creatorAliases.addAlias")
						}),
						children: X("follow:creatorAliases.emptyBody")
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsx)(lr, {
				group: h,
				close: () => g(null),
				receipt: u
			})
		]
	});
}
// src/react/follow-manage/feed-sources.tsx
var Sr = un({
	rowPaginationFeature: qt,
	rowSelectionFeature: Jt,
	rowSortingFeature: Xt,
	columnVisibilityFeature: Qe,
	columnOrderingFeature: Ze,
	sortedRowModel: J(),
	paginatedRowModel: tt()
}), Cr = () => Ft.invalidateQueries({
	queryKey: re,
	exact: !0
}), $ = (e) => e.name || e.url, wr = (e) => e.kind.startsWith("javdb") ? "javdb" : e.kind.startsWith("dmm") ? "dmm" : Tr(e.url);
function Tr(e) {
	try {
		return new URL(e).hostname.replace(/^www\./, "");
	} catch {
		return e;
	}
}
function Er({ source: e }) {
	return e.enabled ? e.last_error ? /* @__PURE__ */ (0, Q.jsx)(m, {
		variant: "caption",
		color: "rose",
		children: X("follow:feedSources.fetchFailed")
	}) : e.last_fetched_at ? /* @__PURE__ */ (0, Q.jsx)(m, {
		variant: "caption",
		color: "lime",
		children: X("follow:shared.ok")
	}) : /* @__PURE__ */ (0, Q.jsx)(m, {
		variant: "caption",
		color: "gray",
		children: X("follow:feedSources.notChecked")
	}) : /* @__PURE__ */ (0, Q.jsx)(m, {
		variant: "caption",
		color: "gray",
		children: X("follow:shared.paused")
	});
}
function Dr({ source: e }) {
	let t = e.entity_id ? {
		id: e.entity_id,
		has_image: !!e.has_image,
		image_version: e.image_version,
		avatar_focus: e.avatar_focus
	} : null;
	return /* @__PURE__ */ (0, Q.jsx)("span", {
		"aria-hidden": !0,
		className: rt("relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-semibold text-text-secondary", L),
		dangerouslySetInnerHTML: { __html: Ve($(e), t, null, "performer") }
	});
}
var Or = (e, t) => e.entity_id !== null && t.has(e.entity_id) && e.page_name && e.page_name !== e.name ? e.page_name : "";
function kr(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	for (let { entity_id: r } of e) r !== null && (t.has(r) ? n.add(r) : t.add(r));
	return n;
}
function Ar(e, t) {
	let n = e.length === 1 ? e[0] : null;
	return $e({
		title: n ? X("follow:feedSources.removeOne") : X("follow:feedSources.removeMany", { count: e.length }),
		body: n ? X("follow:feedSources.removeOneBody", { name: $(n) }) : X("follow:feedSources.removeManyBody"),
		confirmLabel: X(n ? "follow:feedSources.removeOne" : "follow:feedSources.removeSelected"),
		danger: !0,
		holdToConfirm: !0,
		onConfirm: t
	});
}
function jr({ readOnly: a, toast: o, selection: s }) {
	let l = yn({
		queryKey: re,
		queryFn: ({ signal: e }) => mt(e)
	}), u = hn(), d = En(O, ie), m = l.data, h = (0, Z.useMemo)(() => m?.sources ?? [], [m]), [g, v] = (0, Z.useState)(/* @__PURE__ */ new Set()), y = s?.ids ?? g, C = s?.onChange ?? v, [te, w] = (0, Z.useState)(1), [k, ae] = xn(O), [A, j] = (0, Z.useState)([]), [M, N] = (0, Z.useState)(""), P = (0, Z.useMemo)(() => {
		let e = M.toLocaleLowerCase();
		return e ? h.filter((t) => [
			$(t),
			t.name,
			t.page_name || "",
			t.entity_name || "",
			t.url
		].join(" ").toLocaleLowerCase().includes(e)) : h;
	}, [h, M]), oe = Tn(P, {
		name: {
			values: $,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(_, { person: {
				...t,
				id: t.entity_id,
				name: e
			} }) })
		},
		kind: {
			values: (e) => Xe(e, "kind_label"),
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(W, { site: wr(t) }) })
		},
		origin: {
			values: (e) => Tr(e.url),
			option: (e, t) => ({ leading: /* @__PURE__ */ (0, Q.jsx)(W, { site: t ? wr(t) : e }) })
		},
		status: { values: (e) => e.enabled ? e.last_error ? X("follow:feedSources.fetchFailed") : e.last_fetched_at ? X("follow:shared.ok") : X("follow:feedSources.notChecked") : X("follow:shared.paused") },
		interval: { values: (e) => ut(e.interval_minutes) },
		fetched: {
			range: "timestamp",
			value: (e) => e.last_fetched_at ? kn(e.last_fetched_at).getTime() / 1e3 : null
		},
		fresh: {
			range: "count",
			value: (e) => e.last_new_count
		}
	}, () => w(1)), F = Nt(oe.items.length, k, te);
	(0, Z.useEffect)(() => {
		w((e) => Math.min(e, F.pages));
	}, [F.pages]), (0, Z.useEffect)(() => {
		C((e) => {
			let t = new Set(h.map((e) => e.id)), n = new Set([...e].filter((e) => t.has(e)));
			return n.size === e.size ? e : n;
		});
	}, [h, C]);
	let I = _n({
		mutationFn: async (e) => {
			let t = await At(e.ids, 4, async (t) => {
				e.action === "remove" ? await Vt(t) : await en(t, e.action === "enabled");
			});
			return {
				...e,
				results: t
			};
		},
		onSuccess: (e) => {
			let t = e.results.filter((e) => !e.ok);
			if (C(/* @__PURE__ */ new Set()), Cr(), t.length) {
				let e = t[0];
				u.setError(X("follow:feedSources.writeFailed", {
					count: t.length,
					error: e.ok ? "" : Y(e.error)
				}));
			}
		},
		onError: (e) => u.setError(Y(e))
	}), le = {
		receipt: o,
		failure: (e) => u.setError(Y(e))
	}, L = (e) => ({
		key: e ? "enable" : "pause",
		label: X(e ? "follow:shared.enable" : "follow:shared.pause"),
		reversal: "undo",
		confirm: (t) => ({
			title: X(e ? "follow:feedSources.enableMany" : "follow:feedSources.pauseMany"),
			body: X(e ? "follow:feedSources.enableManyBody" : "follow:feedSources.pauseManyBody", { count: t.length })
		}),
		run: async (t) => {
			let n = t.filter((t) => t.enabled !== e), { results: r } = await I.mutateAsync({
				ids: n.map((e) => e.id),
				action: e ? "enabled" : "paused"
			}), i = n.filter((e, t) => r[t]?.ok);
			return async () => {
				await At(i.map((e) => e.id), 4, (t) => en(t, !e)), await Cr();
			};
		},
		receipt: (t) => X(e ? "follow:feedSources.enabledMany" : "follow:feedSources.pausedMany", { count: t.length })
	}), ue = {
		key: "remove",
		label: X("follow:shared.remove"),
		reversal: "irreversible",
		danger: !0,
		holdToConfirm: !0,
		confirm: (e) => ({
			title: X("follow:feedSources.removeMany", { count: e.length }),
			danger: !0,
			body: X("follow:feedSources.removeManyBody"),
			confirmLabel: X("follow:feedSources.removeSelected")
		}),
		run: async (e) => {
			await I.mutateAsync({
				ids: e.map((e) => e.id),
				action: "remove"
			});
		},
		receipt: (e) => X("follow:feedSources.removedMany", { count: e.length })
	}, de = (0, Z.useMemo)(() => kr(h), [h]), fe = (0, Z.useRef)(null), R = (0, Z.useRef)({
		readOnly: a,
		shared: de,
		busy: null,
		toggle: () => {},
		fetch: () => {},
		remove: () => {}
	});
	R.current = {
		readOnly: a,
		shared: de,
		busy: u.busy,
		toggle: (e, t) => void u.run(`enabled-${e.id}`, (n) => en(e.id, t, n), () => void Cr()),
		fetch: (e) => void u.run(`check-${e.id}`, (t) => Ge(t, [e.id]), () => void Cr()),
		remove: (e) => void Ar([e], async () => {
			await Vt(e.id), o(X("follow:feedSources.removedOne", { name: $(e) })), Cr();
		})
	};
	let me = (0, Z.useMemo)(() => {
		let e = et(), t = (e) => () => E[e] || e;
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Q.jsx)(ke, {
					table: e.table,
					label: X("follow:feedSources.selectPage"),
					page: !0
				}),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					isSelected: e.row.getIsSelected(),
					onChange: (t) => e.row.toggleSelected(t),
					"aria-label": X("follow:shared.selectNamed", { name: $(e.row.original) })
				})
			}),
			e.accessor($, {
				id: "name",
				header: t("name"),
				cell: (e) => {
					let t = Or(e.row.original, R.current.shared);
					return /* @__PURE__ */ (0, Q.jsxs)("span", {
						className: "flex items-center gap-2 whitespace-nowrap text-body-medium text-text-primary",
						children: [
							/* @__PURE__ */ (0, Q.jsx)(Dr, { source: e.row.original }),
							e.getValue(),
							t ? /* @__PURE__ */ (0, Q.jsx)(Pn, { name: t }) : null
						]
					});
				}
			}),
			e.accessor((e) => Xe(e, "kind_label"), {
				id: "kind",
				header: t("kind"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "whitespace-nowrap",
					children: e.getValue()
				})
			}),
			e.accessor((e) => e.url, {
				id: "origin",
				header: t("origin"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("a", {
					href: e.getValue(),
					target: "_blank",
					rel: "noopener noreferrer",
					title: X("follow:followDetail.viewOnSite"),
					className: "max-w-full text-text-primary underline-offset-2 hover:underline",
					children: [/* @__PURE__ */ (0, Q.jsx)(xe, {
						site: wr(e.row.original),
						label: Tr(e.getValue())
					}), /* @__PURE__ */ (0, Q.jsx)(K, {
						"aria-hidden": !0,
						className: "size-(--icon-inline) shrink-0"
					})]
				})
			}),
			e.accessor((e) => e.last_error ? X("follow:feedSources.fetchFailed") : e.enabled ? X("follow:shared.enabled") : X("follow:shared.paused"), {
				id: "status",
				header: t("status"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(Er, { source: e.row.original })
			}),
			e.accessor((e) => e.interval_minutes, {
				id: "interval",
				header: t("interval"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "whitespace-nowrap",
					children: ut(e.getValue())
				})
			}),
			e.accessor((e) => e.last_fetched_at && Date.parse(e.last_fetched_at) || 0, {
				id: "fetched",
				header: t("fetched"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: e.row.original.last_fetched_at ? Ot(e.row.original.last_fetched_at) : X("follow:feedSources.neverFetched")
				})
			}),
			e.accessor((e) => e.last_new_count, {
				id: "fresh",
				header: t("fresh"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: X("follow:feedSources.itemCount", { count: e.getValue() })
				})
			}),
			e.display({
				id: "actions",
				header: t("actions"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, Q.jsx)(Te, {
							"aria-label": X("follow:shared.enableNamed", { name: $(e.row.original) }),
							isSelected: e.row.original.enabled,
							isDisabled: R.current.readOnly,
							onChange: (t) => R.current.toggle(e.row.original, t)
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: it,
							"aria-label": X("follow:feedSources.fetchNamed", { name: $(e.row.original) }),
							disabled: R.current.readOnly,
							...q(R.current.busy === `check-${e.row.original.id}`),
							onClick: () => R.current.fetch(e.row.original)
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: S,
							"aria-label": X("follow:shared.removeNamed", { name: $(e.row.original) }),
							disabled: R.current.readOnly,
							onClick: () => R.current.remove(e.row.original)
						})
					]
				})
			})
		]);
	}, []), V = (0, Z.useMemo)(() => Object.fromEntries([...y].map((e) => [String(e), !0])), [y]), H = wn({
		features: Sr,
		data: oe.items,
		columns: me,
		getRowId: (e) => String(e.id),
		state: {
			rowSelection: V,
			sorting: A,
			pagination: {
				pageIndex: F.page - 1,
				pageSize: k
			},
			columnOrder: d.columnOrder,
			columnVisibility: d.visibility
		},
		onColumnVisibilityChange: d.change,
		onSortingChange: (e) => {
			j(e), w(1);
		},
		enableRowSelection: !0,
		onRowSelectionChange: (e) => {
			let t = typeof e == "function" ? e(V) : e, n = new Set(Object.entries(t).filter(([, e]) => e).map(([e]) => Number(e)));
			n.size && s?.onActivate(), C(n);
		}
	}), he = () => void u.run("check", (e) => Ge(e), () => void Cr()), ge = (e) => {
		s?.onActivate(), C((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, _e = h.filter((e) => y.has(e.id)), ve = h.filter((e) => e.last_error), be = Cn((e) => h.find((t) => String(t.id) === e), (e) => {
		let t = [{
			id: "select",
			label: X(y.has(e.id) ? "follow:shared.clearSelection" : "follow:shared.selectNamed", { name: $(e) }),
			icon: U,
			run: () => ge(e.id)
		}];
		return e.url && t.unshift({
			id: "open",
			label: X("follow:sourceView.openSource"),
			icon: K,
			run: () => {
				window.open(e.url, "_blank", "noopener,noreferrer");
			}
		}), a || t.push({
			id: "fetch",
			label: X("follow:feedSources.fetchNamed", { name: $(e) }),
			icon: it,
			disabled: !!u.busy,
			run: () => R.current.fetch(e)
		}, {
			id: "enabled",
			label: X(e.enabled ? "follow:shared.pause" : "follow:shared.enable"),
			icon: e.enabled ? pe : se,
			disabled: !!u.busy,
			run: () => R.current.toggle(e, !e.enabled)
		}, {
			id: "remove",
			label: X("follow:shared.removeNamed", { name: $(e) }),
			icon: S,
			danger: !0,
			run: () => R.current.remove(e)
		}), t;
	});
	return m ? /* @__PURE__ */ (0, Q.jsx)("div", {
		className: "flex flex-col gap-3",
		children: /* @__PURE__ */ (0, Q.jsxs)("section", {
			"data-table-surface": "",
			"aria-label": X("follow:feedSources.listLabel"),
			className: He({
				padding: "none",
				className: T
			}),
			onKeyDown: be.onKeyDown,
			children: [
				be.menu,
				/* @__PURE__ */ (0, Q.jsxs)("div", {
					"data-responsive-toolbar": "",
					children: [
						/* @__PURE__ */ (0, Q.jsxs)("div", {
							"data-toolbar-heading": "",
							children: [/* @__PURE__ */ (0, Q.jsx)("h3", {
								className: "text-title-2-medium text-text-primary",
								children: X("follow:feedSources.title")
							}), /* @__PURE__ */ (0, Q.jsx)("span", {
								className: "text-body-2-regular text-text-secondary",
								children: X("follow:feedSources.summary", {
									count: h.length,
									unread: Number(m.unread) || 0
								})
							})]
						}),
						/* @__PURE__ */ (0, Q.jsx)("div", {
							"data-toolbar-search": "",
							children: /* @__PURE__ */ (0, Q.jsx)(ce, {
								fullWidth: !0,
								label: X("follow:feedSources.search"),
								value: M,
								onQuery: (e) => {
									N(e), w(1);
								}
							})
						}),
						/* @__PURE__ */ (0, Q.jsxs)("div", {
							"data-toolbar-actions": "",
							children: [
								/* @__PURE__ */ (0, Q.jsx)(c, {
									onClick: he,
									disabled: a,
									...q(u.busy === "check"),
									children: X("follow:feedSources.fetchNow")
								}),
								/* @__PURE__ */ (0, Q.jsx)(De, {
									preferences: d,
									label: X("follow:feedSources.title")
								}),
								/* @__PURE__ */ (0, Q.jsx)(x, {
									label: X("follow:feedSources.title"),
									sorting: A,
									onChange: (e) => {
										j(e), w(1);
									},
									options: [
										"name",
										"kind",
										"origin",
										"status",
										"interval",
										"fetched",
										"fresh"
									].map((e) => ({
										id: e,
										label: E[e]
									}))
								})
							]
						})
					]
				}),
				ve.length || u.error ? /* @__PURE__ */ (0, Q.jsxs)("div", {
					"data-table-notes": "",
					className: "flex flex-col gap-3",
					children: [ve.length ? /* @__PURE__ */ (0, Q.jsx)(z, {
						tone: "error",
						title: X("follow:feedSources.failedTitle", { count: ve.length }),
						detail: /* @__PURE__ */ (0, Q.jsx)("ul", {
							className: "flex flex-col gap-0.5 text-body-2-regular",
							children: ve.map((e) => /* @__PURE__ */ (0, Q.jsx)("li", {
								className: "min-w-0 truncate",
								title: Xe(e, "last_error"),
								children: X("follow:shared.labeled", {
									label: $(e),
									value: ct(Xe(e, "last_error")) || X("follow:shared.noReason")
								})
							}, e.id))
						}),
						children: X("follow:feedSources.failedBody")
					}) : null, u.error ? /* @__PURE__ */ (0, Q.jsx)(ne, { children: u.error }) : null]
				}) : null,
				/* @__PURE__ */ (0, Q.jsx)(ye, {
					visible: _e.length > 0,
					label: X("follow:feedSources.bulkActions"),
					count: X("follow:feedSources.selectedCount", { count: _e.length }),
					actions: [
						L(!0),
						L(!1),
						ue
					].map((e) => ({
						action: e,
						items: _e,
						host: le,
						disabled: a || I.isPending
					})),
					children: /* @__PURE__ */ (0, Q.jsx)(c, {
						variant: "ghost",
						size: "small",
						onClick: lt,
						children: X("follow:shared.clearSelection")
					})
				}),
				h.length ? /* @__PURE__ */ (0, Q.jsx)(ee, {
					ref: fe,
					follow: !0,
					preferences: d,
					onRowClick: (e) => ge(Number(e)),
					rectangleSelecting: y.size > 0,
					onRectangle: I.isPending ? void 0 : (e, t) => H.setRowSelection({
						...t ? V : {},
						...Object.fromEntries(e.map((e) => [e, !0]))
					}),
					children: /* @__PURE__ */ (0, Q.jsxs)(Ee, {
						"aria-label": X("follow:feedSources.title"),
						sortDescriptor: A[0] ? {
							column: A[0].id,
							direction: A[0].desc ? "descending" : "ascending"
						} : void 0,
						onSortChange: (e) => H.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
						children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [H.getHeaderGroups()[0].headers.map((e) => {
							let n = vt(e.column.columnDef.header, e.getContext());
							return /* @__PURE__ */ (0, Q.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "name",
								allowsSorting: e.column.getCanSort(),
								...d.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [oe.header(e.id, E[e.id] || e.id) ?? n, e.column.getCanSort() ? /* @__PURE__ */ (0, Q.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Q.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Q.jsx)(Oe, {
									preferences: d,
									id: e.id
								})] })
							}, e.id);
						}), /* @__PURE__ */ (0, Q.jsx)(t, {
							id: "remaining-space",
							"aria-label": X("follow:shared.rowSpacer"),
							"data-table-space": "",
							width: d.spaceWidth,
							minWidth: 0
						})] }), /* @__PURE__ */ (0, Q.jsx)(e, {
							renderEmptyState: () => X("shell:dataTable.empty"),
							children: H.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
								id: e.id,
								"data-follow-selected": e.getIsSelected() || void 0,
								"data-work-context-row": e.id,
								onContextMenu: (t) => be.onContextMenu?.(t, e.original, e.id),
								children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: vt(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
							}, e.id))
						})]
					})
				}) : null,
				h.length ? /* @__PURE__ */ (0, Q.jsx)(b, {
					label: X("follow:feedSources.footerLabel"),
					total: F.total,
					unit: X("follow:feedSources.unit"),
					pagination: {
						pageIndex: F.page - 1,
						pageSize: k
					},
					scrollTarget: fe,
					onChange: (e) => {
						ae(e.pageSize), w(e.pageIndex + 1);
					}
				}) : null,
				/* @__PURE__ */ (0, Q.jsx)("footer", {
					className: D,
					children: /* @__PURE__ */ (0, Q.jsx)("span", {
						role: "status",
						className: "mr-auto text-body-2-regular text-text-secondary",
						children: X("follow:feedSources.footerSummary", {
							unread: Number(m.unread) || 0,
							enabled: h.filter((e) => e.enabled).length,
							total: h.length
						})
					})
				})
			]
		})
	}) : l.error ? /* @__PURE__ */ (0, Q.jsx)(B, {
		titleKey: "follow:feedSources.loadFailed",
		query: l
	}) : /* @__PURE__ */ (0, Q.jsx)("div", {
		role: "status",
		"aria-label": X("follow:feedSources.loading"),
		"data-skeleton": "",
		children: /* @__PURE__ */ (0, Q.jsx)("div", {
			"aria-hidden": "true",
			inert: !0,
			dangerouslySetInnerHTML: { __html: dt() }
		})
	});
}
// src/react/follow-manage/source-list.tsx
var Mr = un({
	rowPaginationFeature: qt,
	rowSelectionFeature: Jt,
	rowSortingFeature: Xt,
	columnVisibilityFeature: Qe,
	columnOrderingFeature: Ze,
	paginatedRowModel: tt()
}), Nr = Object.fromEntries(Object.entries(d).map(([e, t]) => [t, e])), Pr = 740;
function Fr() {
	let [e, t] = (0, Z.useState)(!1), n = (0, Z.useRef)(null), r = (0, Z.useCallback)((e) => {
		if (n.current?.disconnect(), !e) {
			n.current = null;
			return;
		}
		let r = new ResizeObserver(() => t(e.clientWidth < Pr));
		r.observe(e), n.current = r, t(e.clientWidth < Pr);
	}, []);
	return (0, Z.useEffect)(() => () => n.current?.disconnect(), []), [r, e];
}
var Ir = {
	select: X("follow:shared.select"),
	author: X("follow:shared.creator"),
	source: X("follow:followFeed.filterKindSource"),
	provider: X("follow:shared.site"),
	status: X("follow:shared.status"),
	checked: X("follow:sourceList.colLastChecked"),
	actions: X("follow:shared.actions")
}, Lr = Object.entries(Ir).map(([e, t]) => ({
	id: e,
	label: t,
	width: e === "select" ? 48 : e === "source" ? 320 : e === "author" ? 240 : e === "actions" ? 208 : 184,
	min: e === "select" ? 48 : e === "actions" ? 200 : e === "source" ? 320 : 112,
	max: e === "select" ? 48 : e === "source" ? 2e3 : 800,
	flex: e === "source",
	required: e === "select" || e === "source"
})), Rr = "timestamp", zr = Object.entries(Ir).map(([e, t]) => ({
	id: e,
	label: t,
	range: e === "checked" ? Rr : void 0
}));
function Br(e, t, n, r) {
	let i = [{
		id: "select",
		label: X(t ? "follow:shared.clearSelection" : "follow:shared.selectNamed", { name: e.label }),
		icon: U,
		run: () => n(!t)
	}];
	return e.url && i.unshift({
		id: "open",
		label: X("follow:sourceView.openSource"),
		icon: K,
		run: () => {
			window.open(e.url, "_blank", "noopener,noreferrer");
		}
	}), r.readOnly || i.push({
		id: "check",
		label: X("follow:sourceList.checkNamed", { name: e.label }),
		icon: it,
		disabled: !e.enabled || r.busy,
		run: () => r.check([e.id])
	}, {
		id: "enabled",
		label: X(e.enabled ? "follow:shared.pause" : "follow:shared.enable"),
		icon: e.enabled ? pe : se,
		run: () => r.toggle(e, !e.enabled)
	}, {
		id: "remove",
		label: X("follow:sourceList.unfollow"),
		icon: S,
		danger: !0,
		run: () => r.remove(e)
	}), i;
}
function Vr({ source: e, selected: t, onToggle: n, handlers: r }) {
	let i = On(), o = () => ({
		key: e.id,
		operations: Br(e, t, n, r)
	});
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-selected": t || void 0,
		"data-follow-source-row": "",
		"data-rectangle-key": e.id,
		className: "flex min-h-16 flex-wrap items-center gap-3 px-3 py-3 max-sm:gap-x-2",
		onContextMenu: (e) => i.onContextMenu(e, o()),
		onKeyDown: (e) => {
			(e.key === "ContextMenu" || e.shiftKey && e.key === "F10") && i.onKeyDown(e, o());
		},
		onClick: (e) => {
			Ye(e, e.currentTarget) && n(!t);
		},
		children: [
			i.menu,
			/* @__PURE__ */ (0, Q.jsx)(f, {
				isSelected: t,
				onChange: n,
				"aria-label": X("follow:shared.selectNamed", { name: e.label })
			}),
			/* @__PURE__ */ (0, Q.jsxs)("span", {
				className: "flex min-w-0 grow basis-0 items-center gap-1.5",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					"data-follow-source-site": "",
					className: "flex shrink-0 items-center text-body-medium",
					children: /* @__PURE__ */ (0, Q.jsx)(Fn, { provider: e.provider })
				}), /* @__PURE__ */ (0, Q.jsx)(In, { source: e })]
			}),
			/* @__PURE__ */ (0, Q.jsx)(a, { children: e.provider_label }),
			/* @__PURE__ */ (0, Q.jsx)(Ln, { source: e }),
			e.last_error ? /* @__PURE__ */ (0, Q.jsxs)("span", {
				"data-follow-source-error": "",
				className: "flex min-w-0 basis-full gap-3 max-sm:gap-x-2 sm:order-last",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					"aria-hidden": !0,
					className: "w-4 shrink-0"
				}), /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex min-w-0 grow gap-1.5",
					children: [/* @__PURE__ */ (0, Q.jsx)("span", {
						"aria-hidden": !0,
						className: "w-(--icon-inline) shrink-0 text-body-medium"
					}), /* @__PURE__ */ (0, Q.jsx)("span", {
						className: "min-w-0 grow",
						children: /* @__PURE__ */ (0, Q.jsx)(Nn, { text: Xe(e, "last_error") })
					})]
				})]
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("span", {
				"data-follow-source-controls": "",
				className: "flex w-max max-w-full flex-none flex-wrap items-center gap-1.5 max-sm:w-full",
				children: [
					/* @__PURE__ */ (0, Q.jsx)("span", {
						className: "shrink-0 text-body-2-regular whitespace-nowrap text-text-secondary max-sm:mr-auto max-sm:text-caption-1-regular",
						children: Je(e)
					}),
					/* @__PURE__ */ (0, Q.jsx)(Te, {
						"aria-label": X("follow:shared.enableNamed", { name: e.label }),
						isSelected: e.enabled,
						isDisabled: r.readOnly,
						onChange: (t) => r.toggle(e, t)
					}),
					/* @__PURE__ */ (0, Q.jsxs)("span", {
						className: "flex shrink-0 items-center gap-1",
						children: [/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: it,
							"aria-label": X("follow:sourceList.checkNamed", { name: e.label }),
							disabled: !e.enabled || r.readOnly,
							...q(r.busy),
							onClick: () => r.check([e.id])
						}), /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: S,
							"aria-label": X("follow:shared.removeNamed", { name: e.label }),
							disabled: r.readOnly,
							onClick: () => r.remove(e)
						})]
					})
				]
			})
		]
	});
}
function Hr({ group: e, name: t, open: n, selected: r, handlers: i, onOpen: o, onToggleGroup: s, onToggle: l }) {
	let u = e.map((e) => e.id), d = e.filter((e) => e.enabled).map((e) => e.id), p = e.filter(St).length, m = Et([...new Set(e.map((e) => e.provider_label || e.provider))]), _ = `follow-author-${e[0].id}`, v = Qt(r, u);
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		"aria-label": X("follow:sourceList.groupLabel", { name: t }),
		"data-follow-author": "",
		className: "flex flex-col",
		children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
			"data-follow-author-header": !0,
			"data-open": n || void 0,
			className: "flex flex-wrap items-center gap-3 bg-background-primary-default px-3 py-2.5 max-sm:gap-x-2",
			children: [
				/* @__PURE__ */ (0, Q.jsx)(f, {
					isSelected: v.all,
					isIndeterminate: v.some && !v.all,
					onChange: s,
					"aria-label": X(v.all ? "follow:sourceList.deselectGroup" : "follow:sourceList.selectGroup", { name: t })
				}),
				/* @__PURE__ */ (0, Q.jsx)(Mn, {
					group: e,
					name: t
				}),
				/* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex min-w-0 grow basis-0 flex-col gap-1",
					children: [/* @__PURE__ */ (0, Q.jsx)("b", {
						className: "min-w-0 text-body-medium wrap-anywhere text-text-primary",
						children: t
					}), /* @__PURE__ */ (0, Q.jsxs)("span", {
						"data-follow-author-sites": "",
						className: "flex min-w-0 flex-wrap items-center gap-1 text-body-2-regular",
						title: m,
						children: [
							e.map((e) => /* @__PURE__ */ (0, Q.jsx)(Fn, { provider: e.provider }, e.id)),
							/* @__PURE__ */ (0, Q.jsx)(a, { children: X("follow:sourceList.providers", { providers: m }) }),
							p ? /* @__PURE__ */ (0, Q.jsx)(Rn, {
								controls: _,
								onPress: () => o(!0),
								className: "ml-1",
								label: X("follow:sourceList.showFailedGroup", {
									count: p,
									name: t
								}),
								children: X("follow:shared.failedCount", { count: p })
							}) : null
						]
					})]
				}),
				/* @__PURE__ */ (0, Q.jsxs)("span", {
					"data-follow-author-controls": "",
					className: "flex flex-none items-center gap-2 max-sm:w-full max-sm:justify-end",
					children: [/* @__PURE__ */ (0, Q.jsx)(c, {
						variant: "secondary",
						size: "small",
						iconOnly: !0,
						leadingIcon: it,
						"aria-label": X("follow:sourceList.checkGroup", { name: t }),
						disabled: !d.length || i.readOnly,
						...q(i.busy),
						onClick: () => i.check(d)
					}), /* @__PURE__ */ (0, Q.jsx)(c, {
						variant: "secondary",
						size: "small",
						"aria-expanded": n,
						"aria-controls": _,
						leadingIcon: h,
						"aria-label": X(n ? "follow:sourceList.collapseGroup" : "follow:sourceList.expandGroup", { name: t }),
						onClick: () => o(!n),
						children: X(n ? "follow:shared.collapse" : "follow:shared.expand")
					})]
				})
			]
		}), /* @__PURE__ */ (0, Q.jsx)(g, {
			id: _,
			open: n,
			"data-source-divider": !0,
			children: e.map((e) => /* @__PURE__ */ (0, Q.jsx)(Vr, {
				source: e,
				handlers: i,
				selected: r.has(e.id),
				onToggle: (t) => l(e.id, t)
			}, e.id))
		})]
	});
}
function Ur(a) {
	let { data: o, sort: s, dir: l, page: m, layout: g, pageSize: _, selected: y, readOnly: x, onSort: C, onPage: ne, onLayout: w, onPageSize: re, onSelected: T, toast: ie, openFollow: E } = a, D = (e, t) => T(/* @__PURE__ */ new Set([...t ? y : [], ...e.map(Number)])), O = bn(D, {
		selecting: a.selecting,
		start: "[data-source-divider]"
	}), A = o.sources, j = (0, Z.useMemo)(() => o.author_aliases || [], [o.author_aliases]), M = o.counts || {}, [N, P] = (0, Z.useState)(/* @__PURE__ */ new Set()), oe = (0, Z.useRef)(null), [se, F] = Fr(), [I, L] = (0, Z.useState)(""), ue = (0, Z.useMemo)(() => ze(A, s, l, j), [
		A,
		s,
		l,
		j
	]), de = (0, Z.useMemo)(() => dn(ue, s, l, j), [
		ue,
		s,
		l,
		j
	]), [fe, R] = (0, Z.useState)(""), pe = (0, Z.useMemo)(() => {
		let e = fe.toLocaleLowerCase();
		return e ? de.filter((t) => [
			t.author,
			t.source.label,
			t.source.provider_label,
			t.source.url || ""
		].join(" ").toLocaleLowerCase().includes(e)) : de;
	}, [de, fe]), me = Tn(pe, {
		author: {
			values: (e) => e.author,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(Mn, {
				group: t.group,
				name: e,
				small: !0
			}) })
		},
		source: {
			values: (e) => e.source.label,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(Fn, { provider: t.source.provider }) })
		},
		provider: {
			values: (e) => e.source.provider_label,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(Fn, { provider: t.source.provider }) })
		},
		status: { values: (e) => cn(e.source) },
		checked: {
			range: Rr,
			value: (e) => e.source.last_checked_at ? kn(e.source.last_checked_at).getTime() / 1e3 : null
		}
	}, () => ne(1)), B = (0, Z.useMemo)(() => {
		let e = new Set(me.items.map((e) => e.source.id));
		return ue.flatMap((t) => {
			let n = t.filter((t) => e.has(t.id));
			return n.length ? [{
				key: String(t[0].author_key || t[0].id),
				name: Be(t, j),
				sources: n
			}] : [];
		});
	}, [
		j,
		me.items,
		ue
	]), { job: V, running: ge, outcome: U, start: be } = gn({
		queryKey: k,
		taskKey: ae,
		queryFn: ({ signal: e }) => ft(e),
		start: (e) => rn(e),
		onError: (e) => L(Y(e)),
		onFinish: (e) => {
			zt(), ie(e.status === "failed" ? Tt(e, "error") || X("follow:followCheck.checkFailed") : Ke(e));
		}
	}), W = (e) => {
		ge || be.isPending || (L(""), be.mutate(e));
	}, xe = (e, t) => T(pn(y, [e], t)), Ce = (e, t) => T(pn(y, e, t)), we = _n({
		mutationFn: (e) => Ht(e),
		onSuccess: (e, t) => {
			at([t]), T(pn(y, [t], !1)), ie(X("follow:sourceList.unfollowed"));
		},
		onError: (e) => L(Y(e))
	}), G = _n({
		mutationFn: (e) => tn(e.id, e.enabled),
		onSuccess: (e, t) => {
			Pt(t.id, { enabled: t.enabled }), L("");
		},
		onError: (e) => L(Y(e))
	}), K = (e) => void $e({
		title: X("follow:sourceList.unfollow"),
		body: X("follow:sourceList.unfollowBody"),
		confirmLabel: X("follow:sourceList.unfollow"),
		danger: !0,
		holdToConfirm: !0,
		onConfirm: () => we.mutateAsync(e.id)
	}), Me = _n({
		mutationFn: async (e) => {
			let t = await At(e.ids, 4, async (t) => {
				e.action === "remove" ? await Ht(t) : await tn(t, e.action === "enabled");
			});
			return {
				...e,
				done: e.ids.filter((e, n) => t[n]?.ok),
				results: t
			};
		},
		onSuccess: (e) => {
			if (e.action === "remove") at(e.done);
			else for (let t of e.done) Pt(t, { enabled: e.action === "enabled" });
			T(pn(y, e.done, !1));
			let t = e.results.filter((e) => !e.ok);
			t.length ? L(X("follow:sourceList.bulkPartialFail", {
				failed: t.length,
				total: e.ids.length,
				error: Y(t[0]?.error)
			})) : L("");
		},
		onError: (e) => L(Y(e))
	}), Ne = _n({
		mutationFn: jt,
		onSuccess: (e) => {
			zt(), e.failed ? L(X("follow:sourceList.bulkMarkFailed", {
				failed: e.failed,
				total: e.total,
				error: Y(e.error)
			})) : L("");
		},
		onError: (e) => L(Y(e))
	}), Pe = {
		receipt: ie,
		failure: (e) => L(Y(e))
	}, Ie = (e) => ({
		key: e ? "enable" : "pause",
		label: X(e ? "follow:shared.enable" : "follow:shared.pause"),
		reversal: "undo",
		confirm: (t) => ({
			title: X(e ? "follow:sourceList.enableMany" : "follow:sourceList.pauseMany"),
			body: X(e ? "follow:sourceList.enableManyBody" : "follow:sourceList.pauseManyBody", { count: t.length })
		}),
		run: async (t) => {
			let n = t.filter((t) => A.find((e) => e.id === t)?.enabled !== e), { done: r } = await Me.mutateAsync({
				ids: n,
				action: e ? "enabled" : "paused"
			});
			return async () => {
				await At(r, 4, (t) => tn(t, !e));
				for (let t of r) Pt(t, { enabled: !e });
			};
		},
		receipt: (t) => X(e ? "follow:sourceList.bulkEnabled" : "follow:sourceList.bulkPaused", { count: t.length })
	}), Le = {
		key: "delete",
		label: X("follow:shared.delete"),
		reversal: "irreversible",
		danger: !0,
		holdToConfirm: !0,
		confirm: (e) => ({
			title: X("follow:sourceList.deleteManyTitle", { count: e.length }),
			danger: !0,
			body: X("follow:sourceList.deleteManyBody"),
			confirmLabel: X("follow:sourceList.deleteSelected")
		}),
		run: async (e) => {
			await Me.mutateAsync({
				ids: [...e],
				action: "remove"
			});
		},
		receipt: (e) => X("follow:sourceList.bulkDeleted", { count: e.length })
	}, Re = (e) => {
		let t = [];
		return {
			key: `mark-${e}`,
			label: X(e === "seen" ? "follow:sourceList.markAllWatched" : "follow:sourceList.ignoreAll"),
			reversal: "undo",
			confirm: ([t]) => e === "seen" ? {
				title: X("follow:followDetail.markSeen"),
				body: X("follow:sourceList.markWatchedBody", { count: t })
			} : {
				title: X("follow:sourceList.markIgnored"),
				body: X("follow:sourceList.markIgnoredBody", { count: t }),
				recovery: X("shell:batchFollow.ignoreRecovery")
			},
			run: async () => (t = (await Ne.mutateAsync(e)).marked, async () => {
				await mn(t), await zt();
			}),
			receipt: () => X("follow:sourceList.bulkMarked", { count: t.length })
		};
	}, Ve = (e, t) => G.mutate({
		id: e.id,
		enabled: t
	}), He = (0, Z.useRef)({
		check: W,
		toggle: Ve,
		remove: K,
		busy: !1,
		readOnly: x
	});
	He.current = {
		check: W,
		toggle: Ve,
		remove: K,
		busy: ge || be.isPending,
		readOnly: x
	};
	let Ge = He.current, Ye = Cn((e) => A.find((t) => String(t.id) === e), (e) => Br(e, y.has(e.id), (t) => xe(e.id, t), Ge)), Ze = (0, Z.useMemo)(() => {
		let e = et(), t = (e) => () => Ir[e] || e;
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Q.jsx)(ke, {
					table: e.table,
					label: X("follow:sourceList.selectPage"),
					page: !0
				}),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					isSelected: e.row.getIsSelected(),
					onChange: (t) => e.row.toggleSelected(t),
					"aria-label": X("follow:shared.selectNamed", { name: e.row.original.source.label })
				})
			}),
			e.accessor((e) => e.author, {
				id: "author",
				header: t("author"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex min-w-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, Q.jsx)(Mn, {
						group: e.row.original.group,
						name: e.row.original.author
					}), /* @__PURE__ */ (0, Q.jsx)("span", {
						className: "min-w-0 break-words",
						children: e.row.original.author
					})]
				})
			}),
			e.accessor((e) => e.source.label, {
				id: "source",
				header: t("source"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex min-w-0 flex-col gap-0.5",
					children: [/* @__PURE__ */ (0, Q.jsx)(In, { source: e.row.original.source }), e.row.original.source.last_error ? /* @__PURE__ */ (0, Q.jsx)(Nn, { text: Xe(e.row.original.source, "last_error") }) : null]
				})
			}),
			e.accessor((e) => e.source.provider_label, {
				id: "provider",
				header: t("provider"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, Q.jsx)(Fn, { provider: e.row.original.source.provider }), e.row.original.source.provider_label]
				})
			}),
			e.display({
				id: "status",
				header: t("status"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(Ln, { source: e.row.original.source })
			}),
			e.accessor((e) => e.source.last_checked_at || "", {
				id: "checked",
				header: t("checked"),
				cell: (e) => Je(e.row.original.source)
			}),
			e.display({
				id: "actions",
				header: t("actions"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, Q.jsx)(Te, {
							"aria-label": X("follow:shared.enableNamed", { name: e.row.original.source.label }),
							isSelected: e.row.original.source.enabled,
							isDisabled: Ge.readOnly,
							onChange: (t) => He.current.toggle(e.row.original.source, t)
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: it,
							"aria-label": X("follow:sourceList.checkNamed", { name: e.row.original.source.label }),
							disabled: !e.row.original.source.enabled || Ge.readOnly,
							...q(Ge.busy),
							onClick: () => He.current.check([e.row.original.source.id])
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: S,
							"aria-label": X("follow:shared.removeNamed", { name: e.row.original.source.label }),
							disabled: Ge.readOnly,
							onClick: () => He.current.remove(e.row.original.source)
						})
					]
				})
			})
		]);
	}, [Ge]), Qe = (0, Z.useMemo)(() => {
		let e = Nr[s];
		return e ? [{
			id: e,
			desc: l === "desc"
		}] : [];
	}, [s, l]), tt = (0, Z.useMemo)(() => Object.fromEntries([...y].map((e) => [String(e), !0])), [y]), J = g === "table", nt = En("follow-sources", Lr), rt = Nt(J ? me.items.length : B.length, _, m), st = wn({
		features: Mr,
		data: me.items,
		columns: Ze,
		getRowId: (e) => String(e.source.id),
		state: {
			sorting: Qe,
			rowSelection: tt,
			pagination: {
				pageIndex: rt.page - 1,
				pageSize: _
			},
			columnOrder: nt.columnOrder,
			columnVisibility: nt.visibility
		},
		onColumnVisibilityChange: nt.change,
		manualSorting: !0,
		enableRowSelection: !0,
		onSortingChange: (e) => {
			let t = (typeof e == "function" ? e(Qe) : e)[0];
			if (!t) return;
			let n = d[t.id];
			n && C(n, t.desc ? "desc" : "asc");
		},
		onRowSelectionChange: (e) => {
			let t = typeof e == "function" ? e(tt) : e;
			T(new Set(Object.entries(t).filter(([, e]) => e).map(([e]) => Number(e))));
		},
		onPaginationChange: (e) => {
			let t = {
				pageIndex: rt.page - 1,
				pageSize: _
			}, n = typeof e == "function" ? e(t) : e;
			n.pageSize === _ ? n.pageIndex !== t.pageIndex && ne(n.pageIndex + 1) : re(n.pageSize);
		}
	}), ut = st.getRowModel().rows, dt = J ? ut.map((e) => e.original.source.id) : B.slice(rt.start, rt.end).flatMap(({ sources: e }) => e.map((e) => e.id)), pt = Qt(y, dt), mt = (e) => {
		if (e === "table" === J) return;
		let t = dt[0], n = t === void 0 ? -1 : e === "table" ? me.items.findIndex((e) => e.source.id === t) : B.findIndex((e) => e.sources.some((e) => e.id === t));
		w(e, n < 0 ? 1 : Math.floor(n / _) + 1);
	}, ht = [...y], gt = We(U), _t = A.filter((e) => e.enabled && (e.last_status === "error" || e.last_status === "unauthorized")).map((e) => e.id), yt = Ue(U), bt = B.length > 0 && B.every(({ key: e }) => N.has(e));
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-table-surface": "",
		"data-follow-layout": J ? "table" : "groups",
		className: "flex flex-col",
		onKeyDown: Ye.onKeyDown,
		children: [
			Ye.menu,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				ref: se,
				"data-follow-toolbar": "",
				"data-responsive-toolbar": "",
				children: [
					/* @__PURE__ */ (0, Q.jsxs)("span", {
						"data-follow-toolbar-heading": "",
						"data-toolbar-heading": "",
						children: [/* @__PURE__ */ (0, Q.jsx)("h3", {
							className: "text-title-2-medium text-text-primary",
							children: X("follow:followManageNav.list")
						}), /* @__PURE__ */ (0, Q.jsx)("span", {
							className: "text-body-2-regular text-text-secondary",
							children: M.new ? X("follow:sourceList.sourceCountUnseen", {
								count: A.length,
								unseen: Number(M.new) || 0
							}) : X("follow:sourceList.sourceCount", { count: A.length })
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)("div", {
						"data-toolbar-search": "",
						children: /* @__PURE__ */ (0, Q.jsx)(ce, {
							fullWidth: !0,
							label: X("follow:sourceList.search"),
							value: fe,
							onQuery: (e) => {
								R(e), ne(1);
							}
						})
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						"data-follow-toolbar-actions": "",
						"data-toolbar-actions": "",
						children: [
							_t.length ? /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								disabled: x,
								...q(Ge.busy),
								onClick: () => W(_t),
								children: X("follow:sourceList.checkFailed")
							}) : null,
							/* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "primary",
								leadingIcon: it,
								disabled: x,
								"aria-label": X("follow:sourceList.checkAll"),
								iconOnly: F,
								...q(Ge.busy),
								onClick: () => W([]),
								children: X("follow:sourceList.checkAll")
							}),
							/* @__PURE__ */ (0, Q.jsxs)("span", {
								"data-follow-toolbar-controls": "",
								className: "contents",
								children: [
									/* @__PURE__ */ (0, Q.jsxs)("span", {
										"data-button-group": !0,
										role: "radiogroup",
										"aria-label": X("follow:sourceList.layout"),
										onKeyDown: Lt,
										children: [/* @__PURE__ */ (0, Q.jsx)(c, {
											variant: "ghost",
											iconOnly: !0,
											leadingIcon: je,
											"aria-label": le[0][1],
											...Rt(!J),
											onClick: () => mt("default")
										}), /* @__PURE__ */ (0, Q.jsx)(c, {
											variant: "ghost",
											iconOnly: !0,
											leadingIcon: ot,
											"aria-label": le[1][1],
											...Rt(J),
											onClick: () => mt("table")
										})]
									}),
									J ? /* @__PURE__ */ (0, Q.jsx)(De, {
										preferences: nt,
										label: X("follow:sourceList.tableLabel")
									}) : null,
									/* @__PURE__ */ (0, Q.jsxs)("span", {
										className: "flex flex-none items-center gap-2",
										children: [/* @__PURE__ */ (0, Q.jsx)(_e, {
											"aria-label": X("follow:sourceList.sortLabel"),
											prefix: X("follow:shared.sort"),
											selectedKey: s,
											onSelectionChange: (e) => {
												if (e === null) return;
												let t = String(e);
												C(t, H[t]);
											},
											children: he.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(ve, {
												id: e,
												children: t
											}, e))
										}), /* @__PURE__ */ (0, Q.jsx)(c, {
											variant: "secondary",
											iconOnly: !0,
											leadingIcon: Se,
											"data-icon-state": l === "asc" ? "a" : "b",
											"aria-label": nn(s, l),
											onClick: () => C(s, l === "asc" ? "desc" : "asc")
										})]
									}),
									J ? null : /* @__PURE__ */ (0, Q.jsx)(c, {
										variant: "secondary",
										iconOnly: F,
										leadingIcon: h,
										"aria-expanded": !bt,
										"aria-label": X(bt ? "follow:shared.expandAll" : "follow:shared.collapseAll"),
										onClick: () => P(bt ? /* @__PURE__ */ new Set() : new Set(B.map(({ key: e }) => e))),
										children: X(bt ? "follow:shared.expandAll" : "follow:shared.collapseAll")
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-table-notes": "",
				"aria-live": "polite",
				className: "flex flex-col gap-3 empty:hidden",
				children: [
					ge ? /* @__PURE__ */ (0, Q.jsx)(Ae, {
						embedded: !0,
						kind: V?.older ? Fe("feed-scrape") : Fe("follow-check"),
						label: Tt(V) || (V?.total ? X(V.older ? "follow:sourceList.backfillProgress" : "follow:sourceList.checkProgress", {
							checked: V.checked || 0,
							count: V.total
						}) : X("follow:sourceList.preparingCheck")),
						value: V?.checked,
						total: V?.total
					}) : null,
					I ? /* @__PURE__ */ (0, Q.jsx)(z, {
						tone: "error",
						title: X("follow:shared.actionFailed"),
						children: I
					}) : null,
					!ge && U?.results?.length ? /* @__PURE__ */ (0, Q.jsx)(z, {
						tone: "neutral",
						title: X("follow:followFeed.checkResults"),
						children: qe(U)
					}) : null,
					gt.length ? /* @__PURE__ */ (0, Q.jsx)(z, {
						tone: "error",
						title: X("follow:sourceList.failedTitle", { count: gt.length }),
						detail: /* @__PURE__ */ (0, Q.jsx)("ul", {
							className: "flex flex-col gap-0.5 text-body-2-regular",
							children: gt.map((e, t) => /* @__PURE__ */ (0, Q.jsx)("li", { children: X("follow:shared.labeled", {
								label: `${e.provider_label || e.provider || ""} ${e.author || e.label || e.ref || ""}`.trim(),
								value: ct(e.error || "") || X("follow:shared.noReason")
							}) }, `${e.provider || ""}-${e.ref || t}`))
						}),
						children: X("follow:sourceList.failedBody")
					}) : null,
					yt ? /* @__PURE__ */ (0, Q.jsx)(z, {
						tone: "warning",
						children: X("follow:sourceList.evidenceGap", { error: yt })
					}) : null
				]
			}),
			/* @__PURE__ */ (0, Q.jsx)(ye, {
				label: X("follow:sourceList.bulkActions"),
				visible: ht.length > 0,
				count: X("follow:sourceList.selectedCount", { count: ht.length }),
				actions: [
					Ie(!0),
					Ie(!1),
					Le
				].map((e) => ({
					action: e,
					items: ht,
					host: Pe,
					disabled: x || Me.isPending
				})),
				leading: /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: x,
					...q(Ge.busy),
					onClick: () => W(ht),
					children: X("follow:sourceList.checkSelected")
				}),
				children: /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "ghost",
					size: "small",
					onClick: lt,
					children: X("follow:shared.clearSelection")
				})
			}),
			J ? /* @__PURE__ */ (0, Q.jsx)(ee, {
				ref: oe,
				follow: !0,
				preferences: nt,
				onRowClick: (e) => xe(Number(e), !y.has(Number(e))),
				rectangleSelecting: a.selecting,
				onRectangle: D,
				children: /* @__PURE__ */ (0, Q.jsxs)(Ee, {
					"aria-label": X("follow:sourceList.tableLabel"),
					sortDescriptor: Qe[0] ? {
						column: Qe[0].id,
						direction: Qe[0].desc ? "descending" : "ascending"
					} : void 0,
					onSortChange: (e) => st.setSorting([{
						id: String(e.column),
						desc: e.direction === "descending"
					}]),
					children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [st.getHeaderGroups()[0].headers.map((e) => {
						let n = e.column.id in d, r = vt(e.column.columnDef.header, e.getContext());
						return /* @__PURE__ */ (0, Q.jsx)(t, {
							id: e.id,
							allowsSorting: n,
							isRowHeader: e.column.id === "source",
							...nt.columnProps(e.id),
							children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [e.id === "select" ? r : n ? /* @__PURE__ */ (0, Q.jsxs)("span", {
								className: "flex items-center gap-0.5",
								children: [me.header(e.id, Ir[e.id] || e.id) ?? r, /* @__PURE__ */ (0, Q.jsx)("span", {
									"data-sort-indicator": !0,
									"data-direction": t || void 0,
									children: /* @__PURE__ */ (0, Q.jsx)(p, {})
								})]
							}) : me.header(e.id, Ir[e.id] || e.id) ?? r, /* @__PURE__ */ (0, Q.jsx)(Oe, {
								preferences: nt,
								id: e.id
							})] })
						}, e.id);
					}), /* @__PURE__ */ (0, Q.jsx)(t, {
						id: "remaining-space",
						"aria-label": X("follow:shared.rowSpacer"),
						"data-table-space": "",
						width: nt.spaceWidth,
						minWidth: 0
					})] }), /* @__PURE__ */ (0, Q.jsx)(e, {
						renderEmptyState: () => X("follow:sourceList.pageEmpty"),
						children: ut.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
							id: e.id,
							"data-follow-selected": e.getIsSelected() || void 0,
							"data-work-context-row": e.original.source.id,
							onContextMenu: (t) => Ye.onContextMenu?.(t, e.original.source, String(e.original.source.id)),
							children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: vt(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
						}, e.id))
					})]
				})
			}) : /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
				/* @__PURE__ */ (0, Q.jsx)("div", {
					className: "px-3 empty:hidden",
					children: /* @__PURE__ */ (0, Q.jsx)(v, {
						filters: me.values,
						columns: zr,
						onRemove: me.clear,
						valueLabel: (e, t) => t || X("cleanup:shared.none")
					})
				}),
				/* @__PURE__ */ (0, Q.jsxs)("div", {
					"data-follow-groups-head": "",
					className: "flex items-center gap-3 border-y border-separator-border bg-background-secondary-default px-3 py-2.5 min-h-11.25 text-body-medium text-text-tertiary",
					children: [/* @__PURE__ */ (0, Q.jsx)(f, {
						isSelected: pt.all,
						isIndeterminate: pt.some && !pt.all,
						isDisabled: !dt.length,
						onChange: (e) => Ce(dt, e),
						"aria-label": X("follow:sourceList.selectPage")
					}), /* @__PURE__ */ (0, Q.jsx)("span", { children: X("follow:sourceList.selectPageShort") })]
				}),
				B.length ? null : /* @__PURE__ */ (0, Q.jsx)(te, {
					icon: u,
					title: X("follow:sourceList.pageEmpty"),
					children: null
				}),
				/* @__PURE__ */ (0, Q.jsx)("div", {
					"data-follow-groups": "",
					"data-rectangle-gutter": B.length ? "" : void 0,
					className: "flex flex-col",
					...O,
					children: B.slice(rt.start, rt.end).map(({ key: e, name: t, sources: n }) => /* @__PURE__ */ (0, Q.jsx)(Hr, {
						group: n,
						name: t,
						handlers: Ge,
						selected: y,
						open: !N.has(e),
						onOpen: (t) => {
							let n = new Set(N);
							t ? n.delete(e) : n.add(e), P(n);
						},
						onToggleGroup: (e) => Ce(n.map((e) => e.id), e),
						onToggle: xe
					}, e))
				})
			] }),
			/* @__PURE__ */ (0, Q.jsx)(b, {
				label: X("follow:followManageNav.list"),
				total: rt.total,
				pagination: {
					pageIndex: rt.page - 1,
					pageSize: _
				},
				scrollTarget: J ? oe : void 0,
				unit: X(J ? "follow:followOverview.sourceUnit" : "follow:sourceList.creatorUnit"),
				pageUnit: X(J ? "follow:followOverview.itemUnit" : "follow:followOverview.creatorUnit"),
				onChange: (e) => {
					e.pageSize === _ ? st.setPageIndex(e.pageIndex) : st.setPageSize(e.pageSize);
				}
			}),
			M.new ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-follow-summary": "",
				className: "-mx-6 -mb-5 flex flex-wrap items-center gap-2 border-t border-separator-border rounded-b-2xl bg-card-footer px-6 py-4 max-sm:-mx-4 max-sm:px-4",
				children: [
					/* @__PURE__ */ (0, Q.jsx)("span", {
						className: "mr-auto text-body-2-regular text-text-secondary",
						children: X("follow:sourceList.markSummary", {
							unwatched: Number(M.new) || 0,
							watched: Number(M.seen) || 0,
							saved: Number(M.saved) || 0,
							ignored: Number(M.ignored) || 0
						})
					}),
					/* @__PURE__ */ (0, Q.jsx)(c, {
						variant: "secondary",
						size: "small",
						onClick: E,
						children: X("follow:sourceList.seeUpdates")
					}),
					["seen", "ignored"].map((e) => {
						let t = Re(e);
						return /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							disabled: x,
							...q(Ne.isPending),
							onClick: () => void Zt(t, [Number(M.new) || 0], Pe).catch(Pe.failure),
							children: t.label
						}, e);
					})
				]
			}) : null
		]
	});
}
// src/react/follow-manage/measured-reading.tsx
var Wr = {
	creators: [
		X("follow:followOverview.creators"),
		X("follow:followOverview.creatorUnit"),
		ue
	],
	enabled: [
		X("follow:followOverview.enabledSources"),
		"",
		u
	],
	failed: [
		X("follow:followCheck.checkFailed"),
		X("follow:followOverview.sourceUnit"),
		V
	],
	updates: [
		X("follow:followOverview.unwatchedUpdates"),
		X("follow:followOverview.itemUnit"),
		An
	],
	subscriptions: [
		X("follow:feedSources.footerLabel"),
		X("follow:followOverview.actressUnit"),
		wt
	],
	releases: [
		X("follow:followOverview.unwatchedReleases"),
		X("follow:followOverview.itemUnit"),
		Ne
	]
}, Gr = (e) => `<span class="skeleton skeleton-text" style="width:${e}"></span>`;
function Kr({ field: e, figure: t, total: n, failed: r = !1, accent: i, href: a, onOpen: o }) {
	let [s, c, l] = Wr[e];
	if (t === void 0 && !r) return /* @__PURE__ */ (0, Q.jsx)("div", {
		"data-measured-reading": e,
		role: "status",
		"aria-busy": "true",
		"aria-label": X("follow:followOverview.loading", { term: s }),
		children: /* @__PURE__ */ (0, Q.jsx)("div", {
			"aria-hidden": "true",
			inert: !0,
			dangerouslySetInnerHTML: { __html: sn(s, Gr, !1, !1) }
		})
	});
	let u = t === void 0 ? X("follow:shared.notFound") : e === "enabled" ? `${t.toLocaleString()} / ${(n ?? 0).toLocaleString()}` : `${t.toLocaleString()} ${c}`, d = /* @__PURE__ */ (0, Q.jsx)(zn, {
		label: s,
		icon: l,
		accent: i,
		figure: u
	});
	return a ? /* @__PURE__ */ (0, Q.jsx)("a", {
		href: a,
		"data-measured-reading": e,
		"data-stat-host": "",
		className: on(),
		children: d
	}) : o ? /* @__PURE__ */ (0, Q.jsx)(we, {
		onPress: o,
		attrs: { "data-measured-reading": e },
		children: d
	}) : /* @__PURE__ */ (0, Q.jsx)("div", {
		"data-measured-reading": e,
		children: d
	});
}
// src/react/follow-manage/follow-manage-page.tsx
var qr = (e) => M.some(([t]) => t === e);
function Jr(e) {
	let { route: t, savePreference: n, toast: r, openFollow: i, readOnly: a, readOnlyMessage: o, writerUrl: s } = e, [d, f] = (0, Z.useState)(qr(e.tab) ? e.tab : "list"), [p, m] = (0, Z.useState)(Math.max(1, Math.floor(e.page) || 1)), [h, g] = (0, Z.useState)(() => Kt(e.sort, e.dir).sort), [_, v] = (0, Z.useState)(() => Kt(e.sort, e.dir).dir), [y, b] = (0, Z.useState)(Ct(e.layout) ? e.layout : "default"), [ee, x] = (0, Z.useState)(Mt(e.pageSize)), [S, C] = (0, Z.useState)(/* @__PURE__ */ new Set()), [ne, T] = (0, Z.useState)(/* @__PURE__ */ new Set()), ie = vn(() => {
		C(/* @__PURE__ */ new Set()), T(/* @__PURE__ */ new Set());
	});
	(0, Z.useEffect)(() => {
		(S.size || ne.size) && st();
	}, [S, ne]);
	let E = yn({
		queryKey: j,
		queryFn: ({ signal: e }) => ht(e)
	}), D = yn({
		queryKey: A,
		queryFn: ({ signal: e }) => pt(e)
	}), O = yn({
		queryKey: re,
		queryFn: ({ signal: e }) => mt(e)
	}), k = E.data || { sources: [] }, ae = D.data || {
		root: "",
		providers: []
	}, N = k.sources;
	(0, Z.useEffect)(() => {
		C((e) => {
			let t = Dt(e, N);
			return t.size === e.size ? e : t;
		});
	}, [N]);
	let P = (e) => {
		let n = e.sort ?? h, r = e.dir ?? _;
		t({
			tab: e.tab ?? d,
			page: e.page ?? p,
			sort: n === "checked" ? "" : n,
			dir: r === H[n] ? "" : r
		});
	}, oe = xt(N), se = N.filter(St).length, F = N.filter((e) => e.enabled).length, ce = (ae.providers || []).filter((e) => e.requirement === "required" && !nt(e)).length, I = new Set((O.data?.sources || []).map((e) => e.entity_id ?? `source-${e.id}`)).size, le = !(!E.data || !O.data || N.length || I), L = (e) => {
		d !== "list" && (f("list"), P({ tab: "list" })), requestAnimationFrame(() => {
			let t = document.getElementById(e);
			if (!t) return;
			let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			t.scrollIntoView({
				behavior: n ? "auto" : "smooth",
				block: "start"
			}), t.focus({ preventScroll: !0 });
		});
	};
	return /* @__PURE__ */ (0, Q.jsxs)(jn, { children: [
		a ? /* @__PURE__ */ (0, Q.jsx)(z, {
			tone: "warning",
			title: X("follow:followManagePage.readOnly"),
			extra: s ? /* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-2-regular",
				children: /* @__PURE__ */ (0, Q.jsx)(w, {
					href: s,
					children: X("follow:followManagePage.goToPrimary")
				})
			}) : void 0,
			children: o
		}) : null,
		/* @__PURE__ */ (0, Q.jsxs)("div", {
			className: ge,
			"aria-label": X("follow:followManagePage.overview"),
			children: [
				/* @__PURE__ */ (0, Q.jsx)(Kr, {
					field: "creators",
					accent: 0,
					figure: E.data ? oe.length : void 0,
					failed: E.isError,
					onOpen: () => L("follow-source-list")
				}),
				/* @__PURE__ */ (0, Q.jsx)(Kr, {
					field: "enabled",
					accent: 1,
					figure: E.data ? F : void 0,
					total: N.length,
					failed: E.isError,
					onOpen: () => L("follow-source-list")
				}),
				/* @__PURE__ */ (0, Q.jsx)(Kr, {
					field: "failed",
					accent: 3,
					figure: E.data ? se : void 0,
					failed: E.isError,
					onOpen: () => L("follow-source-list")
				}),
				/* @__PURE__ */ (0, Q.jsx)(Kr, {
					field: "updates",
					accent: 2,
					figure: E.data ? k.counts?.new || 0 : void 0,
					failed: E.isError,
					href: "/follow"
				}),
				/* @__PURE__ */ (0, Q.jsx)(Kr, {
					field: "subscriptions",
					accent: 4,
					figure: O.data ? I : void 0,
					failed: O.isError,
					onOpen: () => L("follow-feed-list")
				}),
				/* @__PURE__ */ (0, Q.jsx)(Kr, {
					field: "releases",
					accent: 0,
					figure: O.data ? O.data.unread || 0 : void 0,
					failed: O.isError,
					href: "/jav"
				})
			]
		}),
		/* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "flex flex-col gap-6",
			children: [
				/* @__PURE__ */ (0, Q.jsx)("div", {
					"data-section-nav": !0,
					children: /* @__PURE__ */ (0, Q.jsx)(Ce, {
						group: "follow",
						label: X("follow:followManagePage.sectionTabs"),
						value: d,
						panelPrefix: "follow",
						sectionItems: !0,
						tabs: M.map(([e, t]) => ({
							value: e,
							label: t
						})),
						className: "",
						itemClassName: "cursor-pointer whitespace-nowrap",
						onChange: (e) => {
							C(/* @__PURE__ */ new Set()), T(/* @__PURE__ */ new Set()), f(e), P({ tab: e });
						}
					})
				}),
				d === "list" ? /* @__PURE__ */ (0, Q.jsxs)("div", {
					role: "tabpanel",
					id: "follow-panel-list",
					"aria-labelledby": "follow-tab-list",
					className: "flex flex-col gap-4",
					children: [
						le ? /* @__PURE__ */ (0, Q.jsx)(te, {
							icon: u,
							title: X("follow:sourceList.empty"),
							actions: a ? void 0 : /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "primary",
								size: "small",
								onClick: () => {
									f("add"), P({ tab: "add" });
								},
								children: X("follow:followFeed.addFollow")
							}),
							children: X("follow:followManagePage.emptyBody")
						}) : null,
						!le && (I > 0 || O.isError) ? /* @__PURE__ */ (0, Q.jsx)("div", {
							id: "follow-feed-list",
							tabIndex: -1,
							className: "scroll-mt-20 outline-none",
							children: /* @__PURE__ */ (0, Q.jsx)(jr, {
								readOnly: a,
								toast: r,
								selection: {
									ids: ne,
									onChange: T,
									onActivate: () => C(/* @__PURE__ */ new Set())
								}
							})
						}) : null,
						/* @__PURE__ */ (0, Q.jsx)("div", {
							id: "follow-source-list",
							tabIndex: -1,
							className: "scroll-mt-20 outline-none",
							children: E.data ? N.length > 0 && /* @__PURE__ */ (0, Q.jsx)(Ur, {
								data: k,
								sort: h,
								dir: _,
								page: p,
								layout: y,
								pageSize: ee,
								selected: S,
								selecting: ie,
								readOnly: a,
								toast: r,
								openFollow: i,
								onSort: (e, t) => {
									g(e), v(t), m(1), P({
										sort: e,
										dir: t,
										page: 1
									});
								},
								onPage: (e) => {
									m(e), P({ page: e });
								},
								onSelected: (e) => {
									C(e), T(/* @__PURE__ */ new Set());
								},
								onLayout: (e, t) => {
									b(e), n({ layout: e }), t !== p && (m(t), P({ page: t }));
								},
								onPageSize: (e) => {
									x(e), m(1), n({ pageSize: e }), P({ page: 1 });
								}
							}) : E.isError ? /* @__PURE__ */ (0, Q.jsx)(z, {
								tone: "error",
								title: X("follow:followManagePage.listFailed"),
								action: /* @__PURE__ */ (0, Q.jsx)(c, {
									variant: "secondary",
									size: "small",
									onClick: () => void E.refetch(),
									children: X("catalog:shared.retryNow")
								}),
								children: Y(E.error)
							}) : /* @__PURE__ */ (0, Q.jsx)("div", {
								role: "status",
								"aria-label": X("follow:followManagePage.listLoading"),
								"data-skeleton": "",
								children: /* @__PURE__ */ (0, Q.jsx)("div", {
									"aria-hidden": "true",
									inert: !0,
									dangerouslySetInnerHTML: { __html: bt({
										followLayout: y,
										followSort: h,
										followDir: _,
										followPageSize: ee
									}) }
								})
							})
						})
					]
				}) : null,
				d === "add" ? /* @__PURE__ */ (0, Q.jsxs)("div", {
					role: "tabpanel",
					id: "follow-panel-add",
					"aria-labelledby": "follow-tab-add",
					className: "flex flex-col gap-8",
					children: [
						D.data && E.data ? /* @__PURE__ */ (0, Q.jsx)(er, {
							data: k,
							credentials: ae,
							readOnly: a,
							toast: r
						}) : D.isError || E.isError ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [D.isError ? /* @__PURE__ */ (0, Q.jsx)(z, {
							tone: "error",
							title: X("follow:followManagePage.credentialsFailed"),
							action: /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => void D.refetch(),
								children: X("catalog:shared.retryNow")
							}),
							children: Y(D.error)
						}) : null, E.isError ? /* @__PURE__ */ (0, Q.jsx)(z, {
							tone: "error",
							title: X("follow:followManagePage.listFailed"),
							action: /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => void E.refetch(),
								children: X("catalog:shared.retryNow")
							}),
							children: Y(E.error)
						}) : null] }) : /* @__PURE__ */ (0, Q.jsx)("div", {
							role: "status",
							"aria-label": X("follow:followManagePage.credentialsLoading"),
							"data-skeleton": "",
							className: "skeleton-sheen h-32 rounded-lg"
						}),
						/* @__PURE__ */ (0, Q.jsx)(cr, {
							readOnly: a,
							toast: r,
							initialName: new URLSearchParams(location.search).get("performer") || "",
							onAdded: () => {
								O.refetch(), f("list"), P({ tab: "list" });
							}
						}),
						E.data ? /* @__PURE__ */ (0, Q.jsx)(xr, {
							groups: k.author_aliases || [],
							readOnly: a,
							toast: r,
							suggestions: k.alias_suggestions || [],
							sources: k.sources
						}) : null
					]
				}) : null
			]
		}),
		/* @__PURE__ */ (0, Q.jsx)("div", { children: /* @__PURE__ */ (0, Q.jsx)(l, {
			variant: "secondary",
			href: "/settings/subscriptions",
			children: ce ? X("follow:followManagePage.feedSettingsPending", { count: ce }) : X("follow:followManagePage.feedSettings")
		}) })
	] });
}
export { Jr as FollowManagePage };

//# debugId=5961b069-c4e1-4ad1-8436-4387d5ab1206