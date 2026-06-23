const canvas = document.getElementById('galaxyCanvas');
const ctx = canvas.getContext('2d');
const nextBtn = document.getElementById('next-btn');
const mainTitle = document.getElementById('main-title');
const romanticText = document.getElementById('romantic-text');
const photoContainer = document.getElementById('photo-container');
const lovePhoto = document.getElementById('love-photo');

let width, height, stars;
const starCount = 400;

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

class Star {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2;
        this.speed = Math.random() * 0.5 + 0.1;
        this.opacity = Math.random();
        this.color = this.getRandomColor();
    }

    getRandomColor() {
        const colors = ['#fff', '#ffd7e9', '#ff4d6d', '#fff0f3'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.y += this.speed;
        if (this.y > height) {
            this.y = 0;
            this.x = Math.random() * width;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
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
    ctx.clearRect(0, 0, width, height);
    stars.forEach(star => {
        star.update();
        star.draw();
    });

    // Draw Heart Constellation in center
    drawHeartConstellation();

    requestAnimationFrame(animate);
}

function drawHeartConstellation() {
    const centerX = width / 2;
    const centerY = height / 2;
    const size = Math.min(width, height) * 0.05;

    ctx.strokeStyle = '#ff4d6d';
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.2 + Math.sin(Date.now() * 0.002) * 0.1;

    ctx.beginPath();
    for (let t = 0; t <= Math.PI * 2; t += 0.1) {
        const x = centerX + 16 * Math.pow(Math.sin(t), 3) * size / 10;
        const y = centerY - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * size / 10;
        if (t === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
}

function createHeartParticle(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.className = 'heart-particle';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3000);
}

window.addEventListener('resize', initGalaxy);

document.addEventListener('click', (e) => {
    createHeartParticle(e.clientX, e.clientY);
});

nextBtn.addEventListener('click', () => {
    currentMessageIndex++;
    if (currentMessageIndex >= messages.length) {
        currentMessageIndex = 0;
    }

    updateContent();
});

function updateContent() {
    const msg = messages[currentMessageIndex];

    mainTitle.style.opacity = 0;
    romanticText.style.opacity = 0;
    photoContainer.style.opacity = 0;

    setTimeout(() => {
        mainTitle.innerText = msg.title;
        romanticText.innerText = msg.text;
        lovePhoto.src = msg.photo;

        mainTitle.style.opacity = 1;
        romanticText.style.opacity = 1;

        if (currentMessageIndex > 0) {
            photoContainer.classList.remove('hidden');
            setTimeout(() => photoContainer.style.opacity = 1, 100);
        } else {
            photoContainer.classList.add('hidden');
        }
    }, 500);
}

initGalaxy();
animate();

// Initial message reveal
setTimeout(() => {
    updateContent();
}, 500);
