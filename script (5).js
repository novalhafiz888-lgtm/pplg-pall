/* =========================================
   PORTFOLIO NOVAL HAFIZH
   JAVASCRIPT INTERACTIONS
========================================= */


/* =========================================
   TYPING EFFECT
========================================= */

const typingText = document.getElementById("typing-text");

const textList = [
    "WEB DEVELOPER",
    "JAVA DEVELOPER",
    "PROGRAMMER",
    "CREATIVE CODER"
];

let textIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {
    if (!typingText) return;

    const currentText = textList[textIndex];

    if (!deleting) {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentText.length) {
            deleting = true;
            setTimeout(typingEffect, 1500);
            return;
        }
    } else {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            textIndex = (textIndex + 1) % textList.length;
        }
    }

    setTimeout(typingEffect, deleting ? 50 : 100);
}

if (typingText) {
    typingEffect();
}


/* =========================================
   SCORE COUNTER
========================================= */

const scoreElement = document.getElementById("score");
let score = 0;

function updateScore() {
    if (!scoreElement) return;

    scoreElement.textContent = String(score).padStart(6, "0");
}

function addScore(points) {
    score = (score + points) % 1000000;
    updateScore();
}

if (scoreElement) {
    setInterval(() => {
        addScore(Math.floor(Math.random() * 50) + 10);
    }, 2000);
}


/* =========================================
   SKILL BAR ANIMATION
========================================= */

const skillCards = document.querySelectorAll(".skill-card");

if ("IntersectionObserver" in window) {
    const skillObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const progress = entry.target.querySelector(".skill-progress");

                if (progress) {
                    progress.style.width = progress.dataset.width || "0%";
                }

                observer.unobserve(entry.target);
            });
        },
        { threshold: 0.3 }
    );

    skillCards.forEach((card) => skillObserver.observe(card));

} else {
    skillCards.forEach((card) => {
        const progress = card.querySelector(".skill-progress");

        if (progress) {
            progress.style.width = progress.dataset.width || "0%";
        }
    });
}


/* =========================================
   PROJECT CARD SCORE
========================================= */

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
        addScore(100);
    });
});


/* =========================================
   PACMAN CLICK EFFECT
========================================= */

const pacman = document.querySelector(".pacman");

if (pacman) {
    pacman.setAttribute("role", "button");
    pacman.setAttribute("tabindex", "0");
    pacman.setAttribute(
        "aria-label",
        "Klik Pacman untuk mendapatkan score"
    );

    function activatePacman() {
        addScore(500);

        pacman.style.filter =
            "drop-shadow(0 0 15px #ffd900)";

        setTimeout(() => {
            pacman.style.filter = "";
        }, 500);
    }

    pacman.addEventListener("click", activatePacman);

    pacman.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            activatePacman();
        }
    });
}


/* =========================================
   LANGUAGE SWITCHER
========================================= */

const languageButtons =
    document.querySelectorAll(".language-button");

const indonesiaContent =
    document.getElementById("about-indonesia");

const englishContent =
    document.getElementById("about-english");

const aboutHeading =
    document.getElementById("about-heading");

const aboutHeadings = {
    id: "HALO, SAYA NOVAL HAFIZH",
    en: "HELLO, I'M NOVAL HAFIZH"
};

function setLanguage(language) {
    if (!indonesiaContent || !englishContent) return;

    const showIndonesia = language === "id";

    indonesiaContent.classList.toggle(
        "hidden",
        !showIndonesia
    );

    englishContent.classList.toggle(
        "hidden",
        showIndonesia
    );

    if (aboutHeading) {
        aboutHeading.textContent =
            aboutHeadings[language] || aboutHeadings.id;
    }

    languageButtons.forEach((button) => {
        const isActive =
            button.dataset.language === language;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );
    });
}

languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
        setLanguage(button.dataset.language);
    });
});

// Bahasa awal adalah Indonesia.
setLanguage("id");


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle =
    document.getElementById("menu-toggle");

const navMenu =
    document.getElementById("nav-menu");

if (menuToggle && navMenu) {
    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {
        const isOpen =
            navMenu.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Tutup menu" : "Buka menu"
        );

        menuToggle.textContent =
            isOpen ? "✕" : "☰";
    });

    navMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Buka menu"
            );

            menuToggle.textContent = "☰";
        });
    });
}


/* =========================================
   SMOOTH NAVIGATION
========================================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");

        // Abaikan link placeholder seperti href="#".
        if (!href || href === "#") {
            event.preventDefault();
            return;
        }

        const target = document.querySelector(href);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});


/* =========================================
   SECTION REVEAL ANIMATION
========================================= */

const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show-section");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });

} else {
    sections.forEach((section) => {
        section.classList.add("show-section");
    });
}


/* =========================================
   SECTION REVEAL STYLE
========================================= */

const revealStyle = document.createElement("style");

revealStyle.textContent = `
    .section {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.7s ease, transform 0.7s ease;
    }

    .section.show-section {
        opacity: 1;
        transform: translateY(0);
    }

    @media (prefers-reduced-motion: reduce) {
        .section,
        .section.show-section {
            opacity: 1;
            transform: none;
            transition: none;
        }
    }
`;

document.head.appendChild(revealStyle);


/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log(`
====================================
       NOVAL HAFIZH PORTFOLIO
====================================

PLAYER 01 READY!

> HTML loaded
> CSS loaded
> JavaScript loaded
> Language system ready
> Arcade score system ready

====================================
`);
