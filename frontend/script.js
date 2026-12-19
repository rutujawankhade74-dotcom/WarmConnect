
// ===== SECTION ZOOM ANIMATION =====

const sections = document.querySelectorAll(
    "header, .hero, .impact, .about, .how-it-works, .donate-section, .donation-form, footer"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                } else {
                    entry.target.classList.remove("show");
                }
            });
        },
        { threshold: 0.15 }
    );

    sections.forEach((section) => {
        section.classList.add("zoom-section");
        observer.observe(section);
    });

    // ===== INDIVIDUAL CARD ZOOM ANIMATION =====

    const cards = document.querySelectorAll(
        ".impact-card, .step-card"
    );

    const cardObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("card-show");
                } else {
                    entry.target.classList.remove("card-show");
                }
            });
        },
        { threshold: 0.2 }
    );

    cards.forEach((card) => {
        cardObserver.observe(card);
    });
}

// ===== WARMC0NNECT SNOWFALL EFFECT =====

const snowContainer = document.getElementById("snow");

function createSnowflake() {
    if (!snowContainer) return;

    const snowflake = document.createElement("div");

    snowflake.className = "snowflake";
    snowflake.textContent = "❄";
    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = Math.random() * 15 + 10 + "px";

    const duration = Math.random() * 5 + 5;

    snowflake.style.animationDuration = duration + "s";
    snowflake.style.opacity = Math.random();

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}

if (snowContainer) {
    setInterval(createSnowflake, 150);

    for (let i = 0; i < 30; i++) {
        setTimeout(createSnowflake, i * 100);
    }
}
