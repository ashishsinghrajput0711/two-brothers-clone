class CartFreeGift extends HTMLElement {
    constructor() {
        super()
    }
    connectedCallback() {
        this.cartAddFreebie()
    }
    cartAddFreebie() {
        fetch("/cart", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
        }).then(response => response.json()).then(data => {
            cartData(data)
        });

        function cartData(data) {
            let cartAjax = document.querySelector("cart-drawer#mini-cart"),
                cartSubtotal = data.total_price / 100,
                variantIdsArray = cartAjax.getAttribute("data-gift-ids").split(",").filter(id => id.trim() !== "");
            if (cartAjax) {
                let offer1FreebieValue = parseFloat(cartAjax.getAttribute("data-eligible-price-1")),
                    offer2FreebieValue = parseFloat(cartAjax.getAttribute("data-eligible-price-2")),
                    offer3FreebieValue = parseFloat(cartAjax.getAttribute("data-eligible-price-3")),
                    eligibleVariantId = cartAjax.getAttribute("data-eligible-variantIds-1"),
                    eligibleVariantId2 = cartAjax.getAttribute("data-eligible-variantIds-2"),
                    eligibleVariantId3 = cartAjax.getAttribute("data-eligible-variantIds-3"),
                    freebeePID1 = eligibleVariantId,
                    freebeePID2 = eligibleVariantId2,
                    freebeePID3 = eligibleVariantId3;
                const containsFreebeeProductId1 = variantIdsArray.some(item => parseInt(item) === parseInt(freebeePID1)),
                    containsFreebeeProductId2 = variantIdsArray.some(item => parseInt(item) === parseInt(freebeePID2)),
                    containsFreebeeProductId3 = variantIdsArray.some(item => parseInt(item) === parseInt(freebeePID3));
                document.querySelectorAll('input[id^="free-product__"]').forEach(function(giftCheckbox) {
                    giftCheckbox.addEventListener("change", function() {
                        const isChecked = giftCheckbox.checked,
                            giftId = giftCheckbox.getAttribute("data-gift-id");
                        if (isChecked && (containsFreebeeProductId1 || containsFreebeeProductId2 || containsFreebeeProductId3)) {
                            warningMessage(), giftCheckbox.checked = !1;
                            return
                        }
                        cartSubtotal >= offer3FreebieValue && giftId === "freegift-3" && (isChecked && !containsFreebeeProductId3 ? addToCart(eligibleVariantId3) : !isChecked && containsFreebeeProductId3 && removeFreebee(freebeePID3)), cartSubtotal >= offer2FreebieValue && giftId === "freegift-2" && (isChecked && !containsFreebeeProductId2 ? addToCart(eligibleVariantId2) : !isChecked && containsFreebeeProductId2 && removeFreebee(freebeePID2)), cartSubtotal >= offer1FreebieValue && giftId === "freegift-1" && (isChecked && !containsFreebeeProductId1 ? addToCart(eligibleVariantId) : !isChecked && containsFreebeeProductId1 && removeFreebee(freebeePID1))
                    })
                }), containsFreebeeProductId3 && cartSubtotal < offer3FreebieValue && removeFreebee(freebeePID3), containsFreebeeProductId2 && cartSubtotal < offer2FreebieValue && removeFreebee(freebeePID2), containsFreebeeProductId1 && cartSubtotal < offer1FreebieValue && removeFreebee(freebeePID1)
            }
            cartFreeProduct()
        }

        function addToCart(variantId) {
            let formData = {
                items: [{
                    id: variantId,
                    quantity: 1,
                    properties: {
                        _freebieItem: "true"
                    }
                }]
            };
            formData.sections = "mini-cart", fetch(window.Shopify.routes.root + "cart/add.js", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            }).then(response => {
                if (response.ok) return response.json();
                throw new Error("Network response was not ok.")
            }).then(data => {
                if (document.querySelector(".header__cart-count")) {
                    let CartCount = parseInt(document.querySelector(".header__cart-count").innerHTML);
                    CartCount += 1, document.querySelector(".header__cart-count").innerHTML = CartCount
                }
                let miniCartSection = data.sections["mini-cart"],
                    tempDiv = document.createElement("div");
                tempDiv.innerHTML = miniCartSection;
                let miniCart = tempDiv.querySelector("#shopify-section-mini-cart"),
                    oldCartDrawer = document.querySelector("#shopify-section-mini-cart");
                miniCart.querySelector("#mini-cart").setAttribute("open", "true"), oldCartDrawer.innerHTML = miniCart.innerHTML, getFreeBeeToaster()
            }).catch(error => {
                console.error("Error:", error)
            })
        }

        function removeFreebee(freebeePID) {
            const data = {
                updates: {
                    [freebeePID]: 0
                },
                sections: "mini-cart"
            };
            fetch(window.Shopify.routes.root + "cart/update.js", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }).then(response => response.json()).then(data2 => {
                let miniCartSection = data2.sections["mini-cart"],
                    tempDiv = document.createElement("div");
                tempDiv.innerHTML = miniCartSection;
                let miniCart = tempDiv.querySelector("#shopify-section-mini-cart"),
                    oldCartDrawer = document.querySelector("#shopify-section-mini-cart");
                if (miniCart.querySelector("#mini-cart").setAttribute("open", "true"), oldCartDrawer.innerHTML = miniCart.innerHTML, document.querySelector(".header__cart-count")) {
                    let CartCount = parseInt(document.querySelector(".header__cart-count").innerHTML);
                    CartCount -= 1, document.querySelector(".header__cart-count").innerHTML = CartCount
                }
                REFRESH_CART()
            }).catch(error => console.error("Error:", error))
        }

        function getFreeBeeToaster() {
            const giftToaster = document.querySelector(".free-gift-toaster");
            giftToaster.innerHTML = "Free Gift Added", giftToaster.setAttribute("open", "true"), setTimeout(() => {
                hideToaster()
            }, 3e3)
        }

        function hideToaster() {
            document.querySelector(".free-gift-toaster").removeAttribute("open")
        }

        function warningMessage() {
            const giftToaster = document.querySelector(".free-gift-toaster");
            giftToaster.innerHTML = "You can't Add more than one product", giftToaster.setAttribute("open", "true"), setTimeout(() => {
                hideToaster()
            }, 3e3)
        }
    }
}
customElements.define("cart-free-gift", CartFreeGift);
//# sourceMappingURL=/cdn/shop/t/752/assets/cart-freebie.js.map?enable_js_minification=1&v=69072130252760011651755540797