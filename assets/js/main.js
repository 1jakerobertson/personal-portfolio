// Add subtle scroll animations or interactions if desired
document.addEventListener('DOMContentLoaded', () => {
    // Basic interaction to log
    console.log("Portfolio loaded beautifully.");

    // Add magnetic hover effect to buttons
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate distance from center (optional for more complex effects)
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Subtle movement
            const moveX = (x - centerX) / 10;
            const moveY = (y - centerY) / 10;

            btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    // Cyber Theme Canvas Animation
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let w, h, loopId;
        let particles = [];

        const options = {
            particleColor: 'rgba(255,255,255)',
            lineColor: 'rgba(0,181,255)',
            particleAmount: 40,
            defaultRadius: 2,
            variantRadius: 2,
            defaultSpeed: 1,
            variantSpeed: 1,
            linkRadius: 300,
        };

        const baseW = 2800;
        const baseH = 1200;
        const basePerimeter = baseW + baseH;

        const rgb = options.lineColor.match(/\d+/g);

        const resizeReset = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };

        class Particle {
            constructor() {
                this.x = Math.random() * w;
                this.y = Math.random() * h;
                this.color = options.particleColor;
                this.radius = options.defaultRadius + Math.random() * options.variantRadius;
                this.speed = options.defaultSpeed + Math.random() * options.variantSpeed;
                this.directionAngle = Math.floor(Math.random() * 360);
                this.vector = {
                    x: Math.cos(this.directionAngle) * this.speed,
                    y: Math.sin(this.directionAngle) * this.speed,
                };
            }

            update() {
                this.border();
                this.x += this.vector.x;
                this.y += this.vector.y;
            }

            border() {
                if (this.x >= w || this.x <= 0) this.vector.x *= -1;
                if (this.y >= h || this.y <= 0) this.vector.y *= -1;
                if (this.x >= w) this.x = w;
                if (this.y >= h) this.y = h;
                if (this.x < 0) this.x = 0;
                if (this.y < 0) this.y = 0;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        const initializeParticles = () => {
            const screenPerimeter = w + h;
            const scale = screenPerimeter / basePerimeter;

            options.particleAmount = (w + h) / 50;
            options.defaultSpeed = Math.sqrt(scale);
            options.variantSpeed = Math.sqrt(scale);

            options.linkRadius = w / 10 + h / 5;
            particles = [];
            for (let i = 0; i < options.particleAmount; i++) {
                particles.push(new Particle());
            }
        };

        const checkDistance = (x1, y1, x2, y2) =>
            Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));

        const linkPoints = (point, hubs) => {
            hubs.forEach((hub) => {
                const distance = checkDistance(point.x, point.y, hub.x, hub.y);
                const opacity = 1 - distance / options.linkRadius;
                if (opacity > 0) {
                    ctx.lineWidth = 0.5;
                    ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${opacity})`;
                    ctx.beginPath();
                    ctx.moveTo(point.x, point.y);
                    ctx.lineTo(hub.x, hub.y);
                    ctx.stroke();
                }
            });
        };

        const drawParticles = () => {
            particles.forEach((p) => {
                p.update();
                p.draw();
            });
        };

        const drawLines = () => {
            particles.forEach((p) => linkPoints(p, particles));
        };

        const drawScene = () => {
            drawLines();
            drawParticles();
        };

        const loop = () => {
            ctx.clearRect(0, 0, w, h);
            drawScene();
            loopId = requestAnimationFrame(loop);
        };

        const startAnimation = () => {
            loopId = requestAnimationFrame(loop);
        };

        // Init
        resizeReset();
        initializeParticles();
        startAnimation();
        window.addEventListener('resize', resizeReset);
    }
});
