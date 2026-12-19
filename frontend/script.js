
// ===== SECTION ZOOM ANIMATION =====

const sections = document.querySelectorAll(
    "header, .hero, .impact, .about, .how-it-works, .donate-section, .donation-form, footer"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            } else {

                // Remove this class to animate again
                // whenever the user scrolls back.

                entry.target.classList.remove("show");

            }

        });

    },
    {
        threshold: 0.15
    }
);

// Apply animation to every section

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
    {
        threshold: 0.2
    }
);

cards.forEach((card) => {
    cardObserver.observe(card);
});

// ===== WARMC0NNECT SNOWFALL EFFECT =====

const snowContainer = document.getElementById("snow");

function createSnowflake() {

    if (!snowContainer) return;

    const snowflake = document.createElement("div");

    snowflake.className = "snowflake";
    snowflake.textContent = "❄";

    // Random horizontal position
    snowflake.style.left = Math.random() * 100 + "vw";

    // Random snowflake size
    snowflake.style.fontSize =
        Math.random() * 15 + 10 + "px";

    // Random falling speed
    const duration = Math.random() * 5 + 5;

    snowflake.style.animationDuration = duration + "s";

    // Random transparency
    snowflake.style.opacity = Math.random();

    snowContainer.appendChild(snowflake);

    // Remove after animation
    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);

}

// Create snowflakes continuously
setInterval(createSnowflake, 150);

// Create initial snowflakes
for (let i = 0; i < 30; i++) {
    setTimeout(createSnowflake, i * 100);
}
