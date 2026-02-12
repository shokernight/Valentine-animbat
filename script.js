const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const proposalContainer = document.getElementById('proposal-container');
const celebrationContainer = document.getElementById('celebration-container');
const canvas = document.getElementById('fireworks-canvas');
const ctx = canvas.getContext('2d');

let noClickCount = 0;
let yesScale = 1;

// Handle "No" button clicks
noBtn.addEventListener('click', () => {
    noClickCount++;
    
    // Update "No" button text
    noBtn.textContent = "Are you sure?";
    
    // Scale up "Yes" button
    yesScale += 0.2;
    yesBtn.style.transform = `scale(${yesScale})`;
    
    // Third click logic
    if (noClickCount >= 3) {
        yesBtn.classList.add('fullscreen-btn');
        yesBtn.style.transform = 'none'; // Clear scale to use fullscreen styles
    }
});

// Handle "Yes" button clicks
yesBtn.addEventListener('click', () => {
    proposalContainer.classList.add('hidden');
    celebrationContainer.classList.remove('hidden');
    initCelebration();
});

// Celebration animation logic
let particles = [];
function initCelebration() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    animate();
    setInterval(() => {
        if (particles.length < 150) {
            if (Math.random() > 0.5) {
                particles.push(new Heart());
            } else {
                particles.push(new Bat());
            }
        }
    }, 150);
}

class Heart {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 50;
        this.size = Math.random() * 15 + 10;
        this.speedX = (Math.random() - 0.5) * 3;
        this.speedY = -(Math.random() * 4 + 3);
        this.color = `rgba(230, 57, 70, ${Math.random() * 0.5 + 0.5})`;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.05;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        const d = this.size;
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-d / 2, -d / 2, -d, d / 3, 0, d);
        ctx.bezierCurveTo(d, d / 3, d / 2, -d / 2, 0, 0);
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
    }
}

class Bat {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 50;
        this.size = Math.random() * 20 + 15; // Slightly larger bats
        this.speedX = (Math.random() - 0.5) * 4;
        this.speedY = -(Math.random() * 5 + 4);
        this.wingPhase = 0;
        this.wingSpeed = Math.random() * 0.2 + 0.1;
        this.color = Math.random() > 0.5 ? '#9d4edd' : '#5a189a'; // Vibrant purple bats for visibility
    }

    draw() {
        ctx.save();
        ctx.fillStyle = this.color;
        ctx.beginPath();
        const wingWidth = this.size * Math.sin(this.wingPhase);
        ctx.moveTo(this.x, this.y);
        ctx.quadraticCurveTo(this.x - wingWidth, this.y - this.size, this.x - this.size, this.y);
        ctx.moveTo(this.x, this.y);
        ctx.quadraticCurveTo(this.x + wingWidth, this.y - this.size, this.x + this.size, this.y);
        ctx.arc(this.x, this.y, this.size / 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.wingPhase += this.wingSpeed;
    }
}

function animate() {
    requestAnimationFrame(animate);
    ctx.fillStyle = 'rgba(15, 15, 15, 0.4)'; // Shorter trails (increased alpha)
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((particle, index) => {
        particle.update();
        particle.draw();
        
        // Remove particles that fly off screen
        if (particle.y < -50 || particle.x < -50 || particle.x > canvas.width + 50) {
            particles.splice(index, 1);
        }
    });
}
