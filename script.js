
// ==========================================
// JAHNAVI ENTERPRISES - JAVASCRIPT
// ==========================================


// 1. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close menu when a navigation link is clicked

    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}

// ==========================================
// LOGO NAME TRANSITION ON SCROLL
// ==========================================

const heroSection = document.querySelector(".hero");
const siteLogo = document.querySelector(".logo");

function updateLogoOnScroll() {

    if (!heroSection || !siteLogo) return;

    const heroBottom = heroSection.getBoundingClientRect().bottom;

    // Reveal company name after leaving the hero section

    if (heroBottom <= 100) {
        siteLogo.classList.add("logo-scrolled");
    } else {
        siteLogo.classList.remove("logo-scrolled");
    }

}

// Detect scrolling

window.addEventListener("scroll", updateLogoOnScroll, {
    passive: true
});

// Handle page load and browser resizing

window.addEventListener("resize", updateLogoOnScroll);

updateLogoOnScroll();



// 2. CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get customer details

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const service = document.getElementById("service").value;

        const message = document.getElementById("message").value.trim();


        // Validate form details

        if (!name || !email || !phone || !service || !message) {

            alert("Please fill in all the required fields.");

            return;

        }


        // Prepare enquiry email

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


        // Open customer's default email application

        const mailtoLink =
            "mailto:contact@jahnavienterprises.com" +
            "?subject=" + subject +
            "&body=" + body;

        window.location.href = mailtoLink;

    });

}


// 3. AUTOMATIC FOOTER YEAR

const footerCopyright = document.querySelector(".footer-bottom p");

if (footerCopyright) {

    footerCopyright.textContent =
        "© " + new Date().getFullYear() +
        " Jahnavi Enterprises. All Rights Reserved.";

}

// ==========================================
// STICKY HEADER ON SCROLL
// ==========================================

const siteHeader = document.querySelector(".header");

if (siteHeader) {

    function updateHeader() {

        if (window.scrollY > 40) {
            siteHeader.classList.add("header-scrolled");
        } else {
            siteHeader.classList.remove("header-scrolled");
        }

    }

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );

    updateHeader();

}
// ==========================================
// SCROLL REVEAL - PREMIUM ENTRANCE EFFECTS
// ==========================================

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