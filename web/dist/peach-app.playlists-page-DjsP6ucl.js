(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "2195707e-f504-4fd9-8277-3e083a7c78af", e._sentryDebugIdIdentifier = "sentry-dbid-2195707e-f504-4fd9-8277-3e083a7c78af");
	} catch {}
})();
import { ActionMenu as e, ActionMenuItem as t, Button as n, EmptyFocusButton as r, EmptyState as i, IndexSearch as a, Input as o, MixCard as s, ModalFrame as c, ModalHeader as l, ObjectOrderDialog as u, PLAYLISTS_KEY as d, RetryNote as f, __toESM as p, busyProps as m, confirmModal as h, createPlaylist as g, deletePlaylist as _, errorMessage as v, fetchPlaylist as y, fetchPlaylists as b, keepPlaylist as x, posterUrl as S, recreatePlaylist as C, refreshPlaylists as w, renamePlaylist as T, reorderPlaylist as E, require_jsx_runtime as D, require_react as O, resumeAssetId as k, spriteGlyph as A, t as j, useMutation as M, useQuery as N } from "./peach-app.js";
// src/react/playlists/playlists-page.tsx
var P = /* @__PURE__ */ p(O(), 1), F = D(), I = A("ellipsis"), L = A("pencil"), R = A("trash"), z = A("playlist"), B = j("catalog:playlistsPage.nameRequired"), V = (e) => async () => {
	try {
		await e();
	} finally {
		w();
	}
};
function H({ toast: e }) {
	let [t, r] = (0, P.useState)(""), [i, a] = (0, P.useState)(""), s = M({
		mutationFn: (e) => g(e),
		onSuccess: (t) => {
			r(""), a(""), w(), e(j("catalog:playlistsPage.created"), { undo: V(() => _(t.playlist.id)) });
		},
		onError: (e) => a(v(e) || j("catalog:playlistsPage.createFailed"))
	});
	return /* @__PURE__ */ (0, F.jsxs)("form", {
		"data-playlist-create": "",
		"aria-label": j("catalog:playlistsPage.create"),
		onSubmit: (e) => {
			e.preventDefault(), s.isPending || (t.trim() ? s.mutate(t) : a(B));
		},
		className: "flex flex-wrap items-end gap-2",
		children: [/* @__PURE__ */ (0, F.jsx)("div", {
			className: "min-w-50 max-w-80 flex-1 basis-50 max-board-narrow:min-w-0 max-board-narrow:max-w-none",
			children: /* @__PURE__ */ (0, F.jsx)(o, {
				label: j("catalog:playlistsPage.newPlaylistLabel"),
				placeholder: j("catalog:playlistsPage.enterName"),
				maxLength: 80,
				value: t,
				onChange: (e) => {
					r(e), a("");
				},
				validationBehavior: "aria",
				isInvalid: !!i,
				hint: i || void 0
			})
		}), /* @__PURE__ */ (0, F.jsx)(n, {
			type: "submit",
			...m(s.isPending),
			children: j("catalog:playlistsPage.createButton")
		})]
	});
}
function U({ target: e, close: t, toast: r }) {
	let [i, a] = (0, P.useState)(""), [s, u] = (0, P.useState)(""), d = (0, P.useRef)(null);
	(0, P.useEffect)(() => {
		if (!e) return;
		a(e.name), u("");
		let t = requestAnimationFrame(() => {
			d.current?.focus(), d.current?.select();
		});
		return () => cancelAnimationFrame(t);
	}, [e]);
	let f = M({
		mutationFn: ({ row: e, value: t }) => T(e.id, t),
		onSuccess: (e, { row: n }) => {
			t(), w(), r(j("catalog:playlistsPage.renamed"), { undo: V(() => T(n.id, n.name)) });
		},
		onError: (e) => u(v(e))
	});
	return /* @__PURE__ */ (0, F.jsx)(c, {
		isOpen: !!e,
		onOpenChange: (e) => {
			e || t();
		},
		width: "form",
		children: /* @__PURE__ */ (0, F.jsxs)("form", {
			"data-playlist-rename": "",
			onSubmit: (t) => {
				if (t.preventDefault(), !e || f.isPending) return;
				let n = i.trim();
				n ? f.mutate({
					row: e,
					value: n
				}) : u(B);
			},
			className: "flex min-h-0 flex-col",
			children: [
				/* @__PURE__ */ (0, F.jsx)(l, {
					title: j("catalog:playlistsPage.editName"),
					onClose: t
				}),
				/* @__PURE__ */ (0, F.jsx)("div", {
					"data-modal-body": "footer",
					"data-modal-content": "",
					className: "overflow-y-auto",
					children: /* @__PURE__ */ (0, F.jsx)(o, {
						ref: d,
						label: j("catalog:catalogList.sortName"),
						placeholder: j("catalog:playlistsPage.enterName"),
						maxLength: 80,
						value: i,
						onChange: (e) => {
							a(e), u("");
						},
						validationBehavior: "aria",
						isInvalid: !!s,
						hint: s || void 0
					})
				}),
				/* @__PURE__ */ (0, F.jsxs)("footer", {
					"data-modal-footer": "actions",
					children: [/* @__PURE__ */ (0, F.jsx)(n, {
						variant: "secondary",
						onClick: t,
						children: j("catalog:shared.cancel")
					}), /* @__PURE__ */ (0, F.jsx)(n, {
						type: "submit",
						...m(f.isPending),
						children: j("catalog:playlistsPage.saveName")
					})]
				})
			]
		})
	});
}
function W({ name: n, onRename: r, onDelete: i, onSort: a }) {
	let o = "size-(--icon-inline) shrink-0";
	return /* @__PURE__ */ (0, F.jsxs)(e, {
		label: j("catalog:playlistsPage.menuLabel", { name: n }),
		className: "w-37.5 gap-0.5",
		trigger: /* @__PURE__ */ (0, F.jsx)("button", {
			type: "button",
			title: j("catalog:playlistsPage.moreActions"),
			"aria-label": j("catalog:playlistsPage.menuLabel", { name: n }),
			"data-playlist-menu": "",
			className: "flex size-7.5 flex-none cursor-pointer items-center justify-center rounded-2lg text-foreground-icon-secondary outline-none transition-colors hover:bg-background-primary-hover hover:text-foreground-icon-primary aria-expanded:bg-background-primary-hover aria-expanded:text-foreground-icon-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring",
			children: /* @__PURE__ */ (0, F.jsx)(I, {
				"aria-hidden": !0,
				className: "size-4.5"
			})
		}),
		children: [
			/* @__PURE__ */ (0, F.jsx)(t, {
				id: "rename",
				icon: /* @__PURE__ */ (0, F.jsx)(L, {
					"aria-hidden": !0,
					className: o
				}),
				onAction: r,
				children: j("catalog:playlistsPage.editName")
			}),
			/* @__PURE__ */ (0, F.jsx)(t, {
				id: "sort",
				icon: /* @__PURE__ */ (0, F.jsx)(z, {
					"aria-hidden": !0,
					className: o
				}),
				onAction: a,
				children: j("catalog:playlistOrder.reorder")
			}),
			/* @__PURE__ */ (0, F.jsx)(t, {
				id: "delete",
				icon: /* @__PURE__ */ (0, F.jsx)(R, {
					"aria-hidden": !0,
					className: o
				}),
				onAction: i,
				children: j("catalog:playlistsPage.delete")
			})
		]
	});
}
function G({ openPlaylist: e, openEntity: t, canFlip: o, toast: c, revision: l }) {
	let u = N({
		queryKey: d,
		queryFn: ({ signal: e }) => b(e)
	}), [p, m] = (0, P.useState)(null), [g, y] = (0, P.useState)(null), T = (0, P.useRef)(l);
	(0, P.useEffect)(() => {
		T.current !== l && (T.current = l, w());
	}, [l]);
	let E = u.data, D = E?.items ?? [], [O, M] = (0, P.useState)(""), I = O ? D.filter((e) => e.name.toLocaleLowerCase().includes(O.toLocaleLowerCase())) : D, B = (e) => {
		h({
			title: j("catalog:playlistsPage.delete"),
			body: j("catalog:playlistsPage.deleteConfirmBody"),
			confirmLabel: j("catalog:playlistsPage.delete"),
			danger: !0,
			holdToConfirm: !0,
			onConfirm: async () => {
				let t = await x(e.id);
				await _(e.id), w(), c(j("catalog:playlistsPage.deleted"), t ? { undo: V(() => C(t)) } : void 0);
			}
		});
	};
	return /* @__PURE__ */ (0, F.jsxs)("div", {
		className: "w-full pt-1 pb-10.5",
		children: [
			/* @__PURE__ */ (0, F.jsxs)("header", {
				className: "mb-4 flex items-start justify-between gap-4.5 max-board-narrow:flex-col max-board-narrow:items-stretch",
				children: [/* @__PURE__ */ (0, F.jsxs)("div", { children: [/* @__PURE__ */ (0, F.jsx)("h2", {
					className: "mb-1 text-display-4-medium! text-text-primary",
					children: j("catalog:shared.playlists")
				}), /* @__PURE__ */ (0, F.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: j("catalog:playlistsPage.description")
				})] }), /* @__PURE__ */ (0, F.jsx)(H, { toast: c })]
			}),
			/* @__PURE__ */ (0, F.jsx)("div", {
				className: "mx-auto w-full max-w-board",
				children: E ? D.length ? /* @__PURE__ */ (0, F.jsxs)(F.Fragment, { children: [
					/* @__PURE__ */ (0, F.jsx)("div", {
						className: "mb-4 flex",
						children: /* @__PURE__ */ (0, F.jsx)(a, {
							label: j("catalog:playlistsPage.search"),
							value: O,
							onQuery: M
						})
					}),
					I.length ? null : /* @__PURE__ */ (0, F.jsx)(i, {
						size: "compact",
						icon: z,
						title: j("catalog:playlistsPage.noMatches"),
						actions: /* @__PURE__ */ (0, F.jsx)(n, {
							size: "small",
							onClick: () => M(""),
							children: j("catalog:shared.clearFilters")
						}),
						children: null
					}),
					/* @__PURE__ */ (0, F.jsx)("div", {
						"data-playlist-grid": "",
						className: "card-grid-cover gap-4.5",
						children: I.map((n) => {
							let r = k(n), i = n.name.trim() || j("catalog:playlistsPage.untitled"), a = () => m(n), c = () => y(n), l = () => B(n), u = [
								{
									id: "rename",
									label: j("catalog:playlistsPage.editName"),
									icon: L,
									run: a
								},
								{
									id: "sort",
									label: j("catalog:playlistOrder.reorder"),
									icon: z,
									run: c
								},
								{
									id: "delete",
									label: j("catalog:playlistsPage.delete"),
									icon: R,
									danger: !0,
									run: l
								}
							];
							return r && u.unshift({
								id: "open",
								label: j("catalog:playlistsPage.open", { name: i }),
								icon: A("play"),
								run: () => e(n.id, r)
							}), /* @__PURE__ */ (0, F.jsx)(s, {
								"data-playlist-card": String(n.id),
								name: i,
								caption: n.source_kind === "mix" ? j("catalog:playlistsPage.savedFromMix") : j("catalog:playlistsPage.manual"),
								count: n.item_count,
								poster: n.preview_asset_id ? S(n.preview_asset_id) : null,
								flipImages: async () => (n.preview_ids || []).map(S),
								canFlip: o,
								faces: n.faces || [],
								onOpenEntity: t,
								...r ? { onOpen: () => e(n.id, r) } : {},
								openLabel: j("catalog:playlistsPage.open", { name: i }),
								contextOperations: u,
								menu: /* @__PURE__ */ (0, F.jsx)(W, {
									name: i,
									onRename: a,
									onDelete: l,
									onSort: c
								})
							}, n.id);
						})
					})
				] }) : /* @__PURE__ */ (0, F.jsx)(i, {
					icon: z,
					title: j("catalog:playlistsPage.emptyTitle"),
					actions: /* @__PURE__ */ (0, F.jsx)(r, {
						target: "[data-playlist-create] input",
						children: j("catalog:playlistsPage.create")
					}),
					children: j("catalog:playlistsPage.emptyHint")
				}) : u.isError ? /* @__PURE__ */ (0, F.jsx)(f, {
					message: v(u.error) || j("catalog:playlistsPage.loadFailed"),
					onRetry: () => void u.refetch()
				}) : null
			}),
			/* @__PURE__ */ (0, F.jsx)(U, {
				target: p,
				close: () => m(null),
				toast: c
			}),
			g ? /* @__PURE__ */ (0, F.jsx)(K, {
				row: g,
				close: () => y(null),
				toast: c
			}, g.id) : null
		]
	});
}
function K({ row: e, close: t, toast: n }) {
	let r = N({
		queryKey: ["playlist-order", e.id],
		queryFn: ({ signal: t }) => y(e.id, t),
		staleTime: 0,
		refetchOnWindowFocus: !1,
		refetchOnReconnect: !1
	}), i = r.data;
	return /* @__PURE__ */ (0, F.jsx)(u, {
		dropOnRow: !0,
		title: j("catalog:playlistOrder.dialogTitle", { name: e.name }),
		close: t,
		pending: r.isFetching || r.isPending,
		loadFailure: r.isError ? /* @__PURE__ */ (0, F.jsx)(f, {
			message: v(r.error),
			onRetry: () => void r.refetch()
		}) : null,
		items: (i?.items || []).map((e) => ({
			id: String(e.id),
			name: e.title || e.name || j("catalog:playlistOrder.fallbackName", { id: e.id })
		})),
		save: async (t) => {
			i && (await E(e.id, t.map(Number)), w(), n(j("catalog:playlistOrder.saved"), { undo: V(() => E(e.id, i.items.map((e) => e.id))) }));
		}
	});
}
export { G as PlaylistsPage };

//# debugId=2195707e-f504-4fd9-8277-3e083a7c78af