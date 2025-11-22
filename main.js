// Configuración
const debugMode = true; // Cambiar a false para que funcione según la fecha real
const simulatedDate = new Date("2025-12-01"); // Fecha simulada para pruebas

// Elementos del DOM
const grid = document.getElementById('calendar-grid');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const closeModalBtn = document.querySelector('.close-btn');
const closeLogBtn = document.getElementById('close-modal-btn');
const audioContainer = document.getElementById('audio-container');
const bgMusic = document.getElementById('bg-music');

// Obtener fecha actual
const now = debugMode ? simulatedDate : new Date();
const currentMonth = now.getMonth(); // 11 es Diciembre
const currentDay = now.getDate();

// Variables globales para nuevas funcionalidades
let jokesHeard = 0;
let triviaScore = 0;

// Función para crear la nieve y corazones mejorada
function createSnowflakes() {
    const container = document.getElementById('snow-container');
    const flakes = 80; // Aumentado para más ambiente
    const symbols = ['❄️', '❤️', '✨', '⭐', '💕', '🎄', '🎁']; // Más variedad

    for (let i = 0; i < flakes; i++) {
        const snow = document.createElement('div');
        snow.classList.add('snowflake');

        // Elegir símbolo aleatorio
        const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
        snow.textContent = randomSymbol;

        const left = Math.random() * 100;
        const size = 0.5 + Math.random() * 1.8; // Variedad de tamaños
        const duration = 5 + Math.random() * 15; // Velocidades más variadas
        const delay = Math.random() * 8;

        snow.style.left = `${left}vw`;
        snow.style.fontSize = `${size}rem`;
        snow.style.animationDuration = `${duration}s`;
        snow.style.animationDelay = `${delay}s`;

        // Efectos especiales según el símbolo
        if (randomSymbol === '❤️' || randomSymbol === '💕') {
            snow.style.filter = "drop-shadow(0 0 8px rgba(255, 107, 107, 0.8))";
            snow.style.color = "#ff6b6b";
        } else if (randomSymbol === '⭐' || randomSymbol === '✨') {
            snow.style.filter = "drop-shadow(0 0 8px rgba(255, 215, 0, 0.8))";
            snow.style.color = "#ffd700";
        } else if (randomSymbol === '🎄' || randomSymbol === '🎁') {
            snow.style.filter = "drop-shadow(0 0 5px rgba(255, 255, 255, 0.6))";
        }

        container.appendChild(snow);
    }
}

// Función para renderizar el calendario
function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    if (!grid) {
        console.error("Error: No se encontró el elemento #calendar-grid");
        return;
    }

    console.log("Renderizando calendario...", postales);

    grid.innerHTML = '';
    let unlockedCount = 0;

    if (!postales || postales.length === 0) {
        console.error("Error: No hay postales cargadas");
        grid.innerHTML = '<p style="color: white; text-align: center;">Error cargando datos del calendario.</p>';
        return;
    }

    postales.forEach(postal => {
        const day = postal.id;
        const card = document.createElement('div');
        card.classList.add('day-card');

        // Lógica de bloqueo
        let isLocked = true;
        let isToday = false;

        if (currentMonth === 11) { // Diciembre
            if (day < currentDay) {
                isLocked = false;
            } else if (day === currentDay) {
                isLocked = false;
                isToday = true;
            } else {
                isLocked = true; // Días futuros bloqueados
            }
        } else if (currentMonth > 11) {
            // Año siguiente, todo desbloqueado
            isLocked = false;
        } else {
            // Antes de diciembre, todo bloqueado
            isLocked = true;
        }

        // Si estamos en debug, desbloquear todo
        if (debugMode) {
            isLocked = false;
            if (day === 1) isToday = true; // Solo para resaltar uno
        }

        // Clases CSS
        if (isLocked) {
            card.classList.add('locked');
        } else {
            card.classList.add('unlocked');
            if (isToday) card.classList.add('today');
            unlockedCount++;
        }

        // Contenido HTML de la carta
        card.innerHTML = `
      <div class="day-number">DAY ${day}</div>
      <div class="day-icon">${postal.icon || '🎁'}</div>
    `;

        // Evento Click
        card.addEventListener('click', () => {
            if (!isLocked) {
                openModal(postal);
            } else {
                shakeCard(card);
            }
        });

        // Animation Delay for Staggered Entrance
        card.style.animation = `cardEntrance 0.5s ease-out forwards`;
        card.style.animationDelay = `${day * 0.1}s`; // Stagger by 0.1s per day
        card.style.opacity = '0'; // Start invisible

        grid.appendChild(card);
    });

    // Update XP Bar
    updateXPBar(unlockedCount);
}

