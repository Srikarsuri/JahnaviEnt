
// ==========================================
// JAHNAVI ENTERPRISES - JAVASCRIPT
// ==========================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// 2. STICKY HEADER + LOGO TRANSITION

const siteHeader = document.querySelector(".header");
const siteLogo = document.getElementById("site-logo");

function updateScrollState() {

    const isScrolled = window.scrollY > 40;

    if (siteHeader) {
        siteHeader.classList.toggle("header-scrolled", isScrolled);
    }

    if (siteLogo) {
        siteLogo.classList.toggle("logo-scrolled", isScrolled);
    }

}

window.addEventListener("scroll", updateScrollState, {
    passive: true
});

window.addEventListener("resize", updateScrollState);

updateScrollState();


// 3. CONTACT FORM

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !phone || !service || !message) {

            alert("Please fill in all the required fields.");
            return;

        }

        const subject = encodeURIComponent(
            "New Business Enquiry - " + service
        );

        const body = encodeURIComponent(

            "NEW CUSTOMER ENQUIRY\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Phone: " + phone + "\n" +
            "Requirement: " + service + "\n\n" +
            "Project Details:\n" + message

        );

        const mailtoLink =
            "mailto:contact@jahnavienterprises.com" +
            "?subject=" + subject +
            "&body=" + body;

        window.location.href = mailtoLink;

    });

}


// 4. AUTOMATIC FOOTER YEAR

const footerCopyright = document.querySelector(".footer-bottom p");

if (footerCopyright) {

    footerCopyright.textContent =
        "© " + new Date().getFullYear() +
        " Jahnavi Enterprises. All Rights Reserved.";

}


// 5. SCROLL REVEAL ANIMATIONS

(function () {

    if (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    const revealGroups = [

        ".section-heading",
        ".commitment-card",
        ".product-card",
        ".manufacturing-grid > *",
        ".machine-item",
        ".process-item",
        ".industry-item",
        ".expertise-grid li",
        ".strength-item",
        ".roadmap-list p",
        ".about-grid > *",
        ".contact-grid > *"

    ];

    const revealElements = new Set();

    revealGroups.forEach(function (selector) {

        document.querySelectorAll(selector).forEach(function (element, index) {

            if (revealElements.has(element)) return;

            revealElements.add(element);

            element.classList.add("reveal-on-scroll");

            element.style.setProperty(
                "--reveal-delay",
                `${Math.min(index, 5) * 75}ms`
            );

        });

    });

    const observer = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }

    );

    revealElements.forEach(function (element) {
        observer.observe(element);
    });

})();
