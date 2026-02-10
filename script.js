// Update active nav link on scroll (supports .nav-link and .nav-links a)
const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".nav-link, .header-bar .nav-links a");
const backToTop = document.querySelector(".back-to-top");

function getSectionIdFromHref(href) {
    if (!href) return null;
    const hash = href.includes("#") ? href.split("#")[1] : null;
    return hash || null;
}

function setActiveSection() {
    const scrollY = window.scrollY;
    let current = "home";

    sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollY >= top - 100) {
            current = section.dataset.section;
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        const linkSection = getSectionIdFromHref(link.getAttribute("href"));
        if (linkSection === current) {
            link.classList.add("active");
        }
    });

    backToTop?.classList.toggle("visible", scrollY > 400);
}

// Smooth scroll for in-page nav links
navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        const href = link.getAttribute("href") || "";
        const hash = href.includes("#") ? href.split("#")[1] : null;
        if (hash) {
            const target = document.getElementById(hash);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
                document.querySelector(".header-nav-wrap")?.classList.remove("active");
                document.querySelector(".hamburger")?.classList.remove("active");
            }
        }
    });
});

backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Contact modal
const contactSection = document.querySelector(".contact-section");
const contactModal = document.getElementById("contactModal");
const contactForm = document.getElementById("contactForm");
const modalBackdrop = document.querySelector(".contact-modal-backdrop");
const modalClose = document.querySelector(".contact-modal-close");

function openContactModal() {
    contactModal?.classList.add("open");
    contactModal?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
    document.addEventListener("keydown", trapModalFocus);
}

function closeContactModal() {
    contactModal?.classList.remove("open");
    contactModal?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    document.removeEventListener("keydown", trapModalFocus);
}

function trapModalFocus(e) {
    if (e.key !== "Escape" && e.key !== "Tab") return;
    if (e.key === "Escape") {
        closeContactModal();
        return;
    }
    if (!contactModal?.classList.contains("open")) return;
    const focusable =
        contactModal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey) {
        if (document.activeElement === first) {
            e.preventDefault();
            last?.focus();
        }
    } else {
        if (document.activeElement === last) {
            e.preventDefault();
            first?.focus();
        }
    }
}

document.getElementById("contactSectionCta")?.addEventListener("click", openContactModal);
document.getElementById("heroGetInTouch")?.addEventListener("click", (e) => {
    e.preventDefault();
    openContactModal();
});
document.getElementById("footerGetInTouch")?.addEventListener("click", (e) => {
    e.preventDefault();
    openContactModal();
});

// Open modal with reason pre-selected from URL (?consult=it-services|preorder|tuning-kit|general)
function applyConsultParam() {
    const params = new URLSearchParams(window.location.search);
    const consult = params.get("consult");
    if (!consult) return;
    const reasonSelect = document.getElementById("contact-reason");
    if (!reasonSelect) return;
    const valueMap = {
        it: "it-services",
        "it-services": "it-services",
        preorder: "tuning-kit-preorder",
        "tuning-kit": "tuning-kit-preorder",
        general: "general",
    };
    const value = valueMap[consult] ?? consult;
    if (reasonSelect.querySelector(`option[value="${value}"]`)) {
        reasonSelect.value = value;
        openContactModal();
        history.replaceState({}, "", window.location.pathname + window.location.hash);
    }
}
window.addEventListener("load", applyConsultParam);

modalClose?.addEventListener("click", closeContactModal);
modalBackdrop?.addEventListener("click", closeContactModal);

contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const reasonSelect = document.getElementById("contact-reason");
    const reasonText =
        reasonSelect?.options[reasonSelect.selectedIndex]?.text ?? reasonSelect?.value ?? "General";
    const reasonValue = reasonSelect?.value ?? "general";
    const name = document.getElementById("contact-name").value;
    const email = document.getElementById("contact-email").value;
    const message = document.getElementById("contact-message").value;
    const subject = `Consultation: ${reasonValue} – ${name}`;
    const body = message + "\n\nFrom: " + email + "\nReason: " + reasonText;
    const mailto = `mailto:dcorrea@pftheory.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    closeContactModal();
    contactForm.reset();
});

window.addEventListener("scroll", setActiveSection);
window.addEventListener("load", setActiveSection);

// Hamburger: toggle mobile nav (menu is inside .header-nav-wrap)
const hamburger = document.querySelector(".hamburger");
const headerNavWrap = document.querySelector(".header-nav-wrap");

hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    headerNavWrap?.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", hamburger.classList.contains("active"));
});

// Dropdown: toggle open and close on outside click
const dropdownToggles = document.querySelectorAll(".dropdown-toggle");
const dropdowns = document.querySelectorAll(".dropdown");

dropdownToggles.forEach((toggle) => {
    toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        const dropdown = toggle.closest(".dropdown");
        const isOpen = dropdown?.classList.toggle("open");
        toggle.setAttribute("aria-expanded", isOpen);
        dropdowns.forEach((d) => {
            if (d !== dropdown) {
                d.classList.remove("open");
                d.querySelector(".dropdown-toggle")?.setAttribute("aria-expanded", "false");
            }
        });
    });
});

document.addEventListener("click", () => {
    dropdowns.forEach((d) => {
        d.classList.remove("open");
        d.querySelector(".dropdown-toggle")?.setAttribute("aria-expanded", "false");
    });
});

// Scroll reveal: add .visible / .reveal when elements enter viewport, with staggered delays for cards
function initScrollReveal() {
    const hero = document.querySelector(".hero");
    const cards = document.querySelectorAll(".pillar-card");
    const observerOptions = { rootMargin: "0px 0px -40px 0px", threshold: 0.1 };
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains("hero")) {
                    entry.target.classList.add("reveal");
                } else {
                    const card = entry.target;
                    if (!prefersReducedMotion && card.dataset.staggerIndex != null) {
                        const delay = Number(card.dataset.staggerIndex) * 80;
                        card.style.transitionDelay = `${delay}ms`;
                    }
                    card.classList.add("visible");
                }
            }
        });
    }, observerOptions);

    hero && observer.observe(hero);
    cards.forEach((card, index) => {
        card.dataset.staggerIndex = String(index);
        observer.observe(card);
    });
}
window.addEventListener("load", initScrollReveal);