// Update XP Bar Function
function updateXPBar(unlockedCount) {
    const totalDays = 24;
    const percentage = (unlockedCount / totalDays) * 100;
    const xpFill = document.getElementById('xp-bar-fill');
    const xpText = document.getElementById('xp-text');

    if (xpFill && xpText) {
        xpFill.style.width = `${percentage}%`;
        xpText.innerText = `${unlockedCount} / ${totalDays} XP`;
    }
}

// Variable to track current day
let currentDay24 = false;

// Abrir Modal
function openModal(postal) {
    modalTitle.textContent = postal.title;
    modalMessage.innerHTML = postal.message; // Usar innerHTML para permitir <br>

    // Track if this is day 24
    currentDay24 = (postal.id === 24);

    // Música
    if (postal.song) {
        audioContainer.style.display = 'block';
        bgMusic.src = postal.song;
        bgMusic.play().catch(e => console.log("Autoplay prevented:", e));
    } else {
        audioContainer.style.display = 'none';
        bgMusic.pause();
        bgMusic.currentTime = 0;
    }

    modal.classList.add('show');

    // ¡Celebración con confetti!
    createConfetti();
    playClickSound();

    // Check for Grand Finale when closing the last day (Day 24)
    if (postal.id === 24) {
        closeModalBtn.onclick = () => {
            closeModal();
            setTimeout(showFinale, 500); // Trigger finale after a short delay
        };
        // Also handle clicking outside or the other close button
        window.onclick = (e) => {
            if (e.target === modal) {
                closeModal();
                setTimeout(showFinale, 500);
            }
        };
    } else {
        // Reset default close behavior
        closeModalBtn.onclick = closeModal;
        window.onclick = (e) => {
            if (e.target === modal) {
                closeModal();
            }
        };
    }
}

// Cerrar Modal
function closeModal() {
    modal.classList.remove('show');
    // Only stop music if it's not day 24 (day 24 will transition to finale)
    if (!currentDay24) {
        bgMusic.pause();
        bgMusic.currentTime = 0;
    } else {
        // For day 24, stop the modal music to prepare for finale music
        bgMusic.pause();
        bgMusic.currentTime = 0;
        currentDay24 = false; // Reset flag
    }
}

// Efecto de "sacudida" para items bloqueados
function shakeCard(card) {
    card.style.transform = 'translateX(5px)';
    setTimeout(() => {
        card.style.transform = 'translateX(-5px)';
    }, 100);
    setTimeout(() => {
        card.style.transform = 'translateX(0)';
    }, 200);
}

// Event Listeners
closeModalBtn.addEventListener('click', closeModal);
closeLogBtn.addEventListener('click', closeModal);
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Grand Finale Logic
const finaleScreen = document.getElementById('finale-screen');
const replayBtn = document.getElementById('replay-btn');
const finaleMusic = document.getElementById('finale-music');
const canvas = document.getElementById('fireworks-canvas');
const ctx = canvas.getContext('2d');
let fireworks = [];
let particles = [];
let animationId;

