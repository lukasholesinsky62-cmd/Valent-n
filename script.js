const canvas = document.getElementById('galaxyCanvas');
const ctx = canvas.getContext('2d');
const nextBtn = document.getElementById('next-btn');
const overlay = document.querySelector('.overlay');
const mainTitle = document.getElementById('main-title');
const romanticText = document.getElementById('romantic-text');
const photoContainer = document.getElementById('photo-container');
const lovePhoto = document.getElementById('love-photo');
const muteBtn = document.getElementById('mute-btn');
const bgMusic = document.getElementById('bg-music');

let width, height, stars;
const starCount = 600;

const messages = [
    {
        title: "Pro Tebe...",
        text: "V celém širém vesmíru není nic krásnějšího než ty.",
        photo: "https://images.unsplash.com/photo-1518199266791-739d6ff2c151?q=80&w=1000&auto=format&fit=crop"
    },
    {
        title: "Každá Hvězda...",
        text: "Každá hvězda na nebi mi připomíná tvůj úsměv, který mi prozařuje i ty nejtemnější noci.",
        photo: "https://images.unsplash.com/photo-1516589174184-c68526670fd0?q=80&w=1000&auto=format&fit=crop"
    },
    {
        title: "Náš Příběh",
        text: "Jsme jako dvě hvězdy, které se našly v nekonečné prázdnotě a vytvořily svou vlastní galaxii.",
        photo: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?q=80&w=1000&auto=format&fit=crop"
    },
    {
        title: "Navždy",
        text: "Moje láska k tobě je nekonečná jako vesmír sám. Miluji tě.",
        photo: "https://images.unsplash.com/photo-1534073133331-c4b62a557083?q=80&w=1000&auto=format&fit=crop"
    }
];

let currentMessageIndex = 0;
let sceneZoom = 1;

class Star {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5;
        this.speed = Math.random() * 0.3 + 0.05;
        this.opacity = Math.random();
        this.twinkle = Math.random() * 0.05;
        this.color = this.getRandomColor();
        this.depth = Math.random() * 2 + 1; // For parallax
    }

    getRandomColor() {
        const colors = ['#fff', '#ffd7e9', '#ff4d6d', '#fff0f3', '#7b2cbf'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.y += this.speed * sceneZoom;
        this.opacity += this.twinkle;
        if (this.opacity > 1 || this.opacity < 0.2) this.twinkle *= -1;

        if (this.y > height) {
            this.y = 0;
            this.x = Math.random() * width;
        }
    }

    draw() {
        const x = (this.x - width / 2) * (this.depth * sceneZoom / 2) + width / 2;
        const y = (this.y - height / 2) * (this.depth * sceneZoom / 2) + height / 2;

        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(x, y, this.size * sceneZoom, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initGalaxy() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    stars = [];
    for (let i = 0; i < starCount; i++) {
        stars.push(new Star());
    }
}

function animate() {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.2)'; // Motion blur effect
    ctx.fillRect(0, 0, width, height);

    stars.forEach(star => {
        star.update();
        star.draw();
    });

    drawHeartConstellation();

    // Smoothly return zoom to normal if it was boosted
    if (sceneZoom > 1) sceneZoom -= 0.01;

    requestAnimationFrame(animate);
}

function drawHeartConstellation() {
    const centerX = width / 2;
    const centerY = height / 2;
    const size = (Math.min(width, height) * 0.06) * sceneZoom;

    ctx.strokeStyle = '#ff4d6d';
    ctx.lineWidth = 2 * sceneZoom;
    ctx.globalAlpha = (0.3 + Math.sin(Date.now() * 0.002) * 0.1) / sceneZoom;

    ctx.beginPath();
    for (let t = 0; t <= Math.PI * 2; t += 0.05) {
        const x = centerX + 16 * Math.pow(Math.sin(t), 3) * size / 10;
        const y = centerY - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * size / 10;
        if (t === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    // Glow effect for heart
    ctx.shadowBlur = 15 * sceneZoom;
    ctx.shadowColor = '#ff4d6d';
    ctx.stroke();
    ctx.shadowBlur = 0;
}

function createHeartParticle(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.className = 'heart-particle';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';

    // Random direction for animation
    const tx = (Math.random() - 0.5) * 200;
    const ty = -Math.random() * 200 - 50;
    const tr = (Math.random() - 0.5) * 90;

    heart.style.setProperty('--tx', `${tx}px`);
    heart.style.setProperty('--ty', `${ty}px`);
    heart.style.setProperty('--tr', `${tr}deg`);

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2000);
}

document.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') {
        createHeartParticle(e.clientX, e.clientY);
    }
});

nextBtn.addEventListener('click', () => {
    // Start music on first interaction (browser policy)
    if (bgMusic.paused && muteBtn.innerText === '🎵') {
        bgMusic.play();
    }

    sceneZoom = 3; // Boost speed/zoom for transition
    currentMessageIndex = (currentMessageIndex + 1) % messages.length;
    updateContent();
});

muteBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        muteBtn.innerText = '🎵';
    } else {
        bgMusic.pause();
        muteBtn.innerText = '🔇';
    }
});

function updateContent() {
    overlay.classList.remove('visible');

    setTimeout(() => {
        const msg = messages[currentMessageIndex];
        mainTitle.innerText = msg.title;
        romanticText.innerText = msg.text;
        lovePhoto.src = msg.photo;

        if (currentMessageIndex > 0) {
            photoContainer.classList.remove('hidden');
        } else {
            photoContainer.classList.add('hidden');
        }

        setTimeout(() => {
            overlay.classList.add('visible');
        }, 100);
    }, 800);
}

initGalaxy();
animate();
window.addEventListener('resize', initGalaxy);

// Start with first message
const initialMsg = messages[0];
mainTitle.innerText = initialMsg.title;
romanticText.innerText = initialMsg.text;
lovePhoto.src = initialMsg.photo;

setTimeout(() => {
    overlay.classList.add('visible');
}, 500);
