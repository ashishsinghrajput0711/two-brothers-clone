let lastScrollTop = 0,
    header = document.querySelector(".shopify-section--header"),
    mobileDock = document.querySelector(".mobile-dock"),
    icons = document.querySelectorAll(".nav-icon"),
    currentPage = window.location.href,
    cartIcon = document.querySelector("a.cart"),
    profileButton = document.querySelector("a.profile");
icons ? .forEach(icon => {
    let redirectURL = icon.parentElement.href,
        iconData = icon.dataset.icon;
    if (currentPage === redirectURL && iconData) {
        let ele = icon.querySelector("svg") ? icon.querySelector("svg") : icon.querySelector("img");
        if (ele) {
            let newEle;
            if (iconData.startsWith("<svg")) {
                let svg = new DOMParser().parseFromString(iconData, "text/html").querySelector("svg");
                svg && (newEle = svg)
            } else newEle = document.createElement("img"), newEle.src = iconData;
            icon.replaceChild(newEle, ele)
        }
    }
}), cartIcon ? .addEventListener("click", () => {
    document.querySelector('.header__icon-wrapper[aria-label="Cart"]') ? .click()
}), profileButton ? .addEventListener("click", event => {
    let customerStatus = profileButton.getAttribute("data-customer");
    if (customerStatus === "" && (customerStatus = "disable"), customerStatus === "disable") event.preventDefault(), document.querySelector("#kp-login-button-header-logo") ? .click(), profileButton.setAttribute("data-customer", "active");
    else if (customerStatus === "active") {
        let accountPageUrl = "/account";
        window.location.href = accountPageUrl
    }
}), document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".slider__grid").forEach(slider => {
        const slides = slider.querySelectorAll(".slider_custom_item"),
            totalSlides = slides.length;
        if (totalSlides === 0) return;
        const firstSlideClone = slides[0].cloneNode(!0);
        slider.appendChild(firstSlideClone);
        let currentIndex = 0;
        setInterval(() => {
            currentIndex++, slider.style.transform = `translateY(-${currentIndex*30}px)`, currentIndex === totalSlides && setTimeout(() => {
                slider.style.transition = "none", slider.style.transform = "translateY(0)", currentIndex = 0, setTimeout(() => slider.style.transition = "transform 0.5s ease-in-out", 10)
            }, 800)
        }, 3e3)
    })
});
//# sourceMappingURL=/cdn/shop/t/752/assets/mobile-dock.js.map?enable_js_minification=1&v=71512272053139119081755540810