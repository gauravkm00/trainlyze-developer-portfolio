
// ======================================
// 1. THEME SWITCHER
// ======================================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
}

function updateThemeIcon() {
    themeToggle.textContent =
        document.body.classList.contains("light") ? "☾" : "☀";
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const currentTheme = document.body.classList.contains("light")
        ? "light"
        : "dark";

    localStorage.setItem("portfolio-theme", currentTheme);
    updateThemeIcon();
});


// ======================================
// 2. MOBILE NAVIGATION
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});


// ======================================
// 3. CONTACT MODAL
// ======================================

const contactModal = document.getElementById("contactModal");
const openContact = document.getElementById("openContact");
const closeContact = document.getElementById("closeContact");

function openModal() {
    contactModal.classList.add("active");
    contactModal.setAttribute("aria-hidden", "false");
    document.getElementById("name").focus();
}

function closeModal() {
    contactModal.classList.remove("active");
    contactModal.setAttribute("aria-hidden", "true");
}

openContact.addEventListener("click", openModal);
closeContact.addEventListener("click", closeModal);

contactModal.addEventListener("click", (event) => {
    if (event.target === contactModal) {
        closeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" &&
        contactModal.classList.contains("active")) {
        closeModal();
    }
});


// ======================================
// 4. CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Prevent empty values
    if (!name || !email || !message) {
        formFeedback.textContent =
            "Please fill in all fields.";
        return;
    }

    // Name validation
    if (name.length < 2) {
        formFeedback.textContent =
            "Name must contain at least 2 characters.";
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formFeedback.textContent =
            "Please enter a valid email address.";
        return;
    }

    // Message validation
    if (message.length < 10) {
        formFeedback.textContent =
            "Message must contain at least 10 characters.";
        return;
    }

    formFeedback.textContent =
        "Form validated successfully! Thank you for contacting me.";

    contactForm.reset();
});


// ======================================
// 5. DYNAMIC COPYRIGHT YEAR
// ======================================

document.getElementById("year").textContent =
    new Date().getFullYear();

// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    "section, .project-card, .skill-card, .hero-card"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

revealElements.forEach((element) => {
    observer.observe(element);
});
