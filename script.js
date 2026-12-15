
/* MK Tech Solutions - Website JavaScript */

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

// 3. Pricing package selection and contact form navigation
const pricingButtons = document.querySelectorAll(".pricing-button");
const serviceField = document.getElementById("service");
const contactSection = document.getElementById("contact");

pricingButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
        const selectedPlan = button.getAttribute("data-plan");

        if (selectedPlan && serviceField) {
            const matchingOption = Array.from(
                serviceField.options
            ).find(function (option) {
                return option.value === selectedPlan;
            });

            if (matchingOption) {
                serviceField.value = selectedPlan;
            }
        }

        // Scroll to the contact form
        if (contactSection) {
            event.preventDefault();

            contactSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// 4. EmailJS contact form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const companyEmail = "mk.king.2425@gmail.com";

const EMAILJS_SERVICE_ID = "service_xg6o314";
const EMAILJS_TEMPLATE_ID = "template_mg9x2oh";
const EMAILJS_PUBLIC_KEY = "MyIHzsQwtepj_UVL5";

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        if (!window.emailjs) {
            formMessage.textContent =
                "Email service could not load. Please refresh and try again.";
            return;
        }

        const nameField = document.getElementById("name");
        const emailField = document.getElementById("email");
        const serviceField = document.getElementById("service");
        const messageField = document.getElementById("message");

        const submitButton = contactForm.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        if (
            !nameField ||
            !emailField ||
            !serviceField ||
            !messageField
        ) {
            formMessage.textContent =
                "Form fields are missing. Please check the website setup.";
            return;
        }

        const customerName = nameField.value.trim();
        const customerEmail = emailField.value.trim();
        const selectedService = serviceField.value;
        const projectDetails = messageField.value.trim();

        const templateParams = {
            customer_name: customerName,
            customer_email: customerEmail,
            service: selectedService,
            project_details: projectDetails,
            to_email: companyEmail,
            title: "New Project Enquiry - MK Tech Solutions"
        };

        const originalButtonText = submitButton
            ? submitButton.textContent
            : "";

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        formMessage.textContent = "Sending your enquiry...";

        try {
            await window.emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams,
                { publicKey: EMAILJS_PUBLIC_KEY }
            );

            formMessage.textContent =
                "Thank you! Your enquiry was sent successfully.";

            contactForm.reset();
        } catch (error) {
            console.error("EmailJS error:", error);

            formMessage.textContent =
                "Sorry, your enquiry could not be sent. Please try again later.";
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        }
    });
}

/* MK Tech Solutions - Website JavaScript */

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

// 3. EmailJS contact form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const companyEmail = "mk.king.2425@gmail.com";

const EMAILJS_SERVICE_ID = "service_xg6o314";
const EMAILJS_TEMPLATE_ID = "template_mg9x2oh";
const EMAILJS_PUBLIC_KEY = "MyIHzsQwtepj_UVL5";

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        if (!window.emailjs) {
            formMessage.textContent =
                "Email service could not load. Please refresh and try again.";
            return;
        }

        const nameField = document.getElementById("name");
        const emailField = document.getElementById("email");
        const serviceField = document.getElementById("service");
        const messageField = document.getElementById("message");
        const submitButton = contactForm.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        if (
            !nameField ||
            !emailField ||
            !serviceField ||
            !messageField
        ) {
            formMessage.textContent =
                "Form fields are missing. Please check the website setup.";
            return;
        }

        const customerName = nameField.value.trim();
        const customerEmail = emailField.value.trim();
        const selectedService = serviceField.value;
        const projectDetails = messageField.value.trim();

        const templateParams = {
            customer_name: customerName,
            customer_email: customerEmail,
            service: selectedService,
            project_details: projectDetails,
            to_email: companyEmail,
            title: "New Project Enquiry - MK Tech Solutions"
        };

        const originalButtonText = submitButton
            ? submitButton.textContent
            : "";

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        formMessage.textContent = "Sending your enquiry...";

        try {
            await window.emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams,
                { publicKey: EMAILJS_PUBLIC_KEY }
            );

            formMessage.textContent =
                "Thank you! Your enquiry was sent successfully.";

            contactForm.reset();
        } catch (error) {
            console.error("EmailJS error:", error);

            formMessage.textContent =
                "Sorry, your enquiry could not be sent. Please try again later.";
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        }
    });
}
