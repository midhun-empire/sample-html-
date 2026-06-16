document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');

    if (noBtn) {
        let isFirstHover = true;

        const moveNoButton = () => {
            const btnWidth = noBtn.offsetWidth;
            const btnHeight = noBtn.offsetHeight;

            if (isFirstHover) {
                const rect = noBtn.getBoundingClientRect();
                // Move button out of the blur container to the body so position:fixed works against the true screen window
                document.body.appendChild(noBtn);
                noBtn.style.position = 'fixed';
                noBtn.style.left = rect.left + 'px';
                noBtn.style.top = rect.top + 'px';
                noBtn.style.zIndex = '9999';
                isFirstHover = false;
                
                // Add smooth transition for gliding
                setTimeout(() => {
                    noBtn.style.transition = 'left 0.3s ease, top 0.3s ease';
                    moveNoButton();
                }, 10);
                return;
            }
            
            // Calculate safe boundaries (leave 40px padding from edges)
            const maxX = window.innerWidth - btnWidth - 40;
            const maxY = window.innerHeight - btnHeight - 40;
            
            // Random position within safe boundaries
            const randomX = Math.max(20, Math.floor(Math.random() * maxX));
            const randomY = Math.max(20, Math.floor(Math.random() * maxY));
            
            noBtn.style.left = randomX + 'px';
            noBtn.style.top = randomY + 'px';
        };

        // Add both mouseover and touchstart for mobile
        noBtn.addEventListener('mouseover', moveNoButton);
        noBtn.addEventListener('touchstart', (e) => {
            e.preventDefault(); // Prevent default click on touch
            moveNoButton();
        });
        noBtn.addEventListener('click', (e) => {
            e.preventDefault(); // In case they somehow manage to click it
            moveNoButton();
        });
    }

    if (yesBtn) {
        yesBtn.addEventListener('click', () => {
            window.location.href = 'yes.html';
        });
    }

    // Floating hearts background effect
    function createHearts() {
        const heartsContainer = document.querySelector('.floating-hearts');
        if (!heartsContainer) return;

        const emojis = ['❤️', '💖', '💕', '💗', '💓', '🌸', '✨'];
        
        setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            
            // Randomize starting position, size and duration
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = Math.random() * 4 + 4 + 's';
            heart.style.fontSize = Math.random() * 20 + 15 + 'px';
            
            heartsContainer.appendChild(heart);
            
            // Remove after animation completes
            setTimeout(() => {
                heart.remove();
            }, 8000);
        }, 400);
    }

    createHearts();
});