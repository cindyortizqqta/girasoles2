const canvas = document.getElementById("garden");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let wind = 0;
const sunflowers = [];
const MAX_FLOWERS = 30;
let spawnTimer = 0;

/* ☁️ NUBES (NO INTERFIEREN) */
const clouds = [];
for (let i = 0; i < 5; i++) {
    clouds.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.3,
        size: 60 + Math.random() * 60,
        speed: 0.1 + Math.random() * 0.15
    });
}

class Sunflower {
    constructor(x, y, scale, depth) {
        this.x = x;
        this.y = y;
        this.scale = scale;
        this.depth = depth;
        this.t = Math.random() * 1000;
        this.growth = 0;
    }

    drawStem(angle) {
        ctx.strokeStyle = "#2f6b3a";
        ctx.lineWidth = 6 * this.scale;
        ctx.beginPath();
        ctx.moveTo(this.x, canvas.height);
        ctx.quadraticCurveTo(
            this.x + Math.sin(angle) * 40 * this.scale,
            canvas.height - (canvas.height - this.y) * this.growth,
            this.x,
            this.y + (canvas.height - this.y) * (1 - this.growth)
        );
        ctx.stroke();
    }

    drawPetals(angle) {
        if (this.growth < 1) return;
        const petals = 24;
        const r = 28 * this.scale;

        for (let i = 0; i < petals; i++) {
            const a = (Math.PI * 2 / petals) * i + angle;
            ctx.fillStyle = "#f4c430";
            ctx.beginPath();
            ctx.ellipse(
                this.x + Math.cos(a) * r,
                this.y + Math.sin(a) * r,
                10 * this.scale,
                24 * this.scale,
                a,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }
    }

    drawCenter() {
        if (this.growth < 1) return;
        ctx.fillStyle = "#5b3a1e";
        ctx.beginPath();
        ctx.arc(this.x, this.y, 18 * this.scale, 0, Math.PI * 2);
        ctx.fill();
    }

    update() {
        this.t += 0.02;
        this.growth = Math.min(this.growth + 0.01, 1);
        const sway = Math.sin(this.t) * 0.6 + wind * this.depth;
        this.drawStem(sway);
        this.drawPetals(sway);
        this.drawCenter();
    }
}

/* 🔵 CIELO AZUL (ANTES ROSADO) */
function drawSky() {
    const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
    g.addColorStop(0, "#87ceeb");
    g.addColorStop(0.5, "#cfefff");
    g.addColorStop(1, "#2f7a3e");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

/* ☁️ NUBES */
function drawClouds() {
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    clouds.forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.size * 0.4, 0, Math.PI * 2);
        ctx.arc(c.x + c.size * 0.4, c.y + 10, c.size * 0.5, 0, Math.PI * 2);
        ctx.arc(c.x + c.size * 0.8, c.y, c.size * 0.4, 0, Math.PI * 2);
        ctx.fill();

        c.x += c.speed;
        if (c.x - c.size > canvas.width) c.x = -c.size;
    });
}

function drawGround() {
    ctx.fillStyle = "#2f7a3e";
    ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height);
}

function spawnSunflower() {
    if (sunflowers.length >= MAX_FLOWERS) return;
    sunflowers.push(
        new Sunflower(
            Math.random() * canvas.width,
            canvas.height * 0.45 + Math.random() * 120,
            0.7 + Math.random() * 0.5,
            0.3 + Math.random() * 0.7
        )
    );
}

function animate() {
    drawSky();
    drawClouds();
    drawGround();

    wind = Math.sin(Date.now() * 0.0006) * 0.7;

    spawnTimer++;
    if (spawnTimer > 40) {
        spawnSunflower();
        spawnTimer = 0;
    }

    sunflowers.forEach(f => f.update());
    requestAnimationFrame(animate);
}

animate();
