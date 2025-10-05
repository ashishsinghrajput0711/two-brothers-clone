// This custom web component that adds or removes free gifts based on cart subtotal and user selection, updating the cart dynamically

class CartFreeGift extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        // Call the Shopify cartAddFreebie function when the component is connected
        this.cartAddFreebie();
    }

    cartAddFreebie() {
        fetch("/cart", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
            })
            .then((response) => response.json())
            .then((data) => {
                cartData(data);
            });

        function cartData(data) {
            let cartAjax = document.querySelector("cart-drawer#mini-cart");
            let cartSubtotal = data.total_price / 100;

            let cartVariantIds = cartAjax.getAttribute("data-gift-ids");
            let variantIdsArray = cartVariantIds
                .split(",")
                .filter((id) => id.trim() !== "");

            if (cartAjax) {
                let offer1FreebieValue = parseFloat(
                    cartAjax.getAttribute("data-eligible-price-1")
                );
                let offer2FreebieValue = parseFloat(
                    cartAjax.getAttribute("data-eligible-price-2")
                );
                let offer3FreebieValue = parseFloat(
                    cartAjax.getAttribute("data-eligible-price-3")
                );

                let eligibleVariantId = cartAjax.getAttribute(
                    "data-eligible-variantIds-1"
                );
                let eligibleVariantId2 = cartAjax.getAttribute(
                    "data-eligible-variantIds-2"
                );
                let eligibleVariantId3 = cartAjax.getAttribute(
                    "data-eligible-variantIds-3"
                );

                let freebeePID1 = eligibleVariantId;
                let freebeePID2 = eligibleVariantId2;
                let freebeePID3 = eligibleVariantId3;
                const containsFreebeeProductId1 = variantIdsArray.some(
                    (item) => parseInt(item) === parseInt(freebeePID1)
                );
                const containsFreebeeProductId2 = variantIdsArray.some(
                    (item) => parseInt(item) === parseInt(freebeePID2)
                );
                const containsFreebeeProductId3 = variantIdsArray.some(
                    (item) => parseInt(item) === parseInt(freebeePID3)
                );

                const giftCheckboxes = document.querySelectorAll(
                    'input[id^="free-product__"]'
                );

                giftCheckboxes.forEach(function(giftCheckbox) {
                    giftCheckbox.addEventListener("change", function() {
                        const isChecked = giftCheckbox.checked;
                        const giftId = giftCheckbox.getAttribute("data-gift-id");

                        // Check if any gift is already added
                        const isAnyGiftAdded = containsFreebeeProductId1 || containsFreebeeProductId2 || containsFreebeeProductId3;

                        // If a gift is selected and another gift is already in the cart, show the warning
                        if (isChecked && isAnyGiftAdded) {
                            warningMessage();
                            giftCheckbox.checked = false;
                            return;
                        }

                        // Add or remove the selected gift based on cart subtotal and gift selection
                        if (cartSubtotal >= offer3FreebieValue && giftId === "freegift-3") {
                            if (isChecked && !containsFreebeeProductId3) {
                                addToCart(eligibleVariantId3);
                            } else if (!isChecked && containsFreebeeProductId3) {
                                removeFreebee(freebeePID3);
                            }
                        }

                        if (cartSubtotal >= offer2FreebieValue && giftId === "freegift-2") {
                            if (isChecked && !containsFreebeeProductId2) {
                                addToCart(eligibleVariantId2);
                            } else if (!isChecked && containsFreebeeProductId2) {
                                removeFreebee(freebeePID2);
                            }
                        }

                        if (cartSubtotal >= offer1FreebieValue && giftId === "freegift-1") {
                            if (isChecked && !containsFreebeeProductId1) {
                                addToCart(eligibleVariantId);
                            } else if (!isChecked && containsFreebeeProductId1) {
                                removeFreebee(freebeePID1);
                            }
                        }
                    });
                });

                // Automatically remove free gifts if cart subtotal is below the threshold
                if (containsFreebeeProductId3 && cartSubtotal < offer3FreebieValue) {
                    removeFreebee(freebeePID3);
                }

                if (containsFreebeeProductId2 && cartSubtotal < offer2FreebieValue) {
                    removeFreebee(freebeePID2);
                }

                if (containsFreebeeProductId1 && cartSubtotal < offer1FreebieValue) {
                    removeFreebee(freebeePID1);
                }
            }
            cartFreeProduct();
        }

        function addToCart(variantId) {
            let formData = {
                items: [{
                    id: variantId,
                    quantity: 1,
                    properties: {
                        _freebieItem: "true"
                    },
                }, ],
            };

            formData["sections"] = "mini-cart";

            fetch(window.Shopify.routes.root + "cart/add.js", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                })
                .then((response) => {
                    if (response.ok) {
                        return response.json();
                    } else {
                        throw new Error("Network response was not ok.");
                    }
                })
                .then((data) => {
                    if (document.querySelector(".header__cart-count")) {
                        let CartCount = parseInt(
                            document.querySelector(".header__cart-count").innerHTML
                        );
                        CartCount += 1;
                        document.querySelector(".header__cart-count").innerHTML = CartCount;
                    }
                    let responseCart = data.sections;
                    let miniCartSection = responseCart["mini-cart"];
                    let tempDiv = document.createElement("div");
                    tempDiv.innerHTML = miniCartSection;
                    let miniCart = tempDiv.querySelector("#shopify-section-mini-cart");
                    let oldCartDrawer = document.querySelector(
                        "#shopify-section-mini-cart"
                    );
                    miniCart.querySelector("#mini-cart").setAttribute("open", "true");
                    oldCartDrawer.innerHTML = miniCart.innerHTML;
                    getFreeBeeToaster();
                })
                .catch((error) => {
                    console.error("Error:", error);
                });
        }

        function removeFreebee(freebeePID) {
            const updates = {
                [freebeePID]: 0
            };
            const data = {
                updates,
                sections: "mini-cart"
            };
            fetch(window.Shopify.routes.root + "cart/update.js", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(data),
                })
                .then((response) => {
                    return response.json();
                })
                .then((data) => {
                    let responseCart = data.sections;
                    let miniCartSection = responseCart["mini-cart"];
                    let tempDiv = document.createElement("div");
                    tempDiv.innerHTML = miniCartSection;
                    let miniCart = tempDiv.querySelector("#shopify-section-mini-cart");
                    let oldCartDrawer = document.querySelector(
                        "#shopify-section-mini-cart"
                    );
                    miniCart.querySelector("#mini-cart").setAttribute("open", "true");
                    oldCartDrawer.innerHTML = miniCart.innerHTML;
                    if (document.querySelector(".header__cart-count")) {
                        let CartCount = parseInt(
                            document.querySelector(".header__cart-count").innerHTML
                        );
                        CartCount -= 1;
                        document.querySelector(".header__cart-count").innerHTML = CartCount;
                    }
                    REFRESH_CART();
                })
                .catch((error) => console.error("Error:", error));
        }

        function getFreeBeeToaster() {
            const giftToaster = document.querySelector(".free-gift-toaster");
            giftToaster.innerHTML = "Free Gift Added";
            giftToaster.setAttribute("open", "true");

            setTimeout(() => {
                hideToaster();
            }, 3000);
        }

        function hideToaster() {
            const giftToaster = document.querySelector(".free-gift-toaster");
            giftToaster.removeAttribute("open");
        }

        function warningMessage() {
            const giftToaster = document.querySelector(".free-gift-toaster");
            giftToaster.innerHTML = "You can't Add more than one product";
            giftToaster.setAttribute("open", "true");

            setTimeout(() => {
                hideToaster();
            }, 3000);
        }
    }
}

customElements.define("cart-free-gift", CartFreeGift);