function showFinale() {
    finaleScreen.classList.remove('hidden');
    // Force reflow
    void finaleScreen.offsetWidth;
    finaleScreen.classList.add('show');

    // Start Fireworks
    resizeCanvas();
    loopFireworks();

    // Play "Like It's Christmas" - Jonas Brothers
    finaleMusic.src = "asset/Like_Its_Christmas.mp3";
    finaleMusic.loop = true; // Loop the music
    finaleMusic.volume = 0.7; // Set volume to 70%
    // Use a small delay to ensure the finale screen is visible before playing
    setTimeout(() => {
        finaleMusic.play().catch(e => console.log("Autoplay prevented:", e));
    }, 300);
}

function hideFinale() {
    finaleScreen.classList.remove('show');
    // Stop the music
    finaleMusic.pause();
    finaleMusic.currentTime = 0;
    finaleMusic.loop = false;
    setTimeout(() => {
        finaleScreen.classList.add('hidden');
        cancelAnimationFrame(animationId);
    }, 1000);
}

replayBtn.addEventListener('click', hideFinale);

// Fireworks Logic
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);

class Firework {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.sx = Math.random() * 3 - 1.5;
        this.sy = Math.random() * -3 - 3;
        this.size = Math.random() * 2 + 1;
        this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    }
    update() {
        this.x += this.sx;
        this.y += this.sy;
        this.sy += 0.05; // Gravity
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.sx = Math.random() * 3 - 1.5;
        this.sy = Math.random() * 3 - 1.5;
        this.size = Math.random() * 2 + 1;
        this.color = color;
        this.life = 100;
    }
    update() {
        this.x += this.sx;
        this.y += this.sy;
        this.life--;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life / 100;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

function loopFireworks() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'; // Trail effect
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.05) {
        fireworks.push(new Firework());
    }

    for (let i = fireworks.length - 1; i >= 0; i--) {
        fireworks[i].update();
        fireworks[i].draw();
        if (fireworks[i].sy >= 0) { // Explode at peak
            for (let j = 0; j < 30; j++) {
                particles.push(new Particle(fireworks[i].x, fireworks[i].y, fireworks[i].color));
            }
            fireworks.splice(i, 1);
        }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].life <= 0) {
            particles.splice(i, 1);
        }
    }

    animationId = requestAnimationFrame(loopFireworks);
}

