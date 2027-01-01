(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "a1d27775-ead7-40dd-a91e-c8ca329dc829", e._sentryDebugIdIdentifier = "sentry-dbid-a1d27775-ead7-40dd-a91e-c8ca329dc829");
	} catch {}
})();
import { $fe21c36db05242bb$export$d7b12c4107be0d61 as e, AMANE_BRIDGE_CHECK_URL as t, AMANE_BRIDGE_KEY as n, AMANE_BRIDGE_REBUILD_URL as r, ActionSpinner as i, ApiError as a, Button as o, CHECK_ALL_KEY as s, COVER_JOB_KEY as c, CUSTOM_SOURCES_KEY as l, CUSTOM_SOURCES_URL as u, Checkbox as d, CodeBlock as f, Disclosure as p, ErrorText as m, ExternalLink as h, Fact as g, FactList as _, FieldLabel as v, FileDropField as ee, Footer as y, Help as b, Input as x, IssueRow as S, JAVDB_BROWSER_LOGIN_URL as te, LinkButton as C, Note as w, QueryErrorNote as T, Rows as ne, SCRAPING_CHECK_ALL_URL as E, SCRAPING_CHECK_URL as D, SCRAPING_COVER_URL as O, SCRAPING_KEY as k, SCRAPING_SETTINGS_URL as re, SEGMENT as ie, SEGMENTED_TRACK as ae, Section as A, SectionToc as oe, SegmentedRadioGroup as se, Select$1 as ce, SelectField as le, SelectItem$1 as ue, SettingsCard as de, SettingsRow as fe, SiteMark as pe, Stack as j, StatusLabel as M, TaskProgress as N, __toESM as P, activityKind as me, apiSend as F, busyProps as I, checkText as he, codedText as L, composingKey as R, confirmModal as ge, errorMessage as z, esc as B, fetchAmaneBridge as V, fetchCheckAllJob as H, fetchCoverJob as U, fetchCustomSources as W, fetchSources as _e, i2 as ve, interfaceLanguage as ye, jobText as G, joinList as be, momentText as xe, partsLabel as K, queryClient as Se, require_jsx_runtime as Ce, require_react as q, serverLabel as we, t as J, useAction as Y, useBackgroundJob as X, useMutation as Z, useQuery as Te } from "./peach-app.js";
import { ConnectionStatus as Ee } from "./peach-app.connection-status-C8hVIgjG.js";
import { Page as De } from "./peach-app.page-QAncjzM1.js";
import { ManualSourceLogin as Oe, SourceBrowserLoginButton as ke, SourceBrowserLoginStatus as Ae, sourceBrowserLoginUrl as je, useSourceBrowserLogin as Me } from "./peach-app.source-browser-login-CwtkSKTI.js";
// src/react/scraping/custom-sources.tsx
var Q = /* @__PURE__ */ P(q(), 1), $ = Ce(), Ne = [
	["code", J("manage:shared.code")],
	["title", J("manage:shared.title")],
	["studio", J("manage:customSources.fieldStudio")],
	["series", J("manage:shared.series")],
	["release_date", J("manage:shared.releaseDate")],
	["performers", J("manage:customSources.fieldPerformers")],
	["tags", J("manage:customSources.fieldTags")]
], Pe = [
	["censored", J("manage:customSources.typeCensored")],
	["amateur", J("manage:customSources.typeAmateur")],
	["uncensored", J("manage:shared.uncensored")],
	["fc2", "FC2"],
	["kmib", J("manage:customSources.typeKoreanMib")],
	["other", J("manage:shared.other")],
	["unsure", J("manage:customSources.typeUnverifiedCode")],
	["unknown", J("manage:shared.unknown")]
], Fe = () => ({
	name: "",
	endpoint: "",
	enabled: !1,
	fields: {
		code: "id",
		title: "title"
	},
	content_types: ["censored"]
});
function Ie({ receipt: e }) {
	let [t, n] = (0, Q.useState)(null), r = Te({
		queryKey: l,
		queryFn: ({ signal: e }) => W(e)
	}), i = Y(), a = (e) => Se.setQueryData(l, e), s = !!(r.isPending || r.error || r.data?.items.length || i.error), c = /* @__PURE__ */ (0, $.jsx)(o, {
		variant: "secondary",
		onClick: () => n(Fe()),
		children: /* @__PURE__ */ (0, $.jsx)("span", {
			"data-copy-key": "manage.customSources.addSource",
			children: J("manage:customSources.addSource")
		})
	});
	return /* @__PURE__ */ (0, $.jsxs)(A, {
		id: "custom-sources",
		title: J("manage:customSources.title"),
		children: [
			s ? /* @__PURE__ */ (0, $.jsxs)(j, { children: [
				r.isPending ? /* @__PURE__ */ (0, $.jsxs)("div", {
					role: "status",
					"data-skeleton": "",
					"aria-label": J("manage:customSources.loading"),
					className: "flex min-h-9 items-center gap-3",
					"aria-busy": "true",
					children: [/* @__PURE__ */ (0, $.jsx)("span", {
						className: "skeleton-sheen h-3.5 w-1/3 rounded-sm",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, $.jsx)("span", {
						className: "skeleton-sheen ml-auto h-8 w-24 rounded-lg",
						"aria-hidden": "true"
					})]
				}) : null,
				r.error ? /* @__PURE__ */ (0, $.jsx)(T, {
					titleKey: "manage:customSources.loadFailed",
					query: r
				}) : null,
				r.data?.items.map((t) => /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "min-w-0 flex-1",
							children: t.name
						}),
						/* @__PURE__ */ (0, $.jsx)(M, {
							tone: t.enabled ? "success" : "neutral",
							children: t.enabled ? J("manage:customSources.enabled") : J("manage:customSources.disabled")
						}),
						/* @__PURE__ */ (0, $.jsx)(o, {
							variant: "secondary",
							onClick: () => n(t),
							children: J("manage:shared.edit")
						}),
						/* @__PURE__ */ (0, $.jsx)(o, {
							variant: "secondary",
							...I(i.busy === t.id),
							onClick: () => void i.run(t.id, (e) => F(u, {
								...t,
								enabled: !t.enabled
							}, "POST", e), (n) => {
								a(n), e(t.enabled ? J("manage:customSources.sourceDisabled") : J("manage:customSources.sourceEnabled"));
							}),
							children: t.enabled ? J("manage:customSources.disable") : J("manage:customSources.enable")
						}),
						/* @__PURE__ */ (0, $.jsx)(o, {
							variant: "secondary",
							onClick: () => ge({
								title: J("manage:customSources.deleteTitle"),
								body: J("manage:customSources.deleteBody", { name: B(t.name) }),
								confirmLabel: J("manage:customSources.deleteConfirm"),
								danger: !0,
								holdToConfirm: !0,
								onConfirm: async () => {
									a(await F(u, {
										action: "delete",
										id: t.id
									})), n(null), e(J("manage:customSources.deleted"));
								}
							}),
							children: J("manage:shared.delete")
						})
					]
				}, t.id)),
				i.error ? /* @__PURE__ */ (0, $.jsx)(m, { children: i.error }) : null
			] }) : null,
			t ? null : s ? /* @__PURE__ */ (0, $.jsx)(y, { children: c }) : /* @__PURE__ */ (0, $.jsxs)(j, { children: [/* @__PURE__ */ (0, $.jsx)(b, { children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "manage.customSources.emptyGuide",
				children: J("manage:customSources.emptyGuide")
			}) }), /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex justify-end",
				children: c
			})] }),
			t ? /* @__PURE__ */ (0, $.jsx)(Le, {
				initial: t,
				cancel: () => n(null),
				saved: (t) => {
					a(t), n(null), e(J("manage:customSources.saved"));
				}
			}, t.id || "new") : null
		]
	});
}
function Le({ initial: e, cancel: t, saved: n }) {
	let [r, s] = (0, Q.useState)(e), [c, l] = (0, Q.useState)(""), [p, h] = (0, Q.useState)(""), g = (0, Q.useRef)(null), [_, ee] = (0, Q.useState)(!1), [S, te] = (0, Q.useState)(""), C = r.name.trim() ? "" : J("server:errors.customMetadata.nameLength"), w = r.endpoint.trim().replace("{code}", ""), T = !r.endpoint.includes("{code}") || /[{}]/.test(w) ? J("server:errors.customMetadata.endpointNeedsCode") : "", ne = () => requestAnimationFrame(() => g.current?.querySelector("input[aria-invalid=\"true\"]")?.focus()), E = (0, Q.useRef)(0), D = Y(), O = (e) => {
		E.current++, s((t) => ({
			...t,
			...e
		})), h("");
	};
	return /* @__PURE__ */ (0, $.jsxs)("form", {
		ref: g,
		noValidate: !0,
		"aria-label": J("manage:customSources.formLabel"),
		"aria-busy": D.busy === "preview",
		onSubmit: (e) => {
			if (e.preventDefault(), ee(!0), C || T) {
				ne();
				return;
			}
			let t = E.current;
			D.run("save", (e) => F(u, r, "POST", e), n, (e) => {
				t === E.current && ((e instanceof a ? e.body : null)?.message_code === "errors.customMetadata.endpointNotPublicHttps" ? (te(z(e)), ne()) : D.setError(z(e)));
			});
		},
		children: [/* @__PURE__ */ (0, $.jsxs)(j, { children: [
			/* @__PURE__ */ (0, $.jsx)(x, {
				label: J("manage:customSources.name"),
				value: r.name,
				maxLength: 80,
				isRequired: !0,
				validationBehavior: "aria",
				isInvalid: _ && !!C,
				hint: _ && C || void 0,
				onChange: (e) => O({ name: e })
			}),
			/* @__PURE__ */ (0, $.jsx)(x, {
				label: J("manage:customSources.endpoint"),
				value: r.endpoint,
				maxLength: 2048,
				isRequired: !0,
				validationBehavior: "aria",
				isInvalid: _ && !!(T || S),
				hint: _ && (T || S) || void 0,
				placeholder: "https://example.com/api/movies/{code}",
				onChange: (e) => {
					te(""), O({ endpoint: e });
				}
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(v, { children: J("manage:customSources.network") }), /* @__PURE__ */ (0, $.jsx)(le, {
					id: "custom-source-network",
					label: J("manage:customSources.network"),
					epoch: 0,
					value: r.network || "direct",
					options: [["direct", J("manage:processingTraffic.connectionDirect")], ["peach_proxy", J("manage:customSources.peachProxy")]],
					onPick: (e) => O({ network: e })
				})]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(v, { children: J("manage:customSources.codeFormat") }), /* @__PURE__ */ (0, $.jsx)(le, {
					id: "custom-source-code-format",
					label: J("manage:customSources.codeFormat"),
					epoch: 0,
					value: r.code_format || "original",
					options: [
						["original", J("manage:customSources.codeAsIs")],
						["lowercase", J("manage:customSources.codeLowercase")],
						["compact", J("manage:customSources.codeNoHyphens")],
						["underscore", J("manage:customSources.codeUnderscores")]
					],
					onPick: (e) => O({ code_format: e })
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(b, { children: J("manage:customSources.help") }),
			Ne.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(x, {
				label: J("manage:customSources.fieldPath", { field: t }),
				value: r.fields[e] || "",
				onChange: (t) => {
					let n = { ...r.fields };
					t ? n[e] = t : delete n[e], O({ fields: n });
				}
			}, e)),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-wrap gap-3",
				role: "group",
				"aria-label": J("manage:customSources.contentTypes"),
				children: Pe.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(d, {
					isSelected: r.content_types.includes(e),
					onChange: (t) => O({ content_types: t ? [...r.content_types, e] : r.content_types.filter((t) => t !== e) }),
					children: t
				}, e))
			}),
			/* @__PURE__ */ (0, $.jsx)(d, {
				isSelected: r.enabled,
				onChange: (e) => O({ enabled: e }),
				children: J("manage:customSources.enableSource")
			}),
			/* @__PURE__ */ (0, $.jsx)(x, {
				label: J("manage:customSources.testCode"),
				value: c,
				onChange: (e) => {
					E.current++, l(e), h("");
				},
				onKeyDown: (e) => {
					if (e.key !== "Enter" || R(e.nativeEvent)) return;
					e.preventDefault();
					let t = E.current;
					D.run("preview", (e) => F(u, {
						...r,
						code: c,
						action: "preview"
					}, "POST", e), (e) => {
						t === E.current && h(JSON.stringify(e.record, null, 2));
					}, (e) => {
						t === E.current && D.setError(z(e));
					});
				}
			}),
			D.busy === "preview" ? /* @__PURE__ */ (0, $.jsx)(b, {
				role: "status",
				children: /* @__PURE__ */ (0, $.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, $.jsx)(i, {}), J("manage:customSources.testing")]
				})
			}) : null,
			p ? /* @__PURE__ */ (0, $.jsx)(f, {
				code: p,
				language: "json",
				label: J("manage:customSources.response")
			}) : null,
			D.error ? /* @__PURE__ */ (0, $.jsx)(m, { children: D.error }) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(y, { children: [/* @__PURE__ */ (0, $.jsx)(o, {
			variant: "secondary",
			type: "button",
			onClick: t,
			children: J("manage:shared.cancel")
		}), /* @__PURE__ */ (0, $.jsx)(o, {
			type: "submit",
			...I(D.busy === "save"),
			children: J("manage:customSources.saveSource")
		})] })]
	});
}
// src/react/scraping/scraping-page.tsx
var Re = [["peach", J("manage:customSources.peachProxy")], ["direct", J("manage:sourceSettings.direct")]];
function ze(e) {
	return Re.some(([t]) => t === e) || !e ? [...Re] : [...Re, [e, e]];
}
function Be(e) {
	try {
		return new URL(e).host || e;
	} catch {
		return e;
	}
}
var Ve = [["paste", J("manage:sourceSettings.pasteCookie")], ["file", J("manage:sourceSettings.uploadFile")]], He = [k];
function Ue() {
	return /* @__PURE__ */ (0, $.jsx)(pe, { source: "github" });
}
function We({ source: t, browserAvailable: n, toast: r, open: i, onOpenChange: a }) {
	let s = t.source === "javdb", c = n && (s || t.browser_login === !0), [l, u] = (0, Q.useState)(t.network), [d, f] = (0, Q.useState)(""), [g, _] = (0, Q.useState)(""), [v, b] = (0, Q.useState)(""), [S, T] = (0, Q.useState)(Ve[0][0]), [E, O] = (0, Q.useState)(""), [A, oe] = (0, Q.useState)(null), [le, N] = (0, Q.useState)(""), P = (0, Q.useRef)(0), [me, R] = (0, Q.useState)(!1);
	function ge() {
		f(""), _(""), b(""), O(""), N(""), ++P.current, R(!1);
	}
	let B = Z({
		mutationFn: (e) => F(re, {
			source: t.source,
			network: l,
			cookie: d,
			cookies_text: v,
			revoke: e,
			...g ? { api_key: g } : {}
		}, "POST", void 0, E && !e ? oe : void 0),
		onSettled: () => oe(null),
		onSuccess: (e, n) => {
			Se.setQueryData(k, (t) => t && {
				...t,
				sources: t.sources.map((t) => t.source === e.saved.source ? e.saved : t)
			}), ge(), r(J(n ? t.accepts_api_key ? "manage:sourceSettings.apiKeyRemoved" : "manage:sourceSettings.cookieRevoked" : "manage:sourceSettings.saved"));
		}
	}), V = Z({ mutationFn: () => F(D, {
		source: t.source,
		lookup: !0
	}) }), H = Z({ mutationFn: () => F(D, {
		source: t.source,
		verify_session: !0
	}) }), U = Me(s ? te : je(t.source), c && i, He), W = me || B.isPending || V.isPending || H.isPending || U.busy, _e = (e) => {
		e.preventDefault(), W || (V.reset(), H.reset(), B.mutate(!1));
	}, G = () => {
		W || (V.reset(), H.reset(), B.mutate(!0));
	}, be = () => {
		W || (B.reset(), V.mutate());
	};
	async function xe(e) {
		let t = ++P.current;
		if (b(""), O(""), N(""), !e.name.toLowerCase().endsWith(".txt")) N(J("shell:fileTransfer.textOnly"));
		else if (e.size > 262144) N(J("manage:sourceSettings.cookieTooLarge"));
		else {
			R(!0);
			try {
				let n = await e.text();
				if (t !== P.current) return;
				b(n), O(e.name);
			} catch {
				t === P.current && N(J("manage:sourceSettings.cookieFileUnread"));
			} finally {
				t === P.current && R(!1);
			}
		}
	}
	let K = le || (B.error ? z(B.error) : "") || (V.error ? z(V.error) : "") || (H.error ? z(H.error) : "") || U.error, Ce = V.data?.results ?? [], q = H.data?.results[0], we = l === "peach" || t.accepts_cookie || t.accepts_api_key || t.browser || !!K || Ce.length > 0, Y = L(t, "label"), X = /* @__PURE__ */ (0, $.jsxs)("form", {
		"aria-label": Y,
		noValidate: !0,
		onSubmit: _e,
		className: "min-w-0 wrap-anywhere",
		children: [
			t.login ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex pb-2 pr-3",
				children: /* @__PURE__ */ (0, $.jsx)(h, {
					href: s ? new URL("/login", t.login).href : t.login,
					children: s ? J("manage:sourceSettings.javdbSignIn") : Be(t.login)
				})
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(ne, { children: /* @__PURE__ */ (0, $.jsx)(fe, {
				label: J("manage:sourceSettings.connectionMode"),
				children: /* @__PURE__ */ (0, $.jsx)(ce, {
					"aria-label": J("manage:sourceSettings.connectionMode"),
					className: "w-44 min-w-0",
					selectedKey: l,
					onSelectionChange: (e) => {
						e !== null && u(String(e));
					},
					children: ze(l).map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(ue, {
						id: e,
						children: t
					}, e))
				})
			}) }),
			t.cooldown_until && t.cooldown_until > Date.now() / 1e3 ? /* @__PURE__ */ (0, $.jsx)(w, {
				tone: "warning",
				children: /* @__PURE__ */ (0, $.jsxs)("span", {
					className: "inline-flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(M, {
						tone: "warning",
						children: J("manage:sourceSettings.coolingDown")
					}), /* @__PURE__ */ (0, $.jsx)("span", { children: J("manage:sourceSettings.retryAfter", { time: (/* @__PURE__ */ new Date(t.cooldown_until * 1e3)).toLocaleString(ye) }) })]
				})
			}) : null,
			we ? /* @__PURE__ */ (0, $.jsxs)(j, {
				divided: !0,
				children: [
					l === "peach" ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "self-start",
						children: /* @__PURE__ */ (0, $.jsx)(C, {
							href: "/settings/network#peachProxy",
							size: "small",
							trailingIcon: ve,
							children: J("manage:sourceSettings.setUpProxy")
						})
					}) : null,
					t.browser ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: J("manage:sourceSettings.browserVerification")
					}) : null,
					t.accepts_api_key ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "self-start",
							children: /* @__PURE__ */ (0, $.jsx)(M, {
								tone: t.api_key_saved ? "success" : "neutral",
								children: J(t.api_key_saved ? "manage:sourceSettings.apiKeySaved" : "manage:sourceSettings.apiKeyNotSet")
							})
						}),
						/* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							"data-copy-key": `source-settings.${t.source}.hint`,
							children: J(t.source === "theporndb" ? "manage:sourceSettings.thePornDbHint" : "manage:sourceSettings.stashDbHint")
						}),
						/* @__PURE__ */ (0, $.jsx)(x, {
							type: "password",
							label: J("manage:sourceSettings.apiKey"),
							autoComplete: "off",
							value: g,
							onChange: _
						})
					] }) : null,
					t.accepts_cookie && !t.browser ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, $.jsx)("span", {
								className: "self-start",
								children: /* @__PURE__ */ (0, $.jsx)(M, {
									tone: t.cookie_saved ? "success" : "neutral",
									children: t.cookie_saved ? J("manage:sourceSettings.cookieSaved") : J("manage:sourceSettings.cookieNotSet")
								})
							}),
							/* @__PURE__ */ (0, $.jsx)("p", {
								className: "text-body-2-regular text-text-secondary",
								children: J(s && U.data?.available ? "manage:sourceSettings.javdbSessionHint" : t.cookie_saved ? "manage:sourceSettings.signInUnverified" : "manage:sourceSettings.provideCookieHint")
							}),
							c || s ? /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, $.jsx)(ke, {
									login: U,
									disabled: W,
									onStart: H.reset
								}), s ? /* @__PURE__ */ (0, $.jsx)(o, {
									variant: "secondary",
									...I(W),
									onClick: () => {
										W || (B.reset(), H.mutate());
									},
									children: J("manage:sourceSettings.testJavdbSession")
								}) : null]
							}) : null,
							/* @__PURE__ */ (0, $.jsx)(Ae, {
								login: U,
								saved: t.cookie_saved
							}),
							q ? /* @__PURE__ */ (0, $.jsx)(w, {
								tone: q.ok ? "success" : q.kind === "unchecked" ? "neutral" : "warning",
								children: he(q, Y)
							}) : null
						]
					}), /* @__PURE__ */ (0, $.jsxs)(Oe, {
						available: c && U.data?.available,
						children: [/* @__PURE__ */ (0, $.jsx)(se, {
							"aria-label": J("manage:sourceSettings.cookieMethod"),
							value: S,
							onChange: (e) => {
								T(e), ge();
							},
							className: ae,
							children: Ve.map(([t, n]) => /* @__PURE__ */ (0, $.jsx)(e, {
								value: t,
								className: ie,
								children: n
							}, t))
						}), S === "paste" ? /* @__PURE__ */ (0, $.jsx)(x, {
							type: "password",
							label: "Cookie",
							autoComplete: "off",
							value: d,
							onChange: f
						}) : /* @__PURE__ */ (0, $.jsx)(ee, {
							label: J("manage:sourceSettings.cookieFileLabel"),
							choose: J("manage:sourceSettings.chooseFile"),
							accept: ".txt",
							name: E,
							hint: J("shell:fileTransfer.dropText"),
							disabled: W,
							uploading: !!E && B.isPending && !B.variables,
							reading: A,
							onFile: xe
						})]
					})] }) : null,
					K ? /* @__PURE__ */ (0, $.jsx)(m, { children: K }) : null,
					Ce.map((e) => {
						let n = e.kind === "unchecked" ? "neutral" : e.ok ? "success" : "error", r = e.target === "lookup" ? J(e.ok ? "manage:sourceSettings.sampleMatched" : "manage:sourceSettings.sampleFailed") : e.kind === "unchecked" ? J("manage:sourceSettings.unchecked") : e.ok ? J("manage:sourceSettings.reachable") : J("manage:sourceSettings.connectionFailed");
						return /* @__PURE__ */ (0, $.jsx)(w, {
							tone: n,
							children: /* @__PURE__ */ (0, $.jsxs)("span", {
								className: "flex flex-col items-start gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(Ee, {
									tone: n,
									children: r
								}), /* @__PURE__ */ (0, $.jsx)("span", { children: he(e, L(t, "label")) })]
							})
						}, e.label);
					})
				]
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(y, { children: [
				t.api_key_saved ? /* @__PURE__ */ (0, $.jsx)(o, {
					variant: "secondary",
					onClick: G,
					...I(W),
					children: J("manage:sourceSettings.removeApiKey")
				}) : null,
				t.accepts_cookie && t.cookie_saved ? /* @__PURE__ */ (0, $.jsx)(o, {
					variant: "secondary",
					onClick: G,
					...I(W),
					children: J("manage:sourceSettings.revokeCookie")
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(o, {
					variant: "secondary",
					onClick: be,
					...I(W),
					children: J("manage:sourceSettings.testConnection")
				}),
				/* @__PURE__ */ (0, $.jsx)(o, {
					type: "submit",
					...I(W),
					children: J("manage:shared.save")
				})
			] })
		]
	});
	return /* @__PURE__ */ (0, $.jsx)("div", {
		id: `source-${t.source}`,
		className: "[&_summary]:pr-3",
		children: /* @__PURE__ */ (0, $.jsx)(de, { children: /* @__PURE__ */ (0, $.jsx)(p, {
			isOpen: i,
			onOpenChange: a,
			trailing: !0,
			contentClassName: "pt-0",
			summary: /* @__PURE__ */ (0, $.jsxs)("span", {
				className: "flex min-w-0 items-center gap-2 py-3 pr-2 text-body-medium text-text-primary",
				children: [/* @__PURE__ */ (0, $.jsx)(pe, { source: t.source }), /* @__PURE__ */ (0, $.jsx)("span", { children: Y })]
			}),
			children: X
		}) })
	});
}
var Ge = {
	ok: "success",
	auth: "warning",
	http: "error",
	cooldown: "warning",
	network: "error",
	skipped: "neutral"
}, Ke = [
	"ok",
	"auth",
	"cooldown",
	"http",
	"network",
	"skipped"
];
function qe(e, t) {
	let n = L(e, "label");
	return t.target === "cdn" ? J("manage:connectionCheck.hdImages", { source: n }) : n;
}
function Je({ toast: e }) {
	let { job: t, running: n, start: r, query: i } = X({
		queryKey: s,
		queryFn: ({ signal: e }) => H(e),
		start: (e) => F(E, { retry_failed: e }),
		onFinish: (t) => {
			Se.invalidateQueries({
				queryKey: k,
				exact: !0
			}), t.status === "complete" && e(t.failed ? J("manage:connectionCheck.doneWithFailures", { count: t.failed }) : J("manage:connectionCheck.doneAllReachable"));
		}
	}), a = (e) => {
		e.preventDefault(), !i.data || n || r.isPending || r.mutate(!1);
	}, c = (t?.results ?? []).flatMap((e) => e.results.map((t) => ({
		source: e.source,
		name: qe(e, t),
		check: t
	}))), l = (e, t) => /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "inline-flex min-w-0 items-center gap-1.5",
		children: [/* @__PURE__ */ (0, $.jsx)(pe, { source: e }), t]
	}), u = c.filter(({ check: e }) => e.outcome === "ok"), d = c.some(({ check: e }) => e.outcome === "network" || e.outcome === "http" && e.reason !== "rate_limited"), f = c.filter(({ check: e }) => e.outcome !== "ok").sort((e, t) => Ke.indexOf(e.check.outcome) - Ke.indexOf(t.check.outcome)), m = r.error ? z(r.error) : i.error ? z(i.error) : t?.status === "failed" ? G(t, "error") || J("manage:connectionCheck.notFinished") : "", h = t?.status === "complete" && t.completed_at ? [xe((/* @__PURE__ */ new Date(t.completed_at * 1e3)).toISOString()), t.elapsed_s === void 0 ? "" : J("manage:connectionCheck.elapsed", { seconds: t.elapsed_s.toFixed(1) })].filter(Boolean).join(" · ") : "";
	return /* @__PURE__ */ (0, $.jsxs)(A, {
		id: "check-all",
		title: J("manage:connectionCheck.title"),
		onSubmit: a,
		children: [/* @__PURE__ */ (0, $.jsxs)(j, { children: [
			i.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": J("manage:connectionCheck.loadingStatus"),
				"data-skeleton": "",
				className: "skeleton-sheen h-6 rounded-md"
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(b, { children: J("manage:connectionCheck.help") }),
			n ? /* @__PURE__ */ (0, $.jsx)(N, {
				embedded: !0,
				kind: "radar",
				value: t?.checked ?? 0,
				total: t?.total ?? 0,
				label: J("manage:connectionCheck.checkedCount", {
					checked: t?.checked ?? 0,
					count: t?.total ?? 0
				})
			}) : null,
			m ? /* @__PURE__ */ (0, $.jsx)(w, {
				tone: "error",
				children: m
			}) : null,
			c.length ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: Ke.map((e) => {
					let t = c.filter(({ check: t }) => t.outcome === e).length;
					return t ? /* @__PURE__ */ (0, $.jsxs)(M, {
						tone: Ge[e],
						children: [
							L(c.find(({ check: t }) => t.outcome === e)?.check, "outcome_label"),
							" ",
							t
						]
					}, e) : null;
				})
			}) : null,
			f.length ? /* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex min-w-0 flex-col",
				children: f.map(({ source: e, name: t, check: n }) => /* @__PURE__ */ (0, $.jsx)(S, {
					title: l(e, t),
					children: /* @__PURE__ */ (0, $.jsxs)("span", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, $.jsx)(M, {
								tone: Ge[n.outcome],
								children: L(n, "outcome_label")
							}),
							n.outcome === "auth" ? /* @__PURE__ */ (0, $.jsx)("a", {
								href: `#source-${e}`,
								className: "underline",
								children: J("manage:connectionCheck.openSource")
							}) : null,
							n.message ? /* @__PURE__ */ (0, $.jsx)("span", {
								className: "text-body-2-regular text-text-secondary",
								children: L(n, "message")
							}) : null
						]
					})
				}, t))
			}) : null,
			u.length ? /* @__PURE__ */ (0, $.jsx)(p, {
				summary: J("manage:connectionCheck.reachableCount", { count: u.length }),
				children: /* @__PURE__ */ (0, $.jsx)(_, { children: u.map(({ source: e, name: t, check: n }) => /* @__PURE__ */ (0, $.jsx)(g, {
					term: l(e, t),
					children: [n.width ? `${n.width} × ${n.height}` : "", n.elapsed_s === void 0 ? "" : J("manage:connectionCheck.seconds", { seconds: n.elapsed_s.toFixed(2) })].filter(Boolean).join(" · ")
				}, t)) })
			}) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(y, {
			status: h ? J("manage:connectionCheck.lastChecked", { time: h }) : void 0,
			children: [d ? /* @__PURE__ */ (0, $.jsx)(o, {
				variant: "secondary",
				disabled: n || r.isPending,
				onClick: () => r.mutate(!0),
				children: J("manage:connectionCheck.retryFailed")
			}) : null, /* @__PURE__ */ (0, $.jsx)(o, {
				type: "submit",
				disabled: !i.data,
				...I(n || r.isPending),
				children: J("manage:connectionCheck.checkAll")
			})]
		})]
	});
}
var Ye = (e) => we(e.result_code ?? "", e.result ?? "", e.result_params), Xe = (e) => K(e.error_parts, G(e, "error"));
function Ze({ toast: e }) {
	let [t, n] = (0, Q.useState)(""), { running: r, outcome: a, start: s, query: l } = X({
		queryKey: c,
		queryFn: ({ signal: e }) => U(e),
		start: () => F(O, { code: t }),
		onFinish: (t) => {
			t.status === "complete" && e(Ye(t) || J("manage:hdCover.fetched"));
		}
	}), u = (e) => {
		e.preventDefault(), l.data && !r && !s.isPending && t.trim() && s.mutate();
	}, d = s.isPending || s.isError ? null : a, f = s.error ? z(s.error) : l.error ? z(l.error) : d?.status === "failed" ? Xe(d) || J("manage:hdCover.notFound") : "";
	return /* @__PURE__ */ (0, $.jsx)(A, {
		id: "hd-cover",
		title: J("manage:hdCover.title"),
		onSubmit: u,
		children: /* @__PURE__ */ (0, $.jsxs)(j, { children: [
			l.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": J("manage:hdCover.loadingStatus"),
				"data-skeleton": "",
				className: "skeleton-sheen h-6 rounded-md"
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "min-w-0 flex-1",
					children: /* @__PURE__ */ (0, $.jsx)(x, {
						"aria-label": J("manage:hdCover.codeLabel"),
						isRequired: !0,
						isDisabled: r,
						value: t,
						onChange: n,
						placeholder: J("manage:hdCover.codePlaceholder")
					})
				}), /* @__PURE__ */ (0, $.jsx)(o, {
					type: "submit",
					disabled: !l.data || !t.trim(),
					leadingIcon: s.isPending ? i : void 0,
					...I(r || s.isPending),
					children: J("manage:hdCover.fetchCover")
				})]
			}),
			r ? /* @__PURE__ */ (0, $.jsx)(N, {
				embedded: !0,
				kind: me("scraping-cover"),
				label: J("manage:hdCover.fetching")
			}) : null,
			f ? /* @__PURE__ */ (0, $.jsx)(w, {
				tone: "error",
				children: f
			}) : null,
			d?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(w, {
				tone: "success",
				children: Ye(d) || J("manage:hdCover.fetched")
			}) : null
		] })
	});
}
function Qe({ toast: e }) {
	let { query: a, running: s, outcome: c, start: l } = X({
		queryKey: n,
		queryFn: ({ signal: e }) => V(e),
		start: () => F(r, {}),
		jobOf: (e) => e.job,
		withJob: (e, t) => e && {
			...e,
			job: t
		},
		onFinish: (t) => {
			t.status === "complete" && e(L(t, "result") || J("manage:amaneRuntime.rebuilt"));
		}
	}), u = Z({ mutationFn: () => F(t, {}) }), d = a.data;
	if (!d) return a.error ? /* @__PURE__ */ (0, $.jsx)(A, {
		id: "amane",
		title: "amane",
		children: /* @__PURE__ */ (0, $.jsx)(j, { children: /* @__PURE__ */ (0, $.jsx)(w, {
			tone: "error",
			children: z(a.error)
		}) })
	}) : null;
	let f = s || l.isPending || u.isPending, m = l.isPending || l.isError ? null : c, v = l.error ? z(l.error) : u.error ? z(u.error) : m?.status === "failed" ? G(m, "error") || J("manage:amaneRuntime.rebuildNotFinished") : "";
	return /* @__PURE__ */ (0, $.jsxs)(A, {
		id: "amane",
		title: "amane",
		aside: /* @__PURE__ */ (0, $.jsx)(h, {
			href: d.repository,
			leadingIcon: Ue,
			children: d.repository
		}),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(_, { children: [
				/* @__PURE__ */ (0, $.jsx)(g, {
					term: J("manage:amaneRuntime.installedVersion"),
					children: d.installed_version || J("manage:amaneRuntime.notInstalled")
				}),
				/* @__PURE__ */ (0, $.jsx)(g, {
					term: J("manage:amaneRuntime.latestVersion"),
					children: u.data ? L(u.data, "latest") : J("manage:amaneRuntime.notChecked")
				}),
				/* @__PURE__ */ (0, $.jsx)(g, {
					term: J("manage:amaneRuntime.runtime"),
					children: d.installed ? J("manage:amaneRuntime.installed") : J("manage:amaneRuntime.notInstalled")
				}),
				/* @__PURE__ */ (0, $.jsx)(g, {
					term: J("manage:amaneRuntime.builtInSites"),
					children: J("manage:amaneRuntime.siteCount", { count: d.sites.length })
				})
			] }),
			/* @__PURE__ */ (0, $.jsxs)(j, {
				divided: !0,
				children: [
					d.sites.length ? /* @__PURE__ */ (0, $.jsx)(p, {
						summary: J("manage:amaneRuntime.showSites"),
						children: /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: be(d.sites.map((e) => L(e, "label")))
						})
					}) : null,
					d.problem ? /* @__PURE__ */ (0, $.jsx)(w, {
						tone: "error",
						children: d.problem
					}) : /* @__PURE__ */ (0, $.jsx)(b, { children: J("manage:amaneRuntime.help", {
						license: d.license,
						version: d.version
					}) }),
					s ? /* @__PURE__ */ (0, $.jsx)(N, {
						embedded: !0,
						kind: me("amane-bridge"),
						label: J("manage:amaneRuntime.rebuilding")
					}) : null,
					v ? /* @__PURE__ */ (0, $.jsx)(w, {
						tone: "error",
						children: v
					}) : null,
					m?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(w, {
						tone: "success",
						children: L(m, "result") || J("manage:amaneRuntime.rebuilt")
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(y, { children: [/* @__PURE__ */ (0, $.jsx)(o, {
				variant: "secondary",
				onClick: () => {
					f || u.mutate();
				},
				...I(u.isPending),
				children: J("manage:amaneRuntime.checkUpstream")
			}), /* @__PURE__ */ (0, $.jsx)(o, {
				disabled: !!d.problem,
				onClick: () => {
					f || l.mutate();
				},
				leadingIcon: l.isPending ? i : void 0,
				...I(s || l.isPending),
				children: d.installed ? J("manage:amaneRuntime.reinstall") : J("manage:amaneRuntime.install")
			})] })
		]
	});
}
var $e = [
	{
		id: "western",
		sources: [
			"stashdb",
			"theporndb",
			"vixen-network"
		]
	},
	{
		id: "japanese",
		sources: [
			"r18dev",
			"dmm",
			"prestige",
			"mgstage",
			"faleno",
			"dahlia",
			"makers",
			"1pondo",
			"javdb",
			"javbus",
			"airav",
			"avsox",
			"avbase",
			"freejavbt"
		]
	},
	{
		id: "fc2",
		sources: [
			"fc2",
			"fc2cmadb",
			"fc2ppvdb",
			"fc2club",
			"javten",
			"javarchive"
		]
	},
	{
		id: "people",
		sources: [
			"avwikidb",
			"minnano-av",
			"instagram"
		]
	},
	{
		id: "resources",
		sources: ["manko", "sukebei"]
	}
];
function et({ id: e, title: t, children: n }) {
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		id: e,
		"aria-label": t,
		className: "flex min-w-0 flex-col gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("h3", {
			className: "px-3 text-title-3-medium text-text-primary",
			children: /* @__PURE__ */ (0, $.jsx)("span", { children: t })
		}), n]
	});
}
function tt({ toast: e }) {
	let t = Te({
		queryKey: k,
		queryFn: ({ signal: e }) => _e(e)
	}), [n, r] = (0, Q.useState)(() => /* @__PURE__ */ new Set([location.hash.slice(1)])), i = (0, Q.useCallback)((e, t) => {
		e.startsWith("source-") && !e.startsWith("source-group-") && r((n) => {
			if (n.has(e) === t) return n;
			let r = new Set(n);
			return t ? r.add(e) : r.delete(e), r;
		});
	}, []);
	(0, Q.useEffect)(() => {
		let e = () => i(location.hash.slice(1), !0);
		return window.addEventListener("hashchange", e), () => window.removeEventListener("hashchange", e);
	}, [i]);
	let a = t.data;
	if (!a) return /* @__PURE__ */ (0, $.jsx)(De, { children: /* @__PURE__ */ (0, $.jsx)(w, {
		tone: "error",
		title: J("manage:scrapingSources.loadFailedTitle"),
		children: t.error ? z(t.error) : J("manage:scrapingSources.loadFailed")
	}) });
	let o = $e.map(({ id: e, sources: t }) => ({
		id: `source-group-${e}`,
		title: J(`manage:scrapingSources.groups.${e}`),
		sources: t.flatMap((e) => {
			let t = a.sources.find((t) => t.source === e);
			return t ? [t] : [];
		})
	})), s = new Set(o.flatMap((e) => e.sources.map((e) => e.source))), c = a.sources.filter((e) => !s.has(e.source));
	c.length && o.push({
		id: "source-group-other",
		title: J("manage:scrapingSources.groups.other"),
		sources: c
	});
	let l = o.filter((e) => e.sources.length), u = J("manage:scrapingSources.groups.tools");
	return /* @__PURE__ */ (0, $.jsxs)(De, { children: [/* @__PURE__ */ (0, $.jsx)("p", {
		className: "text-body-2-regular text-text-secondary",
		children: J("manage:scrapingSources.proxyHint")
	}), /* @__PURE__ */ (0, $.jsxs)(oe, {
		label: J("manage:scrapingSources.contents"),
		entries: [...l.map((e) => ({
			id: e.id,
			label: e.title
		})), {
			id: "source-tools",
			label: u
		}],
		children: [l.map((r) => /* @__PURE__ */ (0, $.jsx)(et, {
			id: r.id,
			title: r.title,
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-col gap-2",
				children: r.sources.map((r) => /* @__PURE__ */ (0, $.jsx)(We, {
					source: r,
					toast: e,
					browserAvailable: !!t.data?.browser_available,
					open: n.has(`source-${r.source}`),
					onOpenChange: (e) => i(`source-${r.source}`, e)
				}, r.source))
			})
		}, r.id)), /* @__PURE__ */ (0, $.jsx)(et, {
			id: "source-tools",
			title: u,
			children: /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-6",
				children: [
					/* @__PURE__ */ (0, $.jsx)(Je, { toast: e }),
					/* @__PURE__ */ (0, $.jsx)(Ze, { toast: e }),
					/* @__PURE__ */ (0, $.jsx)(Ie, { receipt: e }),
					/* @__PURE__ */ (0, $.jsx)("div", {
						id: "source-amane",
						children: /* @__PURE__ */ (0, $.jsx)(Qe, { toast: e })
					})
				]
			})
		})]
	})] });
}
export { tt as ScrapingPage, Be as linkHost, ze as networkOptions };

//# debugId=a1d27775-ead7-40dd-a91e-c8ca329dc829