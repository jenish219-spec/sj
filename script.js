
// =====================================
// 1. NEW YEAR COUNTDOWN
// =====================================

const targetDate = new Date(2027, 0, 1, 0, 0, 0).getTime();

function updateCountdown() {
    const now = Date.now();
    const difference = targetDate - now;

    if (difference <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.getElementById("countdown-message").textContent =
            "🎆 HAPPY NEW YEAR 2027! 🎆";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

    document.getElementById("countdown-message").textContent =
        "A beautiful new chapter is almost here ❤️";
}

updateCountdown();
setInterval(updateCountdown, 1000);


// =====================================
// 2. MUSIC BUTTON
// =====================================

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "♫ Pause Music";
        } catch (error) {
            musicBtn.textContent = "Music file not found!";
        }
    } else {
        music.pause();
        musicBtn.textContent = "♫ Play Music";
    }
});


// =====================================
// 3. SURPRISE BUTTON
// =====================================

document.getElementById("surpriseBtn").addEventListener("click", () => {
    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });

    launchFireworks();
});


// =====================================
// 4. FINAL SURPRISE
// =====================================

document.getElementById("finalBtn").addEventListener("click", () => {
    const message = document.getElementById("finalMessage");

    message.classList.toggle("show");

    if (message.classList.contains("show")) {
        document.getElementById("finalBtn").textContent =
            "Surprise Opened ❤️";

        launchFireworks();
    }
});


// =====================================
// 5. FIREWORKS ANIMATION
// =====================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let animationRunning = false;

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createFirework(x, y) {
    const colors = ["#ffd700", "#ff355e", "#ffffff", "#e8b75a"];

    for (let i = 0; i < 65; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1.5;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 100,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.035;
        particle.vx *= 0.99;
        particle.life -= 1.2;

        ctx.globalAlpha = Math.max(0, particle.life / 100);
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
        ctx.fill();

        if (particle.life <= 0) {
            particles.splice(index, 1);
        }
    });

    ctx.globalAlpha = 1;

    if (particles.length > 0) {
        requestAnimationFrame(animateFireworks);
    } else {
        animationRunning = false;
    }
}

function launchFireworks() {
    for (let i = 0; i < 5; i++) {
        createFirework(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight * 0.65
        );
    }

    if (!animationRunning) {
        animationRunning = true;
        animateFireworks();
    }
}

// Small fireworks automatically appear occasionally.
setInterval(() => {
    if (document.visibilityState === "visible") {
        createFirework(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight * 0.5
        );

        if (!animationRunning) {
            animationRunning = true;
            animateFireworks();
        }
    }
}, 5000);
