(() => {
    var mo = Object.create;
    var to = Object.defineProperty;
    var ko = Object.getOwnPropertyDescriptor;
    var po = Object.getOwnPropertyNames;
    var _o = Object.getPrototypeOf,
        ho = Object.prototype.hasOwnProperty;
    var b = (s, c) => () => (s && (c = s(s = 0)), c);
    var go = (s, c) => () => (c || s((c = {
        exports: {}
    }).exports, c), c.exports);
    var fo = (s, c, t, C) => {
        if (c && typeof c == "object" || typeof c == "function")
            for (let n of po(c)) !ho.call(s, n) && n !== t && to(s, n, {
                get: () => c[n],
                enumerable: !(C = ko(c, n)) || C.enumerable
            });
        return s
    };
    var yo = (s, c, t) => (t = s != null ? mo(_o(s)) : {}, fo(c || !s || !s.__esModule ? to(t, "default", {
        value: s,
        enumerable: !0
    }) : t, s));
    var y = (s, c, t) => new Promise((C, n) => {
        var I = m => {
                try {
                    w(t.next(m))
                } catch (k) {
                    n(k)
                }
            },
            E = m => {
                try {
                    w(t.throw(m))
                } catch (k) {
                    n(k)
                }
            },
            w = m => m.done ? C(m.value) : Promise.resolve(m.value).then(I, E);
        w((t = t.apply(s, c)).next())
    });
    var co, so = b(() => {
        co = "WebPixel::Render"
    });
    var P, io = b(() => {
        so();
        P = s => shopify.extend(co, s)
    });
    var lo = b(() => {
        io()
    });
    var uo = b(() => {
        lo()
    });
    var eo = go(S => {
        "use strict";
        uo();
        P(({
            analytics: s,
            browser: c,
            init: t,
            settings: C
        }) => {
            var A, N;
            let n = "https://shopclips-analytics-be.ilpu2z.easypanel.host/api",
                I = () => y(null, null, function*() {
                    try {
                        return (yield c.cookie.get("_shopify_s")) || null
                    } catch (o) {
                        return console.warn("Could not read Shopify session cookie:", o), null
                    }
                }),
                E = (o = null) => {
                    var i, l, d, u, e, f, p, _, h, g;
                    let r = null,
                        a = "none";
                    return (i = o == null ? void 0 : o.customData) != null && i.cart_token ? (r = o.customData.cart_token, a = "customData.cart_token") : (l = o == null ? void 0 : o.customData) != null && l.cart_id ? (r = o.customData.cart_id, a = "customData.cart_id") : (u = (d = o == null ? void 0 : o.data) == null ? void 0 : d.cart) != null && u.token ? (r = o.data.cart.token, a = "event.data.cart.token") : (f = (e = o == null ? void 0 : o.data) == null ? void 0 : e.cart) != null && f.id ? (r = o.data.cart.id, a = "event.data.cart.id") : (_ = (p = t == null ? void 0 : t.data) == null ? void 0 : p.cart) != null && _.token ? (r = t.data.cart.token, a = "init.data.cart.token") : (g = (h = t == null ? void 0 : t.data) == null ? void 0 : h.cart) != null && g.id && (r = t.data.cart.id, a = "init.data.cart.id"), r && console.log(`\u{1F6D2} Cart token found from ${a}:`, r), r
                },
                w = (o = null) => y(null, null, function*() {
                    let r = E(o);
                    if (!r) try {
                        let a = yield c.sessionStorage.getItem("scp_real_cart_token");
                        a && (r = a)
                    } catch (a) {
                        console.warn("Could not read stored cart token:", a)
                    }
                    if (r) try {
                        yield c.sessionStorage.setItem("scp_real_cart_token", r), console.log("Found and stored real cart token:", r)
                    } catch (a) {
                        console.warn("Could not store real cart token:", a)
                    }
                    return r
                }),
                m = (o, r) => y(null, null, function*() {
                    try {
                        let a = yield fetch(`${n}/attribution/${o}`, {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(r)
                        });
                        a.ok ? console.log(`Successfully sent ${o} event to ShopClips API`) : console.error(`Failed to send ${o} event to ShopClips API:`, a.status)
                    } catch (a) {
                        console.error(`Error sending ${o} event to ShopClips API:`, a)
                    }
                }),
                k = (N = (A = t == null ? void 0 : t.data) == null ? void 0 : A.shop) == null ? void 0 : N.myshopifyDomain;
            s.subscribe("scp_video_viewed", o => y(null, null, function*() {
                var f, p, _, h, g, T;
                console.log("SCP Video viewed", o);
                let r = ((p = (f = o == null ? void 0 : o.customData) == null ? void 0 : f.customData) == null ? void 0 : p.media_id) || ((_ = o == null ? void 0 : o.customData) == null ? void 0 : _.media_id) || (o == null ? void 0 : o.media_id) || ((h = o == null ? void 0 : o.data) == null ? void 0 : h.media_id),
                    a = yield I(), i = ((T = (g = t == null ? void 0 : t.data) == null ? void 0 : g.customer) == null ? void 0 : T.id) || null;
                if (!r) {
                    console.error("Missing media_id in scp_video_viewed event", {
                        event: o,
                        customData: o == null ? void 0 : o.customData,
                        media_id: o == null ? void 0 : o.media_id,
                        data: o == null ? void 0 : o.data
                    });
                    return
                }
                if (!a) {
                    console.error("Missing Shopify session ID", {
                        event: o
                    });
                    return
                }
                let l = {
                    store_id: k,
                    session_id: a,
                    customer_id: i ? i.toString() : null,
                    media_id: r
                };
                m("video-view", l);
                let d = {
                    sessionId: a,
                    mediaId: r,
                    customerId: i,
                    timestamp: Date.now(),
                    shopDomain: k
                };
                c.sessionStorage.setItem("scp_attribution", JSON.stringify(d));
                let u = `${r},${Date.now()},${a}`,
                    e = new Date;
                e.setDate(e.getDate() + 1), c.cookie.set("scp_session", u, {
                    expires: e,
                    path: "/",
                    sameSite: "Lax"
                }), console.log("SCP video view captured:", {
                    sessionId: a,
                    mediaId: r,
                    customerId: i
                })
            })), s.subscribe("scp_cart_clicked", o => y(null, null, function*() {
                var r, a;
                console.log("SCP Cart clicked", o);
                try {
                    let i = yield I(), l = null;
                    try {
                        let u = yield c.sessionStorage.getItem("scp_attribution");
                        if (u) {
                            let e = JSON.parse(u);
                            l = e.customerId, i || (i = e.sessionId)
                        }
                    } catch (u) {
                        console.warn("Could not read attribution data:", u)
                    }
                    l = l || ((a = (r = t == null ? void 0 : t.data) == null ? void 0 : r.customer) == null ? void 0 : a.id) || null;
                    let d = (o == null ? void 0 : o.cart_token) || null;
                    if (console.log("Cart token from event customData:", d), d || (d = yield w(o), console.log("Cart token from getRealCartToken:", d)), i) {
                        let u = {
                            store_id: k,
                            session_id: i,
                            customer_id: l ? l.toString() : null,
                            cart_token: d ? d.toString() : null
                        };
                        console.log("SCP cart click data being sent:", u), m("cart-view", u), d ? console.log("SCP cart click captured with REAL cart token:", {
                            sessionId: i,
                            cartToken: d,
                            customerId: l
                        }) : console.warn("SCP cart click captured WITHOUT cart token - attribution may fail:", {
                            sessionId: i,
                            customerId: l
                        })
                    } else console.error("Missing session_id for cart click event")
                } catch (i) {
                    console.error("Error processing cart click event:", i)
                }
            })), s.subscribe("checkout_completed", o => y(null, null, function*() {
                var p, _, h, g, T, O, $, x, R, F, J, L, M, V, j, U, W, X, q, z, B, H, Y, G, K, Q, Z, v, oo, ao, ro;
                console.log("Checkout completed", o);
                let r = (_ = (p = o == null ? void 0 : o.data) == null ? void 0 : p.checkout) == null ? void 0 : _.token,
                    a = (T = (g = (h = o == null ? void 0 : o.data) == null ? void 0 : h.checkout) == null ? void 0 : g.order) == null ? void 0 : T.id,
                    i = (($ = (O = o == null ? void 0 : o.data) == null ? void 0 : O.checkout) == null ? void 0 : $.email) || ((F = (R = (x = o == null ? void 0 : o.data) == null ? void 0 : x.checkout) == null ? void 0 : R.order) == null ? void 0 : F.email),
                    l = (V = (M = (L = (J = o == null ? void 0 : o.data) == null ? void 0 : J.checkout) == null ? void 0 : L.order) == null ? void 0 : M.customer) == null ? void 0 : V.id,
                    d = ((U = (j = o == null ? void 0 : o.data) == null ? void 0 : j.checkout) == null ? void 0 : U.total_price) || ((q = (X = (W = o == null ? void 0 : o.data) == null ? void 0 : W.checkout) == null ? void 0 : X.order) == null ? void 0 : q.total_price) || ((H = (B = (z = o == null ? void 0 : o.data) == null ? void 0 : z.checkout) == null ? void 0 : B.order) == null ? void 0 : H.current_total_price) || ((G = (Y = o == null ? void 0 : o.data) == null ? void 0 : Y.checkout) == null ? void 0 : G.subtotal_price),
                    u = ((Q = (K = o == null ? void 0 : o.data) == null ? void 0 : K.checkout) == null ? void 0 : Q.currency) || ((oo = (v = (Z = o == null ? void 0 : o.data) == null ? void 0 : Z.checkout) == null ? void 0 : v.order) == null ? void 0 : oo.currency) || ((ro = (ao = o == null ? void 0 : o.data) == null ? void 0 : ao.checkout) == null ? void 0 : ro.presentment_currency),
                    e = yield I();
                if (!a || !e || !k) {
                    console.error("Missing required checkout completion data:", {
                        orderId: a,
                        sessionId: e,
                        shopDomain: k
                    });
                    return
                }
                let f = {
                    store_id: k,
                    session_id: e,
                    customer_id: l ? l.toString() : null,
                    order_id: a.toString(),
                    checkout_token: r || null,
                    customer_email: i || null,
                    order_total: d ? parseFloat(d) : null,
                    currency: u || null
                };
                try {
                    let D = yield fetch(`${n}/attribution/checkout-attribution`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(f)
                    });
                    if (!D.ok) console.error("Failed to process checkout attribution:", D.status, yield D.text());
                    else {
                        let no = yield D.json();
                        console.log("Checkout attribution processed successfully:", no)
                    }
                } catch (D) {
                    console.error("Error processing checkout attribution:", D)
                }
                console.log("Checkout completion captured:", {
                    orderId: a,
                    customerId: l || i,
                    checkoutToken: r,
                    sessionId: e,
                    orderTotal: d,
                    currency: u
                })
            }))
        })
    });
    var Oo = yo(eo());
})();