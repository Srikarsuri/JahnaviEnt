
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
