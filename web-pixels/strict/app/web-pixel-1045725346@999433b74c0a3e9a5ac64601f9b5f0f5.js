(() => {
    var q = Object.create;
    var T = Object.defineProperty,
        G = Object.defineProperties,
        Q = Object.getOwnPropertyDescriptor,
        Z = Object.getOwnPropertyDescriptors,
        tt = Object.getOwnPropertyNames,
        E = Object.getOwnPropertySymbols,
        et = Object.getPrototypeOf,
        B = Object.prototype.hasOwnProperty,
        at = Object.prototype.propertyIsEnumerable;
    var A = (t, e, n) => e in t ? T(t, e, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: n
        }) : t[e] = n,
        I = (t, e) => {
            for (var n in e || (e = {})) B.call(e, n) && A(t, n, e[n]);
            if (E)
                for (var n of E(e)) at.call(e, n) && A(t, n, e[n]);
            return t
        },
        b = (t, e) => G(t, Z(e));
    var p = (t, e) => () => (t && (e = t(t = 0)), e);
    var nt = (t, e) => () => (e || t((e = {
        exports: {}
    }).exports, e), e.exports);
    var ot = (t, e, n, r) => {
        if (e && typeof e == "object" || typeof e == "function")
            for (let c of tt(e)) !B.call(t, c) && c !== n && T(t, c, {
                get: () => e[c],
                enumerable: !(r = Q(e, c)) || r.enumerable
            });
        return t
    };
    var rt = (t, e, n) => (n = t != null ? q(et(t)) : {}, ot(e || !t || !t.__esModule ? T(n, "default", {
        value: t,
        enumerable: !0
    }) : n, t));
    var m = (t, e, n) => new Promise((r, c) => {
        var _ = d => {
                try {
                    g(n.next(d))
                } catch (h) {
                    c(h)
                }
            },
            w = d => {
                try {
                    g(n.throw(d))
                } catch (h) {
                    c(h)
                }
            },
            g = d => d.done ? r(d.value) : Promise.resolve(d.value).then(_, w);
        g((n = n.apply(t, e)).next())
    });
    var C, J = p(() => {
        C = "WebPixel::Render"
    });
    var k, R = p(() => {
        J();
        k = t => shopify.extend(C, t)
    });
    var V = p(() => {
        R()
    });
    var $ = p(() => {
        V()
    });

    function j(t, e = 0) {
        return (s[t[e + 0]] + s[t[e + 1]] + s[t[e + 2]] + s[t[e + 3]] + "-" + s[t[e + 4]] + s[t[e + 5]] + "-" + s[t[e + 6]] + s[t[e + 7]] + "-" + s[t[e + 8]] + s[t[e + 9]] + "-" + s[t[e + 10]] + s[t[e + 11]] + s[t[e + 12]] + s[t[e + 13]] + s[t[e + 14]] + s[t[e + 15]]).toLowerCase()
    }
    var s, F = p(() => {
        s = [];
        for (let t = 0; t < 256; ++t) s.push((t + 256).toString(16).slice(1))
    });

    function N() {
        if (!O) {
            if (typeof crypto == "undefined" || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
            O = crypto.getRandomValues.bind(crypto)
        }
        return O(it)
    }
    var O, it, H = p(() => {
        it = new Uint8Array(16)
    });
    var st, P, L = p(() => {
        st = typeof crypto != "undefined" && crypto.randomUUID && crypto.randomUUID.bind(crypto), P = {
            randomUUID: st
        }
    });

    function ct(t, e, n) {
        if (P.randomUUID && !e && !t) return P.randomUUID();
        t = t || {};
        let r = t.random || (t.rng || N)();
        if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, e) {
            n = n || 0;
            for (let c = 0; c < 16; ++c) e[n + c] = r[c];
            return e
        }
        return j(r)
    }
    var U, M = p(() => {
        L();
        H();
        F();
        U = ct
    });
    var X = p(() => {
        M()
    });

    function dt(t) {
        let e = 0;
        for (let n = 0; n < t.length; n++) {
            let r = t.charCodeAt(n);
            e = (e << 5) - e + r, e |= 0
        }
        return Math.abs(e)
    }

    function z(t, e) {
        return dt(t) % 100 <= e
    }
    var K = p(() => {
        "use strict"
    });
    var Y = nt(S => {
        "use strict";
        $();
        X();
        K();
        var W = "vf_action_taken",
            lt = (t, e) => {
                let n = {
                        "ramdevstore1.myshopify.com": 60,
                        "eat-anytime.myshopify.com": 50,
                        "zero-harm.myshopify.com": 50,
                        "dr-vaidya.myshopify.com": 50
                    },
                    r = n[e] !== void 0 ? n[e] : 100;
                return z(t, r)
            },
            ut = (t, e, n, r, c) => {
                var v, D, a, o;
                let _ = {
                    Accept: "text/plain",
                    "Content-Type": "application/json"
                };
                r == null && (r = {});
                let w = U(),
                    g = b(I({}, t), {
                        context: t.context ? b(I({}, t.context), {
                            window: void 0
                        }) : void 0
                    }),
                    d;
                e ? d = lt(e, n) ? 1 : 2 : d = 3;
                let h = JSON.stringify([{
                    event: t.name,
                    properties: I({
                        payload: g,
                        token: "0527017678af18a1b91e3e8869a0acf8",
                        time: Date.now(),
                        distinct_id: e,
                        $insert_id: w,
                        verifast_uid: e,
                        verifast_index: n,
                        prefered_language: ((D = (v = t == null ? void 0 : t.context) == null ? void 0 : v.navigator) == null ? void 0 : D.language) || "unknown",
                        browser_languages: ((o = (a = t == null ? void 0 : t.context) == null ? void 0 : a.navigator) == null ? void 0 : o.languages) || [],
                        event_name: t.name,
                        a_b_visible: d,
                        a_b_visible_new: d
                    }, c)
                }]);
                fetch(`https://webhook-gateway.verifast.ai/api/track/shopify?sender=webpixel&index_name=${n}&event=${t.name}`, {
                    method: "POST",
                    headers: _,
                    body: h
                }).then(i => i.text()).then(i => console.log(i)).catch(i => console.error("Error:", i))
            };
        k(c => m(S, [c], function*({
            analytics: t,
            browser: e,
            settings: n,
            init: r
        }) {
            t.subscribe("all_events", a => m(S, null, function*() {
                let o = yield v(), i = yield g("verifast-customer-data"), l = r.data.cart, {
                    verifastIndexName: u
                } = n;
                yield d({
                    event_name: a.name,
                    url: r.context.window.location.href,
                    timestamp: a.timestamp
                });
                let f = yield D(), x = yield _();
                ut(a, o, u, l, {
                    customerData: i,
                    action_taken: f,
                    customer_properties: x
                });
                try {
                    w(a.name, u, o)
                } catch (y) {
                    console.error("Error while managing user properties:", y)
                }
            })), t.subscribe("checkout_completed", a => m(S, null, function*() {
                var u;
                let o = yield v(), {
                    verifastIndexName: i
                } = n, l = {
                    index_name: i,
                    session_id: o,
                    uf_name: "shopify_order_details",
                    uf_val: JSON.stringify({
                        shopify_client_id: a.clientId,
                        email: a.data.checkout.email,
                        order_id: (u = a.data.checkout.order) == null ? void 0 : u.id,
                        event_data: a.data
                    })
                };
                yield d({
                    event_name: a.name,
                    url: r.context.window.location.href,
                    timestamp: a.timestamp
                })
            })), t.subscribe("product_added_to_cart", a => m(S, null, function*() {
                var f, x, y;
                let o = yield v(), i = (f = r.data.cart) != null ? f : {
                    lines: []
                }, {
                    verifastIndexName: l
                } = n;
                i.lines = ((x = i.lines) != null ? x : []).concat((y = a.data.cartLine) != null ? y : []);
                let u = {
                    index_name: l,
                    session_id: o,
                    cart_data: i,
                    uf_name: "product_added_to_cart",
                    uf_val: JSON.stringify({
                        shopify_client_id: a.clientId,
                        event_data: a.data
                    })
                };
                yield d({
                    event_name: a.name,
                    url: r.context.window.location.href,
                    timestamp: a.timestamp
                })
            }));

            function _() {
                return m(this, null, function*() {
                    let a = yield e.localStorage.getItem("verifast-user-permanent-data");
                    if (!a) return {
                        visitedDays: [],
                        eventCount: 0,
                        hasTalkedToBot: !1,
                        hasPlacedAnOrder: !1
                    };
                    try {
                        return JSON.parse(a)
                    } catch (o) {
                        return {
                            visitedDays: [],
                            eventCount: 0,
                            hasTalkedToBot: !1,
                            hasPlacedAnOrder: !1
                        }
                    }
                })
            }

            function w(a, o, i) {
                return m(this, null, function*() {
                    let l = yield _(), u = new Date().toISOString().slice(0, 10), f = l.visitedDays || [];
                    f.includes(u) || f.push(u), l.visitedDays = f, l.eventCount = l.eventCount + 1, yield e.localStorage.setItem("verifast-user-permanent-data", JSON.stringify(l)), a === "checkout_completed" && (l.hasPlacedAnOrder = !0), a === "chat_started" && (l.hasTalkedToBot = !0), yield e.localStorage.setItem("verifast-user-permanent-data", JSON.stringify(l))
                })
            }

            function g(a) {
                return m(this, null, function*() {
                    return yield e.cookie.get(a)
                })
            }

            function d(a) {
                return m(this, null, function*() {
                    try {
                        let o = yield e.localStorage.getItem("verifast-events");
                        if (!o) o = [];
                        else if (typeof o == "string") try {
                            o = JSON.parse(o)
                        } catch (i) {
                            o = []
                        } else o = [];
                        o.push(a), o.length > 30 && (o = o.slice(-30)), yield e.localStorage.setItem("verifast-events", JSON.stringify(o))
                    } catch (o) {
                        console.error("Error while appending events to local storage:", o)
                    }
                })
            }

            function h() {
                let a = new Date,
                    o = a.getFullYear(),
                    i = String(a.getMonth() + 1).padStart(2, "0"),
                    l = String(a.getDate()).padStart(2, "0"),
                    u = String(a.getHours()).padStart(2, "0"),
                    x = ("10000000-1000-4000-8000" + -1e11).replace(/[018]/g, y => (y ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> y / 4).toString(16)).replace(/-/g, "").substring(0, 16);
                return `${o}${i}${l}${u}-${x}`
            }

            function v() {
                return m(this, null, function*() {
                    let a = yield e.localStorage.getItem("verifast-session-id");
                    return a || (a = h(), yield e.localStorage.setItem("verifast-session-id", a)), a
                })
            }

            function D() {
                return m(this, null, function*() {
                    let a = JSON.parse((yield e.localStorage.getItem(W)) || "{}"),
                        o = Date.now();
                    for (let i in a)(o - a[i].timestamp) / 1e3 > (a[i].ttl || 3600) && delete a[i];
                    return yield e.localStorage.setItem(W, JSON.stringify(a)), a
                })
            }
        }))
    });
    var Jt = rt(Y());
})();