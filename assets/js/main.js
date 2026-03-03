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
});
