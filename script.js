
/* =====================================
   SARANG — PORTFOLIO INTERACTIONS
   ===================================== */

// Change your email address here.
const PORTFOLIO_EMAIL = "sarangnandhu2125@gmail.com";

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  // Close the menu after selecting a section.
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });

  // Close the menu when Escape is pressed.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
  });
}

// Email button
const emailButton = document.getElementById("email-button");
const contactHint = document.getElementById("contact-hint");

if (emailButton) {
  emailButton.addEventListener("click", () => {
    const subject = encodeURIComponent(
      "Portfolio enquiry — Sarang Radha Krishnapillai"
    );

    const body = encodeURIComponent(
      "Hi Sarang,\n\nI visited your portfolio and would like to connect.\n\n"
    );

    const mailtoUrl =
      `mailto:${PORTFOLIO_EMAIL}?subject=${subject}&body=${body}`;

    if (!PORTFOLIO_EMAIL || !PORTFOLIO_EMAIL.includes("@")) {
      if (contactHint) {
        contactHint.textContent = "Please configure your email address in script.js.";
      }
      return;
    }

    window.location.href = mailtoUrl;

    if (contactHint) {
      contactHint.textContent =
        "If your email app did not open, check your default mail application settings.";
    }
  });
}
