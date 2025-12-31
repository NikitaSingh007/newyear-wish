/* 🎵 Music */
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let playing = false;

musicBtn.onclick = () => {
    if (!playing) {
        music.play();
        musicBtn.textContent = "🔈";
    } else {
        music.pause();
        musicBtn.textContent = "🔊";
    }
    playing = !playing;
};

/* 🎊 Confetti (touch only) */
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");

confettiCanvas.width = innerWidth;
confettiCanvas.height = innerHeight;

const colors = ["#ff0","#0f0","#0ff","#f0f","#ff5733","#33ff57","#3385ff"];
let particles = [];

function createConfetti(x, y) {
    for (let i = 0; i < 60; i++) {
        particles.push({
            x,
            y,
            r: Math.random() * 6 + 4,
            dx: (Math.random() - 0.5) * 10,
            dy: (Math.random() - 1) * 12,
            gravity: 0.35,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 100
        });
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    particles = particles.filter(p => p.life > 0);

    particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        p.dy += p.gravity;
        p.life--;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
    });

    requestAnimationFrame(animateConfetti);
}

animateConfetti();

function handleInteraction(e) {
    const x = e.clientX ?? e.touches[0].clientX;
    const y = e.clientY ?? e.touches[0].clientY;
    createConfetti(x, y);
}

confettiCanvas.addEventListener("click", handleInteraction);
confettiCanvas.addEventListener("touchstart", handleInteraction);

/* 🎆 Fireworks */
const fwCanvas = document.getElementById("fireworks");
const fctx = fwCanvas.getContext("2d");

fwCanvas.width = innerWidth;
fwCanvas.height = innerHeight;

function firework() {
    const x = Math.random() * innerWidth;
    const y = Math.random() * innerHeight * 0.4;
    const color = colors[Math.floor(Math.random() * colors.length)];

    fctx.save();
    fctx.globalCompositeOperation = "lighter";

    for (let i = 0; i < 40; i++) {
        const angle = (Math.PI * 2 / 40) * i;
        const length = Math.random() * 120 + 40;

        fctx.beginPath();
        fctx.strokeStyle = color;
        fctx.lineWidth = 2;
        fctx.moveTo(x, y);
        fctx.lineTo(
            x + Math.cos(angle) * length,
            y + Math.sin(angle) * length
        );
        fctx.stroke();
    }

    fctx.restore();

    setTimeout(() => {
        fctx.fillStyle = "rgba(0,0,0,0.2)";
        fctx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);
    }, 250);
}

setInterval(firework, 900);

/* 🔄 Resize */
window.addEventListener("resize", () => {
    confettiCanvas.width = fwCanvas.width = innerWidth;
    confettiCanvas.height = fwCanvas.height = innerHeight;
});
