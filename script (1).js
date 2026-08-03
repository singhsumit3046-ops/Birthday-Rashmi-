// Scroll to letter on button click
const btn = document.getElementById("surpriseBtn");

btn.addEventListener("click", () => {
    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });

    createConfetti();
});

// Floating Hearts Background
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const hearts = [];

for (let i = 0; i < 60; i++) {
    hearts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 6 + 3,
        speed: Math.random() * 1.5 + 0.5
    });
}

function drawHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    hearts.forEach(h => {
        ctx.beginPath();
        ctx.fillStyle = "rgba(255, 80, 140, 0.5)";
        ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
        ctx.fill();

        h.y -= h.speed;

        if (h.y < -10) {
            h.y = canvas.height + 10;
            h.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(drawHearts);
}

drawHearts();

// Simple Confetti
function createConfetti() {
    for (let i = 0; i < 120; i++) {
        let conf = document.createElement("div");

        conf.style.position = "fixed";
        conf.style.left = Math.random() * 100 + "vw";
        conf.style.top = "-20px";
        conf.style.width = "10px";
        conf.style.height = "10px";

        const colors = [
            "#ff4d88",
            "#ffd700",
            "#ff99cc",
            "#ffffff",
            "#ff66b3"
        ];

        conf.style.background = colors[Math.floor(Math.random() * colors.length)];
        conf.style.borderRadius = "50%";
        conf.style.zIndex = "9999";
        conf.style.pointerEvents = "none";
        conf.style.transition = "transform 4s linear, top 4s linear, opacity 4s";

        document.body.appendChild(conf);

        setTimeout(() => {
            conf.style.top = "110vh";
            conf.style.transform = `translateX(${Math.random() * 300 - 150}px) rotate(720deg)`;
            conf.style.opacity = "0";
        }, 30);

        // Remove element after animation
        setTimeout(() => {
            conf.remove();
        }, 4000);
    }
}

// Hide loader after page loads
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => {
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }, 1500);
});
