(() => {
    var ct = Object.create;
    var $ = Object.defineProperty;
    var it = Object.getOwnPropertyDescriptor;
    var ut = Object.getOwnPropertyNames;
    var pt = Object.getPrototypeOf,
        at = Object.prototype.hasOwnProperty;
    var A = (t, s) => () => (t && (s = t(t = 0)), s);
    var nt = (t, s) => () => (s || t((s = {
        exports: {}
    }).exports, s), s.exports);
    var dt = (t, s, e, o) => {
        if (s && typeof s == "object" || typeof s == "function")
            for (let r of ut(s)) !at.call(t, r) && r !== e && $(t, r, {
                get: () => s[r],
                enumerable: !(o = it(s, r)) || o.enumerable
            });
        return t
    };
    var ht = (t, s, e) => (e = t != null ? ct(pt(t)) : {}, dt(s || !t || !t.__esModule ? $(e, "default", {
        value: t,
        enumerable: !0
    }) : e, t));
    var I = (t, s, e) => new Promise((o, r) => {
        var _ = i => {
                try {
                    a(e.next(i))
                } catch (p) {
                    r(p)
                }
            },
            c = i => {
                try {
                    a(e.throw(i))
                } catch (p) {
                    r(p)
                }
            },
            a = i => i.done ? o(i.value) : Promise.resolve(i.value).then(_, c);
        a((e = e.apply(t, s)).next())
    });
    var z, W = A(() => {
        z = "WebPixel::Render"
    });
    var B, G = A(() => {
        W();
        B = t => shopify.extend(z, t)
    });
    var Z = A(() => {
        G()
    });
    var D = A(() => {
        Z()
    });
    var rt = nt(F => {
        D();
        var lt = !1,
            C = null,
            V = null,
            Q = [],
            H = [],
            x = null,
            yt = "",
            q = "",
            S = "",
            ft = "0.0.21",
            Y = !0,
            K = !1,
            M = !0,
            J = null,
            U = null,
            O = null,
            et = null,
            g = null,
            w = "",
            v = "",
            ot = "",
            st = !1,
            L = !1,
            vt = function(t) {
                var s = kt(wt(It(gt(t), 8 * t.length)));
                return s.toLowerCase()
            };

        function kt(t) {
            for (var s, e = "0123456789ABCDEF", o = "", r = 0; r < t.length; r++) s = t.charCodeAt(r), o += e.charAt(s >>> 4 & 15) + e.charAt(15 & s);
            return o
        }

        function gt(t) {
            for (var s = Array(t.length >> 2), e = 0; e < s.length; e++) s[e] = 0;
            for (e = 0; e < 8 * t.length; e += 8) s[e >> 5] |= (255 & t.charCodeAt(e / 8)) << e % 32;
            return s
        }

        function wt(t) {
            for (var s = "", e = 0; e < 32 * t.length; e += 8) s += String.fromCharCode(t[e >> 5] >>> e % 32 & 255);
            return s
        }

        function It(t, s) {
            t[s >> 5] |= 128 << s % 32, t[14 + (s + 64 >>> 9 << 4)] = s;
            for (var e = 1732584193, o = -271733879, r = -1732584194, _ = 271733878, c = 0; c < t.length; c += 16) {
                var a = e,
                    i = o,
                    p = r,
                    u = _;
                o = l(o = l(o = l(o = l(o = h(o = h(o = h(o = h(o = d(o = d(o = d(o = d(o = n(o = n(o = n(o = n(o, r = n(r, _ = n(_, e = n(e, o, r, _, t[c + 0], 7, -680876936), o, r, t[c + 1], 12, -389564586), e, o, t[c + 2], 17, 606105819), _, e, t[c + 3], 22, -1044525330), r = n(r, _ = n(_, e = n(e, o, r, _, t[c + 4], 7, -176418897), o, r, t[c + 5], 12, 1200080426), e, o, t[c + 6], 17, -1473231341), _, e, t[c + 7], 22, -45705983), r = n(r, _ = n(_, e = n(e, o, r, _, t[c + 8], 7, 1770035416), o, r, t[c + 9], 12, -1958414417), e, o, t[c + 10], 17, -42063), _, e, t[c + 11], 22, -1990404162), r = n(r, _ = n(_, e = n(e, o, r, _, t[c + 12], 7, 1804603682), o, r, t[c + 13], 12, -40341101), e, o, t[c + 14], 17, -1502002290), _, e, t[c + 15], 22, 1236535329), r = d(r, _ = d(_, e = d(e, o, r, _, t[c + 1], 5, -165796510), o, r, t[c + 6], 9, -1069501632), e, o, t[c + 11], 14, 643717713), _, e, t[c + 0], 20, -373897302), r = d(r, _ = d(_, e = d(e, o, r, _, t[c + 5], 5, -701558691), o, r, t[c + 10], 9, 38016083), e, o, t[c + 15], 14, -660478335), _, e, t[c + 4], 20, -405537848), r = d(r, _ = d(_, e = d(e, o, r, _, t[c + 9], 5, 568446438), o, r, t[c + 14], 9, -1019803690), e, o, t[c + 3], 14, -187363961), _, e, t[c + 8], 20, 1163531501), r = d(r, _ = d(_, e = d(e, o, r, _, t[c + 13], 5, -1444681467), o, r, t[c + 2], 9, -51403784), e, o, t[c + 7], 14, 1735328473), _, e, t[c + 12], 20, -1926607734), r = h(r, _ = h(_, e = h(e, o, r, _, t[c + 5], 4, -378558), o, r, t[c + 8], 11, -2022574463), e, o, t[c + 11], 16, 1839030562), _, e, t[c + 14], 23, -35309556), r = h(r, _ = h(_, e = h(e, o, r, _, t[c + 1], 4, -1530992060), o, r, t[c + 4], 11, 1272893353), e, o, t[c + 7], 16, -155497632), _, e, t[c + 10], 23, -1094730640), r = h(r, _ = h(_, e = h(e, o, r, _, t[c + 13], 4, 681279174), o, r, t[c + 0], 11, -358537222), e, o, t[c + 3], 16, -722521979), _, e, t[c + 6], 23, 76029189), r = h(r, _ = h(_, e = h(e, o, r, _, t[c + 9], 4, -640364487), o, r, t[c + 12], 11, -421815835), e, o, t[c + 15], 16, 530742520), _, e, t[c + 2], 23, -995338651), r = l(r, _ = l(_, e = l(e, o, r, _, t[c + 0], 6, -198630844), o, r, t[c + 7], 10, 1126891415), e, o, t[c + 14], 15, -1416354905), _, e, t[c + 5], 21, -57434055), r = l(r, _ = l(_, e = l(e, o, r, _, t[c + 12], 6, 1700485571), o, r, t[c + 3], 10, -1894986606), e, o, t[c + 10], 15, -1051523), _, e, t[c + 1], 21, -2054922799), r = l(r, _ = l(_, e = l(e, o, r, _, t[c + 8], 6, 1873313359), o, r, t[c + 15], 10, -30611744), e, o, t[c + 6], 15, -1560198380), _, e, t[c + 13], 21, 1309151649), r = l(r, _ = l(_, e = l(e, o, r, _, t[c + 4], 6, -145523070), o, r, t[c + 11], 10, -1120210379), e, o, t[c + 2], 15, 718787259), _, e, t[c + 9], 21, -343485551), e = E(e, a), o = E(o, i), r = E(r, p), _ = E(_, u)
            }
            return Array(e, o, r, _)
        }

        function N(t, s, e, o, r, _) {
            return E(Et(E(E(s, t), E(o, _)), r), e)
        }

        function n(t, s, e, o, r, _, c) {
            return N(s & e | ~s & o, t, s, r, _, c)
        }

        function d(t, s, e, o, r, _, c) {
            return N(s & o | e & ~o, t, s, r, _, c)
        }

        function h(t, s, e, o, r, _, c) {
            return N(s ^ e ^ o, t, s, r, _, c)
        }

        function l(t, s, e, o, r, _, c) {
            return N(e ^ (s | ~o), t, s, r, _, c)
        }

        function E(t, s) {
            var e = (65535 & t) + (65535 & s);
            return (t >> 16) + (s >> 16) + (e >> 16) << 16 | 65535 & e
        }

        function Et(t, s) {
            return t << s | t >>> 32 - s
        }
        var k = {
                skip_merge_user: !1,
                private_fields: {
                    user_fields: [],
                    properties: [],
                    tags: []
                },
                session_fields: {
                    user_fields: [],
                    properties: ["cf_current_page_url", "cf_last_page_url"],
                    tags: []
                },
                hs_fields: [],
                user_customer_id: "",
                anonymous: !1,
                user_id: "",
                web_pixel_generated: !0,
                tags: [],
                latest_session_id: "",
                properties: {
                    cf_current_page_url: "",
                    cf_last_page_url: "",
                    latest_session_id: ""
                },
                sdk_generated_user_customer_id: "true"
            },
            R = class t {
                constructor(s) {
                    this.properties = s.eventProperties, this.event_type = s.eventType, this.event_customer_id = s.eventId, this.domain = s.eventId.includes("|") ? s.eventId.split("|")[0] : yt, this.name = this.event_customer_id.split("|")[1], this.insert_id = s.insert_id, this.event_timestamp = new Date().toISOString().replace("T", " ").replace('"', "").replace('"', ""), this.session_id = q, this.last_page_duration = null, this.config_summary = []
                }
                getEventProperties() {
                    return this.properties
                }
                setEventProperties(s) {
                    this.properties = s
                }
                getEventType() {
                    return this.event_type
                }
                getEventId() {
                    return event_customer_id
                }
                validateBuild(s) {
                    return String(s.constructor) === String(t.Builder)
                }
                static buildCFEvent(s) {
                    try {
                        var e = s.event;
                        if (e && e.length > 0) {
                            var o = s.type && s.type.length > 0 ? s.type : "TRACK",
                                r = new t.Builder(e).withEventType(o),
                                _ = s.properties;
                            if (_)
                                for (let c in _) _.hasOwnProperty(c) && (r = r.withEventProperty(c, _[c]));
                            return r.build()
                        }
                    } catch (c) {
                        console.error(c)
                    }
                    return null
                }
                static get Builder() {
                    class s {
                        constructor(o, r, _) {
                            this.eventId = o, this.eventType = "TRACK", this.insert_id = _, this.eventProperties = {}
                        }
                        withEventId(o) {
                            return this.eventId = o, this
                        }
                        withEventType(o) {
                            return this.eventType = o, this
                        }
                        withInsertId(o) {
                            return this.insert_id = o, this
                        }
                        withEventProperty(o, r) {
                            return this.eventProperties[o] = r, this
                        }
                        withEventProperties(o) {
                            return this.eventProperties = o, this
                        }
                        build() {
                            return new t(this)
                        }
                    }
                    return s
                }
            },
            Ct = Object.freeze({
                page_viewed: "shopify_page_viewed",
                collection_viewed: "shopify_collection_viewed",
                search_submitted: "shopify_search_submitted",
                product_viewed: "shopify_product_viewed",
                product_added_to_cart: "shopify_product_added_to_cart",
                product_removed_from_cart: "shopify_product_removed_from_cart",
                cart_viewed: "shopify_cart_viewed",
                checkout_started: "shopify_checkout_started",
                checkout_contact_info_submitted: "shopify_checkout_contact_info_submitted",
                checkout_address_info_submitted: "shopify_checkout_address_info_submitted",
                checkout_shipping_info_submitted: "shopify_checkout_shipping_info_submittedd",
                payment_info_submitted: "shopify_payment_info_submitted",
                checkout_completed: "shopify_purchase",
                Initiate_CheckoutSR: "shiprocket_checkout_started",
                PurchaseSR: "shiprocket_purchase"
            }),
            St = Object.freeze({
                page_viewed: "shopify_page_viewed",
                product_viewed: "shopify_product_viewed",
                product_added_to_cart: "shopify_product_added_to_cart",
                product_removed_from_cart: "shopify_product_removed_from_cart",
                cart_viewed: "shopify_cart_viewed",
                checkout_started: "shopify_checkout_started",
                checkout_completed: "shopify_purchase",
                Initiate_CheckoutSR: "shiprocket_checkout_started",
                PurchaseSR: "shiprocket_purchase"
            }),
            qt = {
                page_viewed: () => ({}),
                product_viewed: ({
                    productVariant: t
                }) => ({
                    shopify_product_viewed_variant_id: t.id,
                    shopify_product_viewed_price: t.price.amount,
                    shopify_product_viewed_currency: t.price.currencyCode,
                    shopify_product_viewed_product_id: t.product.id,
                    shopify_product_viewed_product_title: t.product.title,
                    shopify_product_viewed_product_url: t.product.url,
                    shopify_product_viewed_product_vendor: t.product.vendor,
                    shopify_product_viewed_product_type: t.product.type || "",
                    shopify_product_viewed_page_url: v,
                    cf_last_page_url: w
                }),
                product_added_to_cart: ({
                    cartLine: t
                }) => ({
                    shopify_product_added_to_cart_total_amount: (t == null ? void 0 : t.cost.totalAmount.amount) || 0,
                    shopify_product_added_to_cart_currency: (t == null ? void 0 : t.cost.totalAmount.currencyCode) || "",
                    shopify_product_added_to_cart_variant_id: (t == null ? void 0 : t.merchandise.id) || "",
                    shopify_product_added_to_cart_product_id: (t == null ? void 0 : t.merchandise.product.id) || "",
                    shopify_product_added_to_cart_product_title: (t == null ? void 0 : t.merchandise.product.title) || "",
                    shopify_product_added_to_cart_product_url: (t == null ? void 0 : t.merchandise.product.url) || "",
                    shopify_product_added_to_cart_product_vendor: (t == null ? void 0 : t.merchandise.product.vendor) || "",
                    shopify_product_added_to_cart_product_type: (t == null ? void 0 : t.merchandise.product.type) || "",
                    shopify_product_added_to_cart_quantity: (t == null ? void 0 : t.quantity) || 0,
                    shopify_product_added_to_cart_viewed_page_url: v,
                    shopify_product_viewed_page_url: v,
                    cf_last_page_url: w,
                    shopify_cart_token: ot
                }),
                cart_viewed: ({
                    cart: t
                }) => ({
                    shopify_cart_viewed_total_amount: (t == null ? void 0 : t.cost.totalAmount.amount) || 0,
                    shopify_cart_viewed_currency: (t == null ? void 0 : t.cost.totalAmount.currencyCode) || "",
                    shopify_cart_viewed_quantity: (t == null ? void 0 : t.totalQuantity) || 0,
                    shopify_product_viewed_page_url: v,
                    cf_last_page_url: w
                }),
                checkout_started: ({
                    checkout: t
                }) => {
                    var u, m;
                    let s = t.lineItems || [],
                        e = ((m = (u = s[0]) == null ? void 0 : u.variant) == null ? void 0 : m.price.currencyCode) || "",
                        o = 0,
                        r = [],
                        _ = [],
                        c = [],
                        a = [];
                    var i = [],
                        p = 0;
                    return s.forEach(y => {
                        var P, f, T, b;
                        y.discountAllocations.forEach(({
                            amount: j
                        }) => {
                            o += j.amount
                        }), r.push(((P = y.variant) == null ? void 0 : P.product.id) || ""), _.push(((f = y.variant) == null ? void 0 : f.id) || ""), c.push(((T = y.variant) == null ? void 0 : T.price.amount) || 0), a.push(y.quantity || 0), i.push((y.quantity || 0) * (((b = y.variant) == null ? void 0 : b.price.amount) || 0)), p = p + y.quantity
                    }), {
                        shopify_checkout_started_product_currency: e,
                        shopify_checkout_started_product_id: r.join(","),
                        shopify_checkout_started_product_variant: _.join(","),
                        shopify_checkout_started_product_price: c.join(","),
                        shopify_checkout_started_product_total_amount: i.join(","),
                        shopify_checkout_started_product_quantity: a.join(","),
                        shopify_checkout_started_total_quantity: p,
                        shopify_checkout_started_total_amount: t.totalPrice.amount,
                        shopify_checkout_started_currency: t.totalPrice.currencyCode,
                        shopify_checkout_started_total_tax: t.totalTax.amount,
                        shopify_checkout_started_page_url: v,
                        cf_last_page_url: w
                    }
                },
                checkout_completed: ({
                    checkout: t
                }) => {
                    var u, m, y, P;
                    let s = t.lineItems || [],
                        e = ((m = (u = s[0]) == null ? void 0 : u.variant) == null ? void 0 : m.price.currencyCode) || "",
                        o = 0,
                        r = [],
                        _ = [],
                        c = [],
                        a = [];
                    var i = [],
                        p = 0;
                    return s.forEach(f => {
                        var T, b, j, X;
                        f.discountAllocations.forEach(({
                            amount: _t
                        }) => {
                            o += _t.amount
                        }), r.push(((T = f.variant) == null ? void 0 : T.product.id) || ""), _.push(((b = f.variant) == null ? void 0 : b.id) || ""), c.push(((j = f.variant) == null ? void 0 : j.price.amount) || 0), a.push(f.quantity || 0), i.push((f.quantity || 0) * (((X = f.variant) == null ? void 0 : X.price.amount) || 0)), p = p + f.quantity
                    }), {
                        shopify_purchase_product_currency: e,
                        shopify_purchase_product_id: r.join(","),
                        shopify_purchase_product_variant: _.join(","),
                        shopify_purchase_product_price: c.join(","),
                        shopify_purchase_product_quantity: a.join(","),
                        shopify_purchase_product_total_amount: i.join(","),
                        shopify_purchase_total_quantity: p,
                        shopify_purchase_order_id: ((y = t.order) == null ? void 0 : y.id) || "",
                        shopify_purchase_total_price: t.totalPrice.amount,
                        shopify_purchase_shipping_price: ((P = t.shippingLine) == null ? void 0 : P.price.amount) || 0,
                        shopify_purchase_currency_code: t.totalPrice.currencyCode,
                        shopify_purchase_total_tax: t.totalTax.amount,
                        shopify_purchase_total_discount: o,
                        shopify_purchase_page_url: v,
                        cf_last_page_url: w
                    }
                },
                Initiate_CheckoutSR: t => {
                    var p;
                    let s = t.items || [],
                        e = (p = s[0]) != null && p.price ? "INR" : "",
                        o = [],
                        r = [],
                        _ = [];
                    var c = [];
                    let a = [];
                    var i = 0;
                    return s.forEach(u => {
                        o.push(u.id || ""), a.push(u.variant || ""), r.push(u.price || 0), _.push(u.quantity || 0), c.push((u.quantity || 0) * (u.price || 0)), i = i + (u.quantity || 0)
                    }), {
                        shiprocket_checkout_started_currency: e,
                        shiprocket_checkout_started_product_id: o.join(","),
                        shiprocket_checkout_started_product_variant: a.join(","),
                        shiprocket_checkout_started_product_price: r.join(","),
                        shiprocket_checkout_started_product_quantity: _.join(","),
                        shiprocket_checkout_started_product_total_amount: c.join(","),
                        shiprocket_checkout_started_total_quantity: i,
                        shiprocket_checkout_started_total_amount: t.value,
                        shiprocket_checkout_started_page_url: v,
                        cf_last_page_url: w
                    }
                },
                PurchaseSR: t => {
                    var p;
                    let s = t.items || [],
                        e = (p = s[0]) != null && p.price ? "INR" : "",
                        o = [],
                        r = [],
                        _ = [],
                        c = [];
                    var a = [],
                        i = 0;
                    return s.forEach(u => {
                        o.push(u.id || ""), c.push(u.variant || ""), r.push(u.price || 0), _.push(u.quantity || 0), a.push((u.quantity || 0) * (u.price || 0)), i = i + (u.quantity || 0)
                    }), {
                        shiprocket_purchase_transaction_id: t.transaction_id,
                        shiprocket_purchase_currency: e,
                        shiprocket_purchase_product_id: o.join(","),
                        shiprocket_purchase_product_variant: c.join(","),
                        shiprocket_purchase_product_price: r.join(","),
                        shiprocket_purchase_product_quantity: _.join(","),
                        shiprocket_purchase_product_total_amount: a.join(","),
                        shiprocket_purchase_total_quantity: i,
                        shiprocket_purchase_total_amount: t.value,
                        shiprocket_purchase_tax: t.tax,
                        shiprocket_purchase_shipping: t.shipping,
                        shiprocket_purchase_coupon: t.coupon,
                        shiprocket_purchase_coupon_discount: t.coupon_discount,
                        shiprocket_purchase_city: t.city,
                        shiprocket_purchase_state: t.state,
                        shiprocket_purchase_pincode: t.pincode,
                        shiprocket_purchase_page_url: v,
                        cf_last_page_url: w
                    }
                }
            },
            mt = t => I(F, null, function*() {
                if (st || (yield Ot()), t && t.name == "customfit_ready") {
                    if (!Y) {
                        console.error("Your CustomFit.ai subscription has been expired. Remove the JS snippet or contact https://customfit.ai/contact");
                        return
                    }
                    if (K) {
                        console.error("CustomFit.ai sdk has been powered off");
                        return
                    }
                    if (!M) {
                        console.error("CustomFit.ai Shopify events has been powered off");
                        return
                    }
                    if (lt = !0, H.length > 0) {
                        for (var s of H) yield tt(s);
                        H = []
                    }
                    return
                }
                tt(t)
            }),
            tt = t => I(F, null, function*() {
                if (!Y || K || !M) return;
                let s = t.name,
                    e = St[s];
                if (!Q.includes(e)) return;
                s == "product_added_to_cart" && (ot = yield xt());
                let o = qt[s];
                if (!o) {
                    console.info(`CustomFit.ai is not handling this event ${s}. Contact support`);
                    return
                }
                let r = Ct[s],
                    c = r.includes("shiprocket") ? "SHIPROCKET" : "SHOPIFY",
                    a = c == "SHOPIFY" ? t.data : t.customData,
                    i = o(a);
                var u = new R.Builder(r).withEventType(c).withEventProperties(i).withInsertId(p),
                    p = jt(t.id);
                if ((!q || q == "") && (k.latest_session_id = p, q = p), !(!k.user_customer_id || k.user_customer_id == "")) {
                    var u = new R.Builder(r).withEventType(c).withEventProperties(i).withInsertId(p);
                    yield Tt(u.build())
                }
            });

        function Pt(t, s, e, o) {
            return I(this, null, function*() {
                yield fetch(s, {
                    method: t,
                    headers: e,
                    body: JSON.stringify(o)
                })
            })
        }

        function Tt(t) {
            return I(this, null, function*() {
                var s = [];
                s.push(t);
                var e = {
                    "Content-Type": "application/x-www-form-urlencoded"
                };
                yield Pt("POST", At(), e, {
                    user: JSON.parse(JSON.stringify(k, bt)),
                    events: s,
                    cf_client_sdk_version: ft
                })
            })
        }

        function bt(t, s) {
            if (s != null) return s
        }

        function jt(t) {
            return t.replace("sh-", "").toLowerCase()
        }

        function At() {
            return "https://api.customfit.ai/v1/cfe/?cfenc=" + x
        }

        function xt() {
            return I(this, null, function*() {
                var t = yield U.get("cart");
                return t || (yield new Promise(s => setTimeout(s, 2e3)), t = yield U.get("cart")), t || ""
            })
        }

        function Ot() {
            return I(this, null, function*() {
                try {
                    Y = g.cf_account_enabled == "true", x = g.cf_key ? g.cf_key : x, K = g.cf_skip_sdk == "true", M = g.cf_shopify_events_enabled == "true", g.cf_shopify_allowed_events && g.cf_shopify_allowed_events.length > 0 ? Q = g.cf_shopify_allowed_events.split(",") : Q = [], S = "cf_" + vt(x) + "_", C = yield J.getItem(S + "cf_user_customer_id"), V = yield J.getItem(S + "cf_user_id"), q = yield O.getItem(S + "session_id_" + C), L = yield O.getItem(S + C + "_cf_skip_merge_user"), k.properties.user_customer_id = C, v = et.location.href, k.properties.cf_current_page_url = v, k.user_customer_id = C, k.user_id = V, k.latest_session_id = q, k.skip_merge_user = L == "true";
                    var t = yield O.getItem(S + "last_page_url_" + C);
                    if (t) {
                        var s = t.split("^")[0],
                            e = t.split("^")[1];
                        s && s.length > 0 && (s.split("?")[0].replace(/\/$/, "") == v.split("?")[0].replace(/\/$/, "") ? e && e.length > 0 && (w = e) : w = s)
                    }
                    st = !0
                } catch (o) {
                    console.error(o)
                }
            })
        }
        B(({
            analytics: t,
            browser: s,
            init: e,
            settings: o
        }) => {
            s && (J = s.localStorage, O = s.sessionStorage, U = s.cookie, et = e.context.document, g = o), t.subscribe("all_events", r => I(F, null, function*() {
                yield mt(r)
            }))
        })
    });
    var Xt = ht(rt());
})();