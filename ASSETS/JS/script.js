// ==========================
// LANGUAGE SYSTEM
// ==========================
function setLanguage(lang) {
    localStorage.setItem("lang", lang);

    // ======================
    // TEXTES (data-fr / data-en)
    // ======================
    document.querySelectorAll("[data-fr]").forEach(el => {
        const value = el.getAttribute(`data-${lang}`);

        if (!value) return;

        if (el.dataset.html === "true") {
            el.innerHTML = value;
        } else {
            el.innerText = value;
        }
    });

    // ======================
    // PLACEHOLDERS
    // ======================
    document.querySelectorAll("[data-fr-placeholder]").forEach(el => {
        const value = el.getAttribute(`data-${lang}-placeholder`);
        if (value) el.placeholder = value;
    });

    // ======================
    // TAGLINE SWITCH
    // ======================
    const frTag = document.getElementById("tagline-fr");
    const enTag = document.getElementById("tagline-en");

    if (frTag && enTag) {
        frTag.style.display = (lang === "fr") ? "flex" : "none";
        enTag.style.display = (lang === "en") ? "flex" : "none";
    }

    // ======================
    // BUTTON ACTIVE STATE
    // ======================
    const btnFr = document.getElementById("btn-fr");
    const btnEn = document.getElementById("btn-en");

    if (btnFr && btnEn) {
        btnFr.classList.toggle("active", lang === "fr");
        btnEn.classList.toggle("active", lang === "en");
    }
}


// ==========================
// MAIN APP
// ==========================
document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // INIT LANGUAGE (IMPORTANT)
    // ==========================
    const lang = localStorage.getItem("lang") || "fr";
    setLanguage(lang);

    // ==========================
    // AOS init
    // ==========================
    AOS.init({ duration: 1000, once: true });

    // ==========================
    // Scroll icons
    // ==========================
    const scrollContainer = document.querySelector(".scroll-container");
    const aboutSection = document.querySelector("#section-about");

    function toggleScrollIcons() {
        if (!scrollContainer || !aboutSection) return;

        const aboutPosition = aboutSection.getBoundingClientRect().top;

        if (aboutPosition <= window.innerHeight * 0.5) {
            scrollContainer.style.opacity = "1";
            scrollContainer.style.visibility = "visible";
        } else {
            scrollContainer.style.opacity = "0";
            scrollContainer.style.visibility = "hidden";
        }
    }

    window.addEventListener("scroll", toggleScrollIcons);
    toggleScrollIcons();

    // ==========================
    // Popup Contact
    // ==========================
    window.togglePopup = function () {
        const popup = document.getElementById("popup");
        if (popup) popup.classList.toggle("active");
    };

    // ==========================
    // Skills slider
    // ==========================
    const groups = document.querySelectorAll(".skills-group");

    if (groups.length > 0) {
        let index = 0;

        setInterval(() => {
            groups[index].classList.remove("active");
            index = (index + 1) % groups.length;
            groups[index].classList.add("active");
        }, 5000);
    }

    // ==========================
    // Project filters
    // ==========================
    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", function () {

            filterButtons.forEach(button => button.classList.remove("active"));
            this.classList.add("active");

            const filter = this.dataset.filter;

            document.querySelectorAll(".project-card").forEach(card => {

                if (filter === "all") {
                    card.classList.remove("hidden");
                    return;
                }

                const categories = card.dataset.category || "";

                if (categories.includes(filter)) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });

    // ==========================
    // Reveal animation
    // ==========================
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(reveal => observer.observe(reveal));
});


// ==========================
// INTRO ANIMATION
// ==========================
window.addEventListener("load", () => {
    setTimeout(() => {
        const intro = document.querySelector(".intro-animation");

        if (intro) {
            intro.style.transition = "opacity 1s ease";
            intro.style.opacity = "0";

            setTimeout(() => {
                intro.style.display = "none";
                document.body.style.overflow = "auto";
            }, 1000);
        }
    }, 2000);
});
