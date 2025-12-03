document.addEventListener('DOMContentLoaded', () => {
    const giftBox = document.getElementById('gift-box');
    const clickCounter = document.getElementById('click-counter');
    const counterNumber = document.getElementById('counter-number');
    const giftCover = document.getElementById('gift-cover');

    let clicksRemaining = 3;
    let isAnimating = false;

    if (giftBox) {
        giftBox.addEventListener('click', () => {
            if (isAnimating) return;

            clicksRemaining--;

            // Actualizar contador visualmente
            if (counterNumber) {
                counterNumber.textContent = clicksRemaining;

                // Animación de "golpe" al contador
                counterNumber.style.transform = 'scale(1.5)';
                setTimeout(() => {
                    counterNumber.style.transform = 'scale(1)';
                }, 200);
            }

            // Animación de sacudida de la caja
            giftBox.style.animation = 'none';
            giftBox.offsetHeight; /* trigger reflow */
            giftBox.style.animation = 'shake 0.5s ease';

            if (clicksRemaining <= 0) {
                openGift();
            }
        });
    }

    function openGift() {
        isAnimating = true;

        // Ocultar contador
        if (clickCounter) {
            clickCounter.style.opacity = '0';
        }

        // Añadir clase para animación de apertura
        giftBox.classList.add('opening');

        // Esperar a que termine la animación y redirigir
        setTimeout(() => {
            // Efecto de desvanecimiento
            giftCover.style.opacity = '0';

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 800);
        }, 1500);
    }
});

// Definir la animación de sacudida si no existe en CSS
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes shake {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(5deg); }
    75% { transform: rotate(-5deg); }
}
`;
document.head.appendChild(styleSheet);
