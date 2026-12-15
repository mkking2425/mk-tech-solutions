
// MK TECH SOLUTIONS - JAVASCRIPT

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after selecting a link
navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.textContent = "☰";
    });
});

// Automatically update the footer year
document.getElementById("year").textContent =
    new Date().getFullYear();


// MK Tech Solutions - Contact Form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const companyEmail = "mk.king.2425@gmail.com";

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value.trim();

        const subject = encodeURIComponent(
            "Project Enquiry - " + service
        );

        const body = encodeURIComponent(
            "New Project Enquiry - MK Tech Solutions\n\n" +
            "Customer Name: " + name + "\n" +
            "Customer Email: " + email + "\n" +
            "Required Service: " + service + "\n\n" +
            "Project Details:\n" + message
        );

        if (formMessage) {
            formMessage.textContent =
                "Opening your email app. Please review and send your enquiry.";
        }

        const mailtoLink =
            "mailto:" + companyEmail +
            "?subject=" + subject +
            "&body=" + body;

        window.location.href = mailtoLink;
    });
}

// Automatic footer year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
