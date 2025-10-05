(() => {
    var K = Object.create;
    var j = Object.defineProperty;
    var L = Object.getOwnPropertyDescriptor;
    var Q = Object.getOwnPropertyNames;
    var V = Object.getPrototypeOf,
        Y = Object.prototype.hasOwnProperty;
    var p = (i, r) => () => (i && (r = i(i = 0)), r);
    var Z = (i, r) => () => (r || i((r = {
        exports: {}
    }).exports, r), r.exports);
    var $ = (i, r, c, f) => {
        if (r && typeof r == "object" || typeof r == "function")
            for (let d of Q(r)) !Y.call(i, d) && d !== c && j(i, d, {
                get: () => r[d],
                enumerable: !(f = L(r, d)) || f.enumerable
            });
        return i
    };
    var v = (i, r, c) => (c = i != null ? K(V(i)) : {}, $(r || !i || !i.__esModule ? j(c, "default", {
        value: i,
        enumerable: !0
    }) : c, i));
    var m = (i, r, c) => new Promise((f, d) => {
        var l = a => {
                try {
                    s(c.next(a))
                } catch (_) {
                    d(_)
                }
            },
            n = a => {
                try {
                    s(c.throw(a))
                } catch (_) {
                    d(_)
                }
            },
            s = a => a.done ? f(a.value) : Promise.resolve(a.value).then(l, n);
        s((c = c.apply(i, r)).next())
    });
    var C, R = p(() => {
        C = "WebPixel::Render"
    });
    var g, U = p(() => {
        R();
        g = i => shopify.extend(C, i)
    });
    var q = p(() => {
        U()
    });
    var z = p(() => {
        q()
    });
    var F = Z(h => {
        z();
        g(f => m(h, [f], function*({
            analytics: i,
            browser: r,
            settings: c
        }) {
            let d = "https://be552a84cd975517.easyinsights.in/shopify/",
                l = yield r.cookie.get("_ga"), n = yield r.cookie.get("_gcl_aw"), s = yield r.cookie.get("_fbp"), a = yield r.cookie.get("_fbc"), _ = yield r.cookie.get("_ei_sid"), G = yield r.cookie.get("cart");
            i.subscribe("all_events", o => m(h, null, function*() {
                var y, u, k, x, E, T, N, w, O, b, D, I, P, S, A, B, J, M, W, X;
                if (o.cid = l, o.eigid = n, o.eifbp = s, o.eifbc = a, o.ei_cart_id = G, o._ei_sid = _, r.sendBeacon(d, JSON.stringify(o)), o.name === "page_viewed" && ((k = (u = (y = o == null ? void 0 : o.context) == null ? void 0 : y.document) == null ? void 0 : u.location) != null && k.search)) {
                    let e = (T = (E = (x = o == null ? void 0 : o.context) == null ? void 0 : x.document) == null ? void 0 : E.location) == null ? void 0 : T.search;
                    if (e != null && e.startsWith("?tokenId")) {
                        o.name = "custom_order_data", o.order = {};
                        let H = "https://api.shopflo.co/public/api/v2/checkout-token/post-order-flows?token_id=" + (e == null ? void 0 : e.split("=")[1]),
                            t = yield(yield fetch(H)).json();
                        o.order.order_id = (w = (N = t == null ? void 0 : t.response) == null ? void 0 : N.order) == null ? void 0 : w.id, o.order.order_name = (b = (O = t == null ? void 0 : t.response) == null ? void 0 : O.order) == null ? void 0 : b.name, o.order.email = (I = (D = t == null ? void 0 : t.response) == null ? void 0 : D.order) == null ? void 0 : I.email, o.order.phone = (S = (P = t == null ? void 0 : t.response) == null ? void 0 : P.order) == null ? void 0 : S.phone, o.order.revenue = (B = (A = t == null ? void 0 : t.response) == null ? void 0 : A.order) == null ? void 0 : B.total_price, o.order.currency = (M = (J = t == null ? void 0 : t.response) == null ? void 0 : J.order) == null ? void 0 : M.currency, o.order.current_time = Math.floor(Date.now() / 1e3), o.order.order_date = new Date((X = (W = t == null ? void 0 : t.response) == null ? void 0 : W.order) == null ? void 0 : X.processed_at), o.order.order_time = Math.floor(o.order.order_date.getTime() / 1e3), o.order.current_time - o.order.order_time < 121 && r.sendBeacon(d, JSON.stringify(o))
                    }
                }
            }))
        }))
    });
    var no = v(F());
})();