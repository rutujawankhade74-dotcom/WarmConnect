
// ===== WARMC0NNECT SNOWFALL ANIMATION =====

const snowContainer = document.getElementById("snow");

function createSnowflake() {
    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");
    snowflake.innerHTML = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";

    snowflake.style.fontSize =
        Math.random() * 15 + 10 + "px";

    snowflake.style.opacity = Math.random();

    snowflake.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 10000);
}

// Create snowflakes continuously
setInterval(createSnowflake, 200);
