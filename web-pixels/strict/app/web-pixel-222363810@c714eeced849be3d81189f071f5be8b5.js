(() => {
    var A = Object.create;
    var C = Object.defineProperty;
    var j = Object.getOwnPropertyDescriptor;
    var I = Object.getOwnPropertyNames;
    var H = Object.getPrototypeOf,
        L = Object.prototype.hasOwnProperty;
    var f = (n, t) => () => (n && (t = n(n = 0)), t);
    var J = (n, t) => () => (t || n((t = {
        exports: {}
    }).exports, t), t.exports);
    var K = (n, t, r, o) => {
        if (t && typeof t == "object" || typeof t == "function")
            for (let e of I(t)) !L.call(n, e) && e !== r && C(n, e, {
                get: () => t[e],
                enumerable: !(o = j(t, e)) || o.enumerable
            });
        return n
    };
    var M = (n, t, r) => (r = n != null ? A(H(n)) : {}, K(t || !n || !n.__esModule ? C(r, "default", {
        value: n,
        enumerable: !0
    }) : r, n));
    var d = (n, t, r) => new Promise((o, e) => {
        var h = i => {
                try {
                    c(r.next(i))
                } catch (a) {
                    e(a)
                }
            },
            s = i => {
                try {
                    c(r.throw(i))
                } catch (a) {
                    e(a)
                }
            },
            c = i => i.done ? o(i.value) : Promise.resolve(i.value).then(h, s);
        c((r = r.apply(n, t)).next())
    });
    var S, w = f(() => {
        S = "WebPixel::Render"
    });
    var E, k = f(() => {
        w();
        E = n => shopify.extend(S, n)
    });
    var N = f(() => {
        k()
    });
    var x = f(() => {
        N()
    });
    var B = J(u => {
        "use strict";
        x();
        var O = "https://bob-magic-checkout-gateway.getbob.link",
            D = (n, t, r = "bob_user_identifier") => d(null, null, function*() {
                return new Promise((o, e) => {
                    n.sessionStorage.setItem(r, t).then(h => o(h)).catch(() => {
                        e()
                    })
                })
            }),
            G = (n, t, r, o, e) => {
                let h = {
                    phone_number: o,
                    web_pixel_id: t,
                    client_id: r,
                    event_name: n,
                    email: e
                };
                try {
                    fetch("https://shpfy-wbp.getbob.link/webpixel/popup/analytics", {
                        method: "POST",
                        body: JSON.stringify(h)
                    }).then(s => {
                        if (s.ok) return s.json();
                        throw new Error("Network response was not ok.")
                    }).catch(() => {})
                } catch (s) {}
            },
            U = (n, t = "bob_user_identifier") => d(null, null, function*() {
                return new Promise((r, o) => {
                    n.sessionStorage.getItem(t).then(e => {
                        r(!e || e === "undefined" || e === "null" || e === "true" || e === "false" ? "" : e)
                    }).catch(e => o(e))
                })
            }),
            $ = (n, t) => d(null, null, function*() {
                return new Promise((r, o) => {
                    n.sessionStorage.setItem("client_id", t).then(e => r(e)).catch(() => {
                        o()
                    })
                })
            });

        function v(n, t) {
            return console.log("[ts] generating __id"), fetch(`${O}/prod-v1/shopify/generate-id`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    clientId: t.bobClientId,
                    shopifySessionId: "shopify_session_id"
                })
            }).then(r => {
                if (!r.ok) throw new Error("Network response was not ok.");
                return r.json()
            }).then(r => {
                var o;
                return console.log("[ts] __id gen len:", (o = r.bobRzpId) == null ? void 0 : o.length), r.bobRzpId
            }).catch(r => (console.error("[ts] Error generating __id: ", r), ""))
        }

        function P(n, t, r) {
            console.log("[ts] started ", r.name);
            let o = "";
            return U(n, "bob_rzp_id").then(e => (o = e != null ? e : "", o.length > 0 ? (console.log("[ts] [ss] present"), o) : (console.log("[ts] [ss] not present"), v(n, t).then(h => (o = h, D(n, o, "bob_rzp_id"))).then(() => (console.log("[ts] [ss] set len:", o == null ? void 0 : o.length), o))))).then(e => {
                let h = t == null ? void 0 : t.bobClientId;
                if (!h) return console.log("[ts] [clientId] not found"), Promise.reject(new Error("clientId not found"));
                let s = {
                    bob_rzp_id: e,
                    clientId: h,
                    eventName: r.name,
                    data: r.data,
                    stringData: JSON.stringify(r.data),
                    page: r.context.document.location.href,
                    website: r.context.document.location.origin
                };
                return console.log("[ts] payload generated"), fetch(`${O}/push-event`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(s)
                })
            }).then(e => e.ok ? e.json() : Promise.reject(new Error("[ts] event push failed"))).then(e => e ? (console.log("[ts] event pushed"), e) : "").catch(e => (console.error("[ts] error", e), Promise.reject(e)))
        }

        function m(n, t, r, o, e) {
            return {
                data: {
                    notes: {
                        bob_rzp_id: t,
                        client_id: r.bobClientId
                    },
                    user: {
                        contact: n,
                        email: e != null ? e : ""
                    }
                },
                source: o
            }
        }

        function y(n, t, r) {
            return console.log("[ts][mbrp] cld"), U(n, "bob_rzp_id").then(o => (console.log("[ts][mbrp][ss] checking", o == null ? void 0 : o.length), (o == null ? void 0 : o.length) > 0 ? (console.log("[ts][mbrp][ss] present", o == null ? void 0 : o.length), o) : (console.log("[ts][mbrp][ss] not present"), v(n, t).then(e => (console.log("[ts][mbrp] newId", e == null ? void 0 : e.length), D(n, e, "bob_rzp_id").then(() => (console.log("[ts][mbrp][ss] set", e == null ? void 0 : e.length), e))))))).then(o => (console.log("[ts][mbrp][payload] gnrtd"), r.data.notes.bob_rzp_id = o, fetch(`${O}/prod-v1/razorpay/user-details`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(r)
            }))).then(o => o.ok ? o.json() : o.text().then(e => Promise.reject(new Error(`[ts][mbrp] HTTP ${o.status}: ${e}`)))).then(o => (console.log("[ts][mbrp][data] received", o), o)).catch(o => (console.error("[ts][mbrp] error", o), Promise.reject(o)))
        }
        E(h => d(null, [h], function*({
            analytics: n,
            settings: t,
            browser: r,
            init: o,
            _pixelInfo: e
        }) {
            console.log("web-pixel::extension loaded for clientId", t.bobClientId), $(r, t.bobClientId).then(s => console.log("web-pixel::cliwntId registered")), n.subscribe("page_viewed", s => d(null, null, function*() {
                console.log("web-pixel::[pv]"), s.context.window.location.pathname === "/" && P(r, t, s).then(c => {
                    console.log("[ts] sent")
                }).catch(c => {
                    console.error("[ts] error", c)
                })
            })), n.subscribe("product_viewed", s => d(null, null, function*() {
                console.log("web-pixel::[pv]"), P(r, t, s).then(c => {
                    console.log("[ts] sent")
                }).catch(c => {
                    console.error("[ts] error", c)
                })
            })), n.subscribe("cart_viewed", s => d(null, null, function*() {
                console.log("web-pixel::[cv]"), P(r, t, s).then(c => {
                    console.log("[ts] sent")
                }).catch(c => {
                    console.error("[ts] error", c)
                })
            })), n.subscribe("checkout_address_info_submitted", s => {
                console.log("web-pixel::checkout address info submitted");
                let {
                    phone: c,
                    email: i
                } = s.data.checkout;
                if (c) {
                    let a = m(c, "", t, "CHECKOUT_ADDRESS_INFO_SUBMITTED", i != null ? i : "");
                    y(r, t, a).then(l => {
                        console.log("[bob][ts][cais] received", l)
                    }).catch(l => {
                        console.error("[bob][ts][cais] error", l)
                    })
                }
            }), n.subscribe("checkout_contact_info_submitted", s => {
                console.log("web-pixel::checkout contact info submitted");
                let {
                    phone: c,
                    email: i
                } = s.data.checkout;
                if (c) {
                    let a = m(c, "", t, "CHECKOUT_CONTACT_INFO_SUBMITTED", i != null ? i : "");
                    y(r, t, a).then(l => {
                        console.log("[bob][ts][data] received", l)
                    }).catch(l => {
                        console.error("[bob][ts][inf][submi] error", l)
                    })
                }
            }), n.subscribe("checkout_completed", s => {
                console.log("web-pixel::checkout completed");
                let {
                    phone: c,
                    email: i
                } = s.data.checkout;
                if (c) {
                    let a = m(c, "", t, "CHECKOUT_COMPLETED", i != null ? i : "");
                    y(r, t, a).then(l => {
                        console.log("[bob][ts][data] received", l)
                    }).catch(l => {
                        console.error("[bob][ts] error", l)
                    })
                }
            }), n.subscribe("bob_identify_user", s => {
                var a, l, _, g;
                console.log("web-pixel::identify");
                let c = (l = (a = s.customData) == null ? void 0 : a.phone) != null ? l : void 0,
                    i = (g = (_ = s.customData) == null ? void 0 : _.eventName) != null ? g : void 0;
                if (c) {
                    let b = m(c, "", t, "BOB_REDIRECTION", "");
                    y(r, t, b).then(p => {
                        console.log("[bob][ts][data] received", p)
                    }).catch(p => {
                        console.error("[bob][ts] error", p)
                    })
                }
            }), n.subscribe("bob_analytics_event", s => {
                var l, _, g, b, p, T;
                let c = (_ = (l = s.customData) == null ? void 0 : l.phone) != null ? _ : void 0,
                    i = (b = (g = s.customData) == null ? void 0 : g.eventName) != null ? b : void 0,
                    a = (T = (p = s.customData) == null ? void 0 : p.email) != null ? T : void 0;
                i && G(i, s.clientId, t.bobClientId, c, a)
            })
        }))
    });
    var ne = M(B());
})();