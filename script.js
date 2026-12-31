const message = `Happy New Year meri jaan 🌼❤️🧿

ami jani ami onk vul korechi jeta tomake hurt koreche but ami tomake kono din o hurt korte chai ni er chai o na.

ami jani ami khub kharap but tomake ami sotti e valobasi. ha besi tomake dhakate pari na but jetuku e kortam ba kori nijer valobasa diye kori. ami jani tumi pabe Amer theke o valo 😁

Er notun bosor e thakur er kache atai chai tumi jano sara jibon valo theko er tomer sob sopno puron hok ❤️🤞🧿

er tomer sob sopno puron hok atai chai thakur er kache 🧿🌼

Er jodi kono din o nije k aka mone hoi akta sms kore dio ami achi er thakbo wait kore thakbo tomer sms er.

chesta korbo tomer mood thik kore deyor but ami aro bigre di 🥲🥲 oter jonno sorry but chesta korbo 🙂

valo thako er kono problem hole amake bolbe jani ami kabla 🙂 Tayo chesta korbo thik korar 😁🌼

Er sara jibon hasi khushi thakbe 🌼❤️🧿 

er ami jani tumi parbe exam e bujhle to be confident pabe tumi 🤞🌼

Ami jani ami onk vul kori ami ogulo thik korte chai Tayo vul hoye jai.

ami chai tumi jano amake mere gal diye thik kore nayo tomer moto kore nayo. amer tomer kache ai tuku e request please cere jeyo na er onno kayo k ami tomer jaiga dite parbo na 😔❤️‍🩹

tumi jamon bolbe ami serokom e hobo 😔🥀

thik ache tumi na chele na.

Thik ache amara thaloa friend hisebe kotha bolte pari ?? Please 😔🙏

ami er besi besi korbo na 😔
Tumi amke ignore koro ba gal dayo maro tayo ami tomer e thakbo ❤️‍🩹😔`;

let i = 0;
let typingStarted = false;

// Open the envelope
function openLetter() {
    const letter = document.getElementById("letter");
    const music = document.getElementById("bgMusic");

    letter.style.display = "block";

    if (music) {
        music.play().catch(error => console.log(error));
    }

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    typeWriter();

    if (typeof startFireworks === "function") {
        startFireworks();
    }

    if (typeof createConfetti === "function") {
        createConfetti();
    }
}

// Typewriter effect with emoji support
const characters = Array.from(message);

function typeWriter() {
    if (i < characters.length) {
        document.getElementById("typing")
            .textContent += characters[i];

        i++;
        setTimeout(typeWriter, 20);
    }
}

// Floating hearts
function createHeart() {
    const heart = document.createElement("span");
    heart.classList.add("heart");

    const symbols = ["❤️", "💕", "💖", "🌸", "🌼", "🧿"];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 95 + "vw";
    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 500);

function startFireworks() {

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    const canvas = document.getElementById("fireworks");
    const ctx = canvas.getContext("2d");

    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    let particles = [];

    function burst() {

        const x = Math.random() * width;
        const y = Math.random() * height * 0.5;

        const hue = Math.random() * 360;

        for (let i = 0; i < 45; i++) {

            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 1;

            particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                color: `hsl(${hue}, 100%, 65%)`
            });
        }
    }

    let start = performance.now();
    let lastBurst = -500;

    function animate(now) {

        ctx.clearRect(0, 0, width, height);

        const elapsed = now - start;

        if (elapsed < 4000 &&
            elapsed - lastBurst > 500) {

            burst();
            lastBurst = elapsed;
        }

        particles.forEach(p => {

            p.x += p.vx;
            p.y += p.vy;

            p.vy += 0.025;
            p.life -= 0.015;

            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;

            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();
        });

        particles = particles.filter(p => p.life > 0);

        ctx.globalAlpha = 1;

        if (elapsed < 4000 || particles.length > 0) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, width, height);
        }
    }

    requestAnimationFrame(animate);
}

function createConfetti() {

    const colors = [
        "#ff4081",
        "#ffeb3b",
        "#e91e63",
        "#9c27b0",
        "#00bcd4"
    ];

    for (let i = 0; i < 60; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 4500);
    }
}

function createSnowflake() {

    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");

    snowflake.innerHTML = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";

    snowflake.style.fontSize =
        (Math.random() * 15 + 10) + "px";

    snowflake.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    document.getElementById("snow").appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 10000);
}

setInterval(createSnowflake, 300);

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".memory img").forEach(img => {

    img.addEventListener("click", function () {

        lightbox.style.display = "flex";

        lightboxImg.src = this.src;

        lightboxCaption.textContent =
            this.parentElement.querySelector("p").textContent;

    });

});

closeLightbox.onclick = function () {
    lightbox.style.display = "none";
};

lightbox.onclick = function (event) {
    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }
};

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        lightbox.style.display = "none";
    }
});

function toggleMusic() {

    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (music.paused) {

        music.play().then(() => {
            musicBtn.innerHTML = "🔊";
        }).catch(error => {
            console.error("Music error:", error);
        });

    } else {

        music.pause();
        musicBtn.innerHTML = "🔇";

    }
}