// Countdown Timer Logic
function updateCountdown() {
    const christmasDate = new Date("December 25, 2025 00:00:00").getTime();
    const now = new Date().getTime();
    const distance = christmasDate - now;

    if (distance < 0) {
        document.getElementById("countdown").innerHTML = "MERRY CHRISTMAS!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
}

// Función de confetti para celebrar
function createConfetti() {
    const colors = ['#ff6b6b', '#ffd700', '#ff8e8e', '#ffb347', '#ff69b4', '#87ceeb'];
    const confettiCount = 50;
    const container = document.body;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.zIndex = '9998';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.pointerEvents = 'none';

        const rotation = Math.random() * 360;
        const duration = 2 + Math.random() * 2;
        const drift = (Math.random() - 0.5) * 200;

        confetti.style.animation = `confettiFall ${duration}s ease-out forwards`;
        confetti.style.transform = `rotate(${rotation}deg)`;

        container.appendChild(confetti);

        // Remove after animation
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// Función para reproducir sonido de click (opcional)
function playClickSound() {
    // Puedes agregar un sonido de click aquí si lo deseas
    // const audio = new Audio('click.mp3');
    // audio.volume = 0.3;
    // audio.play();
}

// Voice Chat Button Functionality - BROMAS NAVIDEÑAS MEJORADAS
function initVoiceChat() {
    const voiceBtn = document.getElementById('voice-btn');

    if (!voiceBtn) return;

    voiceBtn.addEventListener('click', () => {
        // Alternar entre chistes y trivias
        const randomChoice = Math.random();

        if (randomChoice < 0.7) {
            showChristmasJoke();
        } else {
            showChristmasTrivia();
        }
    });
}

// Mostrar chiste navideño
function showChristmasJoke() {
    const voiceBtn = document.getElementById('voice-btn');
    voiceBtn.classList.add('voice-active');

    // Bromas navideñas mejoradas y más divertidas
    const voiceMessages = [
        "🎅 ¿Por qué Papá Noel va siempre a las mismas casas? ¡Porque solo tiene tres ho-ho-hogares!",
        "🎄 ¿Cuál es el colmo de un árbol de Navidad? ¡Que se le caigan las hojas en pleno diciembre!",
        "⛄ ¿Qué le dice un pingüino a otro en Navidad? ¡Hielo verte!",
        "🦌 ¿Por qué Rudolph tiene la nariz roja? ¡Porque Papá Noel no le deja conducir con calefacción!",
        "🎁 ¿Qué hace Papá Noel cuando pierde su trineo? ¡Toma el reno-bus!",
        "🔔 ¿Cómo se llama el primo vegetariano de Papá Noel? ¡Papá Noelchuga!",
        "🎅 ¿Cuál es el deporte favorito de Papá Noel? ¡El polo norte!",
        "🎄 ¿Por qué los árboles de Navidad no pueden hacer punto? ¡Porque siempre se les caen las agujas!",
        "⛄ ¿Qué le dijo un calcetín al otro en Navidad? ¡Nos vemos en el pie!",
        "🦌 ¿Cómo se llama el reno más rápido? ¡Reno-vado!",
        "🎅 ¿Qué hace Papá Noel en el jardín? ¡Ho-ho-horticultura!",
        "🎁 ¿Por qué los regalos de Navidad nunca mienten? ¡Porque siempre están bien envueltos!",
        "🎄 ¿Qué le dice un árbol a otro en Navidad? ¡Nos han plantado!",
        "⛄ ¿Cómo se llama el muñeco de nieve más famoso? ¡Nieve-ton John!",
        "🎅 ¿Por qué Papá Noel tiene un jardín tan grande? ¡Para que sus renos puedan reno-var!",
        "🦌 ¿Qué estudió Rudolph en la universidad? ¡Reno-vables!",
        "🎁 ¿Cuál es el postre favorito de Papá Noel? ¡Turrón-do!",
        "🔔 ¿Por qué las campanas de Navidad nunca se pelean? ¡Porque siempre están en armonía!",
        "🎄 ¿Qué le dijo el pino al abeto? ¡Deja de presumir de tus ramas!",
        "⛄ ¿Cuál es el baile favorito del muñeco de nieve? ¡El freeze-style!",
        "🎅 ¿Por qué Papá Noel es tan bueno en karate? ¡Porque tiene cinturón negro... de regalo!",
        "🦌 ¿Qué música escuchan los renos? ¡Reno-ck and roll!",
        "🎁 ¿Por qué el regalo estaba nervioso? ¡Porque iba a ser des-envuelto!",
        "🎄 ¿Cuál es el colmo de un árbol de Navidad? ¡Tener mal genio y estar siempre de pino!",
        "⛄ ¿Qué hace un muñeco de nieve en el gimnasio? ¡Ejercicios de hielo-métricos!"
    ];

    const randomMessage = voiceMessages[Math.floor(Math.random() * voiceMessages.length)];
    jokesHeard++;

    // Crear modal de voz
    const voiceModal = document.createElement('div');
    voiceModal.className = 'voice-modal';
    voiceModal.innerHTML = `
        <div class="voice-content">
            <div class="voice-icon">🎤</div>
            <div class="joke-counter">Chiste #${jokesHeard}</div>
            <p class="voice-message">${randomMessage}</p>
            <div class="voice-wave">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>
            <button class="laugh-btn" onclick="playLaugh()">😂 ¡Me río!</button>
        </div>
    `;

    document.body.appendChild(voiceModal);

    // Animar entrada
    setTimeout(() => {
        voiceModal.classList.add('show');
    }, 10);

    // Usar Web Speech API para leer el mensaje
    if ('speechSynthesis' in window) {
        const cleanMessage = randomMessage.replace(/[🎅🎄⛄🦌🎁🔔]/g, '');
        const utterance = new SpeechSynthesisUtterance(cleanMessage);
        utterance.lang = 'es-ES';
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        window.speechSynthesis.speak(utterance);
    }

    // Remover después de 8 segundos
    setTimeout(() => {
        voiceModal.classList.remove('show');
        setTimeout(() => {
            voiceModal.remove();
            voiceBtn.classList.remove('voice-active');
        }, 500);
    }, 8000);
}

// Mostrar trivia navideña
function showChristmasTrivia() {
    const voiceBtn = document.getElementById('voice-btn');
    voiceBtn.classList.add('voice-active');

    const trivias = [
        {
            question: "🎄 ¿En qué país se originó la tradición del árbol de Navidad?",
            options: ["Alemania", "Francia", "Inglaterra", "Italia"],
            correct: 0,
            explanation: "¡Correcto! La tradición del árbol de Navidad se originó en Alemania en el siglo XVI."
        },
        {
            question: "🎅 ¿Cuál es el nombre original de Papá Noel?",
            options: ["San Nicolás", "San Pedro", "San José", "San Juan"],
            correct: 0,
            explanation: "¡Exacto! Papá Noel está basado en San Nicolás de Bari."
        },
        {
            question: "🦌 ¿Cuántos renos tira del trineo de Papá Noel?",
            options: ["6", "8", "9", "12"],
            correct: 2,
            explanation: "¡Bien! Son 9 renos: Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen y Rudolph."
        },
        {
            question: "🎁 ¿En qué fecha se celebra la Nochebuena?",
            options: ["23 de diciembre", "24 de diciembre", "25 de diciembre", "31 de diciembre"],
            correct: 1,
            explanation: "¡Correcto! La Nochebuena se celebra el 24 de diciembre."
        },
        {
            question: "⛄ ¿Qué se le pone tradicionalmente al muñeco de nieve en la nariz?",
            options: ["Una piedra", "Una zanahoria", "Un palo", "Un botón"],
            correct: 1,
            explanation: "¡Sí! Tradicionalmente se usa una zanahoria para la nariz."
        }
    ];

    const trivia = trivias[Math.floor(Math.random() * trivias.length)];

    const triviaModal = document.createElement('div');
    triviaModal.className = 'voice-modal trivia-modal';
    triviaModal.innerHTML = `
        <div class="voice-content trivia-content">
            <div class="voice-icon">🎯</div>
            <h3 class="trivia-title">Trivia Navideña</h3>
            <p class="trivia-question">${trivia.question}</p>
            <div class="trivia-options">
                ${trivia.options.map((option, index) => `
                    <button class="trivia-option" data-index="${index}">${option}</button>
                `).join('')}
            </div>
            <div class="trivia-result" style="display: none;"></div>
            <div class="trivia-score">Puntuación: ${triviaScore}</div>
        </div>
    `;

    document.body.appendChild(triviaModal);

    setTimeout(() => {
        triviaModal.classList.add('show');
    }, 10);

    // Manejar respuestas
    const options = triviaModal.querySelectorAll('.trivia-option');
    options.forEach((option, index) => {
        option.addEventListener('click', () => {
            options.forEach(opt => opt.disabled = true);

            const resultDiv = triviaModal.querySelector('.trivia-result');
            resultDiv.style.display = 'block';

            if (index === trivia.correct) {
                option.classList.add('correct');
                resultDiv.innerHTML = `<p class="correct-answer">✅ ${trivia.explanation}</p>`;
                triviaScore += 10;
                createConfetti();
            } else {
                option.classList.add('incorrect');
                options[trivia.correct].classList.add('correct');
                resultDiv.innerHTML = `<p class="incorrect-answer">❌ ${trivia.explanation}</p>`;
            }

            triviaModal.querySelector('.trivia-score').textContent = `Puntuación: ${triviaScore}`;

            setTimeout(() => {
                triviaModal.classList.remove('show');
                setTimeout(() => {
                    triviaModal.remove();
                    voiceBtn.classList.remove('voice-active');
                }, 500);
            }, 4000);
        });
    });
}

// Función para reproducir risa
function playLaugh() {
    // Crear efecto de risa visual
    const laughEmojis = ['😂', '🤣', '😆', '😄', '😁'];
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const laugh = document.createElement('div');
            laugh.textContent = laughEmojis[Math.floor(Math.random() * laughEmojis.length)];
            laugh.style.position = 'fixed';
            laugh.style.left = Math.random() * window.innerWidth + 'px';
            laugh.style.top = Math.random() * window.innerHeight + 'px';
            laugh.style.fontSize = '3rem';
            laugh.style.zIndex = '10002';
            laugh.style.pointerEvents = 'none';
            laugh.style.animation = 'laughFloat 2s ease-out forwards';
            document.body.appendChild(laugh);

            setTimeout(() => laugh.remove(), 2000);
        }, i * 100);
    }

    // Agregar animación CSS si no existe
    if (!document.getElementById('laugh-animation')) {
        const style = document.createElement('style');
        style.id = 'laugh-animation';
        style.textContent = `
            @keyframes laughFloat {
                0% {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-200px) scale(1.5) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Agregar botón de sorpresa navideña
function addSurpriseButton() {
    const header = document.querySelector('.header');
    const surpriseBtn = document.createElement('button');
    surpriseBtn.className = 'surprise-btn';
    surpriseBtn.innerHTML = '🎁 ¡Sorpresa Navideña!';
    surpriseBtn.onclick = activateSurprise;

    // Insertar después del countdown
    const countdown = document.getElementById('countdown-container');
    countdown.after(surpriseBtn);
}

// Activar sorpresa navideña
function activateSurprise() {
    const surprises = [
        () => {
            // Nieve intensa
            for (let i = 0; i < 100; i++) {
                createSnowflakes();
            }
            showNotification('❄️ ¡Tormenta de nieve activada!');
        },
        () => {
            // Cambiar colores del tema
            document.documentElement.style.setProperty('--accent-color', '#' + Math.floor(Math.random() * 16777215).toString(16));
            document.documentElement.style.setProperty('--gold-color', '#' + Math.floor(Math.random() * 16777215).toString(16));
            showNotification('🎨 ¡Tema navideño aleatorio!');
        },
        () => {
            // Desbloquear todos los días temporalmente
            const cards = document.querySelectorAll('.day-card');
            cards.forEach(card => {
                card.classList.remove('locked');
                card.classList.add('unlocked');
            });
            showNotification('🎁 ¡Todos los días desbloqueados por 10 segundos!');
            setTimeout(() => renderCalendar(), 10000);
        },
        () => {
            // Confetti masivo
            for (let i = 0; i < 5; i++) {
                setTimeout(() => createConfetti(), i * 200);
            }
            showNotification('🎉 ¡Fiesta de confetti!');
        },
        () => {
            // Hacer bailar a Papá Noel
            const santa = document.querySelector('.santa-container');
            if (santa) {
                santa.style.animation = 'santaDance 2s ease-in-out 3';
            }
            showNotification('🎅 ¡Papá Noel está bailando!');
        }
    ];

    const randomSurprise = surprises[Math.floor(Math.random() * surprises.length)];
    randomSurprise();
}

// Mostrar notificación
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add('show'), 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// ========== NEW FEATURES LOGIC ==========

// Achievements System
const achievements = [
    { id: 'first_day', title: 'First Step', icon: '🦶', description: 'Open your first day.', unlocked: false },
    { id: 'halfway', title: 'Halfway There', icon: '🌓', description: 'Open 12 days.', unlocked: false },
    { id: 'completionist', title: 'Completionist', icon: '🏆', description: 'Open all 24 days.', unlocked: false },
    { id: 'night_owl', title: 'Night Owl', icon: '🦉', description: 'Visit after 10 PM.', unlocked: false },
    { id: 'click_master', title: 'Click Master', icon: '🖱️', description: 'Click 50 snowflakes.', unlocked: false },
    { id: 'terminal_hacker', title: 'Hacker Elf', icon: '💻', description: 'Send a wish via terminal.', unlocked: false }
];

function initAchievements() {
    const grid = document.getElementById('achievements-grid');
    if (!grid) return;

    // Load from local storage if available
    const saved = localStorage.getItem('xmas_achievements');
    if (saved) {
        const savedData = JSON.parse(saved);
        achievements.forEach(a => {
            const s = savedData.find(i => i.id === a.id);
            if (s) a.unlocked = s.unlocked;
        });
    }

    renderAchievements();
}

function renderAchievements() {
    const grid = document.getElementById('achievements-grid');
    if (!grid) return;
    grid.innerHTML = '';

    achievements.forEach(ach => {
        const card = document.createElement('div');
        card.className = `achievement-card ${ach.unlocked ? 'unlocked' : ''}`;
        card.innerHTML = `
            <div class="achievement-icon">${ach.icon}</div>
            <div class="achievement-title">${ach.title}</div>
        `;
        card.title = ach.description; // Tooltip
        grid.appendChild(card);
    });
}

function unlockAchievement(id) {
    const ach = achievements.find(a => a.id === id);
    if (ach && !ach.unlocked) {
        ach.unlocked = true;
        renderAchievements();
        showNotification(`🏆 Achievement Unlocked: ${ach.title}`);
        localStorage.setItem('xmas_achievements', JSON.stringify(achievements));
        createConfetti();
    }
}

// Check for achievements
function checkAchievements(unlockedCount) {
    if (unlockedCount >= 1) unlockAchievement('first_day');
    if (unlockedCount >= 12) unlockAchievement('halfway');
    if (unlockedCount >= 24) unlockAchievement('completionist');

    const hour = new Date().getHours();
    if (hour >= 22 || hour < 4) unlockAchievement('night_owl');
}

// Theme Selector Logic
function initThemeSelector() {
    const btns = document.querySelectorAll('.theme-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const theme = btn.dataset.theme;
            applyTheme(theme);
        });
    });
}

function applyTheme(theme) {
    const root = document.documentElement;

    switch (theme) {
        case 'ice':
            root.style.setProperty('--bg-gradient', 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)');
            root.style.setProperty('--accent-color', '#00d2ff');
            root.style.setProperty('--gold-color', '#3a7bd5');
            break;
        case 'cyber':
            root.style.setProperty('--bg-gradient', 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)');
            root.style.setProperty('--accent-color', '#00f260');
            root.style.setProperty('--gold-color', '#0575e6');
            break;
        case 'retro':
            root.style.setProperty('--bg-gradient', 'linear-gradient(135deg, #333, #111, #000)');
            root.style.setProperty('--accent-color', '#ff00cc');
            root.style.setProperty('--gold-color', '#333399');
            break;
        default: // Classic Gold
            root.style.setProperty('--bg-gradient', 'linear-gradient(135deg, #1a0b2e, #4a192c, #2b1055)');
            root.style.setProperty('--accent-color', '#ff6b6b');
            root.style.setProperty('--gold-color', '#ffd700');
    }

    showNotification(`Theme changed to: ${theme.toUpperCase()}`);
}

// Santa's Terminal Logic
function initTerminal() {
    const input = document.getElementById('wishlist-input');
    const output = document.getElementById('terminal-output');

    if (!input || !output) return;

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const text = input.value.trim();
            if (text) {
                // Add user command
                addToTerminal(`user@xmas:~$ ${text}`, 'white');

                // Process command
                processTerminalCommand(text);

                input.value = '';
                // Scroll to bottom
                output.scrollTop = output.scrollHeight;
            }
        }
    });
}

function addToTerminal(text, color = '#33ff00') {
    const output = document.getElementById('terminal-output');
    const p = document.createElement('p');
    p.textContent = text;
    p.style.color = color;
    output.appendChild(p);
}

function processTerminalCommand(cmd) {
    const lowerCmd = cmd.toLowerCase();

    setTimeout(() => {
        if (lowerCmd === 'help') {
            addToTerminal('> Available commands: wish [item], status, clear, hack_santa');
        } else if (lowerCmd.startsWith('wish ')) {
            const item = cmd.substring(5);
            addToTerminal(`> Processing wish request: "${item}"...`);
            setTimeout(() => {
                addToTerminal(`> Wish uploaded to North Pole Mainframe. ID: ${Math.floor(Math.random() * 10000)}`);
                unlockAchievement('terminal_hacker');
            }, 1000);
        } else if (lowerCmd === 'status') {
            addToTerminal('> System Status: 100% Christmas Spirit. All systems operational.');
        } else if (lowerCmd === 'clear') {
            document.getElementById('terminal-output').innerHTML = '';
        } else if (lowerCmd === 'hack_santa') {
            addToTerminal('> ACCESS DENIED. Nice try, naughty list candidate! 😈', 'red');
        } else {
            addToTerminal(`> Wish received: "${cmd}". Santa is watching... 👀`);
            unlockAchievement('terminal_hacker');
        }
    }, 500);
}

// ========== EXTRA GAMER FEATURES LOGIC ==========

// Kill Feed System
const killFeedMessages = [
    "🎅 Santa joined the lobby",
    "🎁 Elf deployed a gift package",
    "🦌 Rudolph used 'Red Nose' (Critical Hit)",
    "❄️ Frosty froze the server",
    "🍪 Cookie_Monster ate all the cookies",
    "🎄 Grinch tried to steal Christmas (Failed)",
    "🔫 Player 1 unlocked 'Christmas Spirit'",
    "🕹️ System: Double XP Weekend activated",
    "🔔 Jingle Bells are ringing...",
    "⛄ Snowman is camping in the North Pole"
];

function initKillFeed() {
    // Random messages every 5-15 seconds
    setInterval(() => {
        if (Math.random() > 0.3) {
            const msg = killFeedMessages[Math.floor(Math.random() * killFeedMessages.length)];
            addKillFeedMsg(msg);
        }
    }, 8000);
}

function addKillFeedMsg(text) {
    const container = document.getElementById('kill-feed');
    if (!container) return;

    const item = document.createElement('div');
    item.className = 'kill-feed-item';
    item.innerHTML = `<span class="kill-feed-icon">🔫</span> ${text}`;

    container.appendChild(item);

    // Remove after animation (5s)
    setTimeout(() => {
        item.remove();
    }, 5000);
}

// Konami Code Easter Egg
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

function initKonamiCode() {
    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateGodMode();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}

function activateGodMode() {
    document.body.classList.add('god-mode');
    showNotification('🎮 GOD MODE ACTIVATED! UNLIMITED CHRISTMAS SPIRIT!');
    createConfetti();

    // Unlock all days visually (just for fun effect)
    document.querySelectorAll('.day-card').forEach(card => {
        card.classList.add('unlocked');
        card.style.borderColor = 'var(--accent-color)';
    });

    // Add secret achievement
    if (!achievements.find(a => a.id === 'god_mode')) {
        achievements.push({ id: 'god_mode', title: 'God Mode', icon: '😈', description: 'Entered the Konami Code.', unlocked: true });
        renderAchievements();
        unlockAchievement('god_mode');
    }
}

// Inicialización
window.addEventListener('load', () => {
    createSnowflakes();
    renderCalendar();
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call
    initVoiceChat(); // Inicializar Voice Chat
    addSurpriseButton(); // Agregar botón sorpresa

    // New Features Init
    initAchievements();
    initThemeSelector();
    initTerminal();

    // Extra Gamer Features Init
    initKillFeed();
    initKonamiCode();

    // Check achievements initially
    setTimeout(() => {
        const unlocked = document.querySelectorAll('.day-card.unlocked').length;
        checkAchievements(unlocked);
    }, 1000);
});
