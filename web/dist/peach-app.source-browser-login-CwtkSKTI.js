(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "4350cfd2-0812-43ae-9267-210b3988b43e", e._sentryDebugIdIdentifier = "sentry-dbid-4350cfd2-0812-43ae-9267-210b3988b43e");
	} catch {}
})();
import { Button as e, Disclosure as t, Note as n, __toESM as r, apiGet as i, apiSend as a, busyProps as o, errorMessage as s, jobText as c, queryClient as l, require_jsx_runtime as u, require_react as d, t as f, useMutation as p, useQuery as m } from "./peach-app.js";
// src/react/components/source-browser-login.tsx
var h = /* @__PURE__ */ r(d(), 1), g = u();
function _(e) {
	return `/api/source-browser-login/${encodeURIComponent(e)}`;
}
function v(e, t, n) {
	let r = ["source-browser-login", e], o = m({
		queryKey: r,
		queryFn: ({ signal: t }) => i(e, t),
		enabled: t,
		staleTime: 0,
		refetchInterval: (e) => e.state.data?.state === "waiting" && 2e3
	}), c = p({
		mutationFn: (t) => a(t ? `${e}/cancel` : e, {}),
		onSuccess: async (e) => {
			await l.cancelQueries({
				queryKey: r,
				exact: !0
			}), l.setQueryData(r, e);
		}
	}), u = t ? o.data : void 0, d = u?.state === "waiting";
	return (0, h.useEffect)(() => {
		if (u?.state === "done") for (let e of n) l.invalidateQueries({
			queryKey: e,
			exact: !0
		});
	}, [u?.state, n]), {
		data: u,
		waiting: d,
		busy: c.isPending || d,
		pending: c.isPending,
		error: c.error ? s(c.error) : "",
		send: c.mutate
	};
}
function y({ available: e, children: n }) {
	return e ? /* @__PURE__ */ (0, g.jsx)(t, {
		summary: f("manage:sourceSettings.manualCredentials"),
		children: n
	}) : /* @__PURE__ */ (0, g.jsx)(g.Fragment, { children: n });
}
function b({ login: t, disabled: n, onStart: r }) {
	return t.data?.available ? t.waiting ? /* @__PURE__ */ (0, g.jsx)(e, {
		type: "button",
		variant: "secondary",
		...o(t.pending),
		onClick: () => {
			t.pending || t.send(!0);
		},
		children: f("settings:shared.cancel")
	}) : /* @__PURE__ */ (0, g.jsx)(e, {
		type: "button",
		variant: "primary",
		...o(t.pending || !!n),
		onClick: () => {
			t.pending || n || (r?.(), t.send(!1));
		},
		children: f("manage:sourceSettings.browserSignIn")
	}) : null;
}
function x({ login: e, saved: t }) {
	let r = e.data;
	if (!r || r.state === "idle" || r.state === "done" && !t) return null;
	let i = r.state === "done" ? "success" : r.state === "waiting" ? "info" : r.state === "failed" || r.state === "timeout" ? "warning" : "neutral";
	return /* @__PURE__ */ (0, g.jsx)(n, {
		tone: i,
		children: c(r)
	});
}
export { y as ManualSourceLogin, b as SourceBrowserLoginButton, x as SourceBrowserLoginStatus, _ as sourceBrowserLoginUrl, v as useSourceBrowserLogin };

//# debugId=4350cfd2-0812-43ae-9267-210b3988b43e