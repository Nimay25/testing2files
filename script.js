// Get canvas and context
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Set canvas size to window size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Ball class
class Ball {
    constructor(x, y, radius, color, vx, vy) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.vx = vx;
        this.vy = vy;
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
    }
    
    update() {
        // Update position
        this.x += this.vx;
        this.y += this.vy;
        
        // Bounce off walls
        if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
            this.vx = -this.vx;
        }
        
        if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
            this.vy = -this.vy;
        }
        
        // Keep balls within bounds (prevent going off-screen)
        this.x = Math.max(this.radius, Math.min(canvas.width - this.radius, this.x));
        this.y = Math.max(this.radius, Math.min(canvas.height - this.radius, this.y));
    }
}

// Generate random color
function randomColor() {
    const colors = [
        '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
        '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B739', '#52BE80',
        '#EC7063', '#5DADE2', '#48C9B0', '#F4D03F', '#AF7AC5',
        '#EB984E', '#7FB3D5', '#76D7C4', '#F7DC6F', '#C39BD3'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Create balls array
const balls = [];
const numBalls = 50; // Number of balls

// Initialize balls with random properties
for (let i = 0; i < numBalls; i++) {
    const radius = Math.random() * 20 + 10; // Radius between 10 and 30
    const x = Math.random() * (canvas.width - radius * 2) + radius;
    const y = Math.random() * (canvas.height - radius * 2) + radius;
    const vx = (Math.random() - 0.5) * 6; // Velocity between -3 and 3
    const vy = (Math.random() - 0.5) * 6;
    const color = randomColor();
    
    balls.push(new Ball(x, y, radius, color, vx, vy));
}

// Animation loop
function animate() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Update and draw all balls
    balls.forEach(ball => {
        ball.update();
        ball.draw();
    });
    
    // Continue animation
    requestAnimationFrame(animate);
}

// Handle window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Start animation
animate();

