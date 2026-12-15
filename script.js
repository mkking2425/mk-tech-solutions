
// MK Tech Solutions - Website JavaScript

// 1. Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close menu after selecting a navigation link
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.textContent = "☰";
        });
    });
}

// 2. Automatically update footer year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// 3. Contact form: prepare an email draft
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// Company email address
const companyEmail = "mk.king.2425@gmail.com";

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Check required fields
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const customerName =
            document.getElementById("name").value.trim();

        const customerEmail =
            document.getElementById("email").value.trim();

        const selectedService =
            document.getElementById("service").value;

        const projectDetails =
            document.getElementById("message").value.trim();

        // Prepare the enquiry email
        const subject = "New Project Enquiry - MK Tech Solutions";

        const body = [
            "Hello MK Tech Solutions,",
            "",
            "I would like to enquire about your services.",
            "",
            "Customer Name: " + customerName,
            "Customer Email: " + customerEmail,
            "Service Required: " + selectedService,
            "",
            "Project Details:",
            projectDetails,
            "",
            "Sent through the MK Tech Solutions website."
        ].join("\n");

        // Encode the email content
        const mailtoLink =
            "mailto:" + companyEmail +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);

        formMessage.textContent =
            "Opening your email app. Please review the enquiry and press Send.";

        // Open the user's configured email application
        window.location.href = mailtoLink;
    });
}
