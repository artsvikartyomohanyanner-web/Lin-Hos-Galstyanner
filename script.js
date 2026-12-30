// 1. Ձյան տեղման անիմացիա
const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

const snowflakes = Array.from({ length: 80 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 3.5 + 1.5,
    d: Math.random() * 1 + 0.5,
    drift: Math.random() * 1 - 0.5
}));

function drawSnow() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    for (const flake of snowflakes) {
        ctx.moveTo(flake.x, flake.y);
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    }
    ctx.fill();
    updateSnow();
    requestAnimationFrame(drawSnow);
}

function updateSnow() {
    for (const flake of snowflakes) {
        flake.y += flake.d;
        flake.x += flake.drift;

        if (flake.y > height) {
            flake.y = -5;
            flake.x = Math.random() * width;
        }
        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
    }
}

drawSnow();

// 2. Ամանորյա հետհաշվարկ
const targetDate = new Date('January 1, 2027 00:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
        document.getElementById('countdown').innerHTML = '<h3>Շնորհավոր Ամանոր 2027 &#127878;</h3>';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// 3. Նկարի վրա սեղմելիս մեծացնելու ֆունկցիա
const galleryImages = document.querySelectorAll('.gallery-item img, .photo-frame img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeBtn = document.querySelector('.close-btn');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) {
        lightbox.style.display = 'none';
    }
});

// 4. Երաժշտության կառավարում և թռչող սրտիկներ
const loveBtn = document.getElementById('loveBtn');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let isPlaying = false;

function toggleMusic() {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.innerHTML = '🎵';
        isPlaying = false;
    } else {
        bgMusic.play().then(() => {
            musicToggle.innerHTML = '⏸';
            isPlaying = true;
        }).catch(() => {
            musicToggle.innerHTML = '🎵';
            isPlaying = false;
        });
    }
}


musicToggle.addEventListener('click', toggleMusic);

loveBtn.addEventListener('click', () => {
    if (!isPlaying) {
        toggleMusic();
    }
    for (let i = 0; i < 15; i++) {
        createHeart();
    }
});

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = Math.random() > 0.5 ? '&#10084;' : '&#10052;';
    heart.style.left = Math.random() * 90 + 5 + 'vw';
    heart.style.animationDuration = (Math.random() * 1.5 + 2) + 's';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3500);
}
