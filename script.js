
const startButton = document.getElementById("startButton");
const secretButton = document.getElementById("secretButton");
const secretMessage = document.getElementById("secretMessage");
const heartsContainer = document.getElementById("hearts");
const stickerButtons = document.querySelectorAll(".sticker");
const stickerResult = document.getElementById("stickerResult");

// Navegación
startButton.addEventListener("click", () => {
    document.getElementById("intro").scrollIntoView({
        behavior: "smooth"
    });
});

// Mensaje secreto
secretButton.addEventListener("click", () => {
    secretMessage.classList.toggle("active");

    secretButton.textContent =
        secretMessage.classList.contains("active")
        ? "CERRAR MENSAJE 💗"
        : "DESCUBRIR MENSAJE 💌";
});

// Stickers interactivos
stickerButtons.forEach(button => {
    button.addEventListener("click", () => {
        stickerResult.textContent = button.dataset.message;

        button.animate([
            { transform: "scale(1)" },
            { transform: "scale(1.2) rotate(8deg)" },
            { transform: "scale(1)" }
        ], {
            duration: 350
        });
    });
});

// Corazones flotantes
function createHeart() {
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 7) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 12000);
}

setInterval(createHeart, 650);

console.log("❤️ YULI.exe iniciado correctamente");
