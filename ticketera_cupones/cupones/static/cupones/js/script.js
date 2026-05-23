
/* ========================= */
/* CONTADOR DE DIAS */
/* ========================= */

const startDate = new Date("2025-01-01");
const today = new Date();

const difference = today - startDate;

const daysTogether = Math.floor(
    difference / (1000 * 60 * 60 * 24)
);

document.getElementById("days-counter").innerText =
    daysTogether;

/* ========================= */
/* LLUVIA DE CORAZONES */
/* ========================= */

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💜";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

/* Corazones automáticos */
setInterval(createHeart, 700);

/* ========================= */
/* BOTONES DE CUPONES */
/* ========================= */

const buttons =
    document.querySelectorAll(".redeem-btn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        button.innerText =
            "Ya fue canjeado 💕";

        button.style.background =
            "#BDBDBD";

        button.disabled = true;

        /* Explosion de corazones */
        for (let i = 0; i < 15; i++) {
            createHeart();
        }

    });

});
