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

        let width, height;

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resize);
        resize();

        const particles = [];
        // Adjust particle count depending on screen width for performance
        const particleCount = window.innerWidth > 768 ? 80 : 40;

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,
                radius: Math.random() * 2 + 1
            });
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);

            ctx.fillStyle = 'rgba(0, 240, 255, 0.6)';
            ctx.strokeStyle = 'rgba(0, 119, 255, 0.15)';
            ctx.lineWidth = 1;

            for (let i = 0; i < particleCount; i++) {
                const p = particles[i];

                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();

                for (let j = i + 1; j < particleCount; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.globalAlpha = 1 - (dist / 150); // Fade out line based on distance
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                        ctx.globalAlpha = 1; // Reset alpha
                    }
                }
            }

            requestAnimationFrame(draw);
        }

        draw();
    }
});
