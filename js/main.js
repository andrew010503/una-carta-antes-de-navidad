
/* ==================================
   PARTÍCULAS DE NIEVE
================================== */

const snowContainer = document.getElementById("snow");

function createSnow() {
    if (!snowContainer) return;

    for (let i = 0; i < 80; i++) {
        const snowflake = document.createElement("div");
        snowflake.classList.add("snowflake");

        const size = Math.random() * 4 + 2;

        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        snowflake.style.left = `${Math.random() * 100}%`;
        snowflake.style.animationDuration = `${Math.random() * 8 + 5}s`;
        snowflake.style.animationDelay = `${Math.random() * 8}s`;

        snowContainer.appendChild(snowflake);
    }
}

createSnow();


/* ==================================
   ELEMENTOS DEL PROYECTO
================================== */

const intro = document.getElementById("intro");
const letterScene = document.getElementById("letterScene");
const messageScene = document.getElementById("messageScene");
const memoryScene = document.getElementById("memoryScene");
const finalScene = document.getElementById("finalScene");

const startButton = document.getElementById("startButton");
const waxSeal = document.getElementById("waxSeal");
const envelope = document.getElementById("envelope");

const readLetterButton = document.getElementById("readLetterButton");
const continueMemoryButton = document.getElementById("continueMemoryButton");
const revealMemoryButton = document.getElementById("revealMemoryButton");

const touchIndicator = document.getElementById("touchIndicator");
const memoryVideoContainer = document.getElementById("memoryVideoContainer");
const alexanderVideo = document.getElementById("alexanderVideo");

const backgroundMusic = document.getElementById("backgroundMusic");


/* ==================================
   MÚSICA AMBIENTAL
================================== */

backgroundMusic.volume = 0.80;

function startBackgroundMusic() {
    if (backgroundMusic.paused) {
        backgroundMusic.play()
            .then(() => {
                console.log("Música ambiental reproduciéndose.");
                document.removeEventListener("click", startBackgroundMusic);
                document.removeEventListener("keydown", startBackgroundMusic);
            })
            .catch(error => {
                console.log("Esperando interacción para reproducir música:", error);
            });
    }
}

// Intentar reproducir al cargar
startBackgroundMusic();

// Alternativa si el navegador bloquea el autoplay
document.addEventListener("click", startBackgroundMusic);
document.addEventListener("keydown", startBackgroundMusic);


/* ==================================
   TRANSICIÓN A LA ESCENA DEL SOBRE
================================== */

startButton.addEventListener("click", () => {

    startBackgroundMusic();

    intro.classList.add("fade-out");

    setTimeout(() => {
        intro.classList.add("hidden");

        letterScene.classList.remove("hidden");
        letterScene.classList.add("fade-in");

    }, 1000);

});


/* ==================================
   APERTURA DEL SOBRE
================================== */

waxSeal.addEventListener("click", () => {

    if (envelope.classList.contains("opened")) return;

    envelope.classList.add("opened");

    if (touchIndicator) {
        touchIndicator.style.display = "none";
    }

});


/* ==================================
   TRANSICIÓN A LA CARTA COMPLETA
================================== */

readLetterButton.addEventListener("click", () => {

    if (readLetterButton.disabled) return;

    readLetterButton.disabled = true;
    letterScene.classList.add("fade-out");

    setTimeout(() => {

        letterScene.classList.add("hidden");

        messageScene.classList.remove("hidden");
        messageScene.classList.add("fade-in");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 900);

});


/* ==================================
   TRANSICIÓN AL PENSADERO
================================== */

continueMemoryButton.addEventListener("click", () => {

    messageScene.classList.add("fade-out");

    setTimeout(() => {

        messageScene.classList.add("hidden");

        memoryScene.classList.remove("hidden");
        memoryScene.classList.add("fade-in");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 900);

});


/* ==================================
   REVELAR Y REPRODUCIR EL RECUERDO
================================== */

revealMemoryButton.addEventListener("click", () => {

    revealMemoryButton.disabled = true;
    revealMemoryButton.style.display = "none";

    const instruction = document.querySelector(".memory-instruction");
    const pensieve = document.querySelector(".pensieve-container");

    if (instruction) {
        instruction.style.display = "none";
    }

    if (pensieve) {
        pensieve.classList.add("memory-awakened");
    }

    memoryVideoContainer.classList.remove("hidden");
    memoryVideoContainer.classList.add("revealed");

    alexanderVideo.play().catch(error => {
        console.log("El video necesita iniciarse manualmente:", error);
    });

});


/* ==================================
   TRANSICIÓN AL FINAL DEL CUENTO
================================== */

alexanderVideo.addEventListener("ended", () => {

    memoryScene.classList.add("fade-out");

    setTimeout(() => {

        memoryScene.classList.add("hidden");

        finalScene.classList.remove("hidden");
        finalScene.classList.add("fade-in");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1200);

});
