// Crear jardín de flores
function createFlowerGarden() {
    const gardenContainer = document.querySelector('.animated-flowers');
    const flowerCount = 12;
    const flowerTypes = ['flower', 'rose', 'tulip', 'blossom', 'hibiscus', 'sunflower'];
    
    for (let i = 0; i < flowerCount; i++) {
        const flower = document.createElement('div');
        const flowerType = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
        flower.className = `flower flower-${i + 1} ${flowerType}`;
        
        const left = 10 + Math.random() * 80;
        const bottom = 10 + Math.random() * 30;
        const animationDuration = 6 + Math.random() * 6;
        
        flower.style.cssText = `
            left: ${left}%;
            bottom: ${bottom}%;
            animation-duration: ${animationDuration}s;
        `;
        
        gardenContainer.appendChild(flower);
    }
}

// Crear pétalos cayendo
function createFallingPetals() {
    const petalsContainer = document.querySelector('.falling-petals');
    const petalCount = 25;
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        
        const left = Math.random() * 100;
        const animationDuration = 15 + Math.random() * 15;
        const animationDelay = Math.random() * 10;
        const size = 8 + Math.random() * 12;
        const hue = Math.random() * 30 + 330; // Tonos rosados/rojos
        
        petal.style.cssText = `
            left: ${left}%;
            animation-duration: ${animationDuration}s;
            animation-delay: ${animationDelay}s;
            width: ${size}px;
            height: ${size}px;
            background: linear-gradient(45deg, hsl(${hue}, 100%, 70%), hsl(${hue}, 100%, 80%));
        `;
        
        petalsContainer.appendChild(petal);
    }
}

// Crear notas musicales flotantes
function createMusicNotes() {
    const notesContainer = document.querySelector('.music-notes');
    const noteCount = 15;
    const notes = ['🎵', '🎶', '🎼', '🎹', '🎤', '🎧'];
    
    for (let i = 0; i < noteCount; i++) {
        const note = document.createElement('div');
        note.className = 'music-note';
        note.innerHTML = notes[Math.floor(Math.random() * notes.length)];
        
        const left = Math.random() * 100;
        const animationDuration = 10 + Math.random() * 10;
        const animationDelay = Math.random() * 8;
        const fontSize = 1 + Math.random() * 1.5;
        
        note.style.cssText = `
            left: ${left}%;
            animation-duration: ${animationDuration}s;
            animation-delay: ${animationDelay}s;
            font-size: ${fontSize}rem;
        `;
        
        notesContainer.appendChild(note);
    }
}

// Simular reproducción de canciones con efecto floral
function playSong(songNumber) {
    const playBtn = event.currentTarget;
    const songTitle = document.querySelectorAll('.song-title')[songNumber - 1].textContent;
    
    // Efecto visual al hacer clic
    playBtn.style.transform = 'scale(1.3)';
    playBtn.style.background = 'rgba(233, 30, 99, 0.3)';
    
    // Crear efecto de pétalos alrededor del botón
    createButtonPetals(playBtn);
    
    setTimeout(() => {
        playBtn.style.transform = 'scale(1)';
        playBtn.style.background = 'rgba(233, 30, 99, 0.1)';
    }, 300);
    
    // Mensaje de reproducción
    showMusicMessage(`🎶 Reproduciendo: ${songTitle}`);
}

// Crear pétalos alrededor del botón de play
function createButtonPetals(button) {
    const rect = button.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const petal = document.createElement('div');
        petal.className = 'button-petal';
        petal.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
            clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
            left: ${buttonCenterX}px;
            top: ${buttonCenterY}px;
            animation: buttonPetal 1s ease-out forwards;
            z-index: 1000;
        `;
        
        document.body.appendChild(petal);
        
        setTimeout(() => {
            petal.remove();
        }, 1000);
    }
}

// Mostrar mensaje de música
function showMusicMessage(message) {
    const messageEl = document.createElement('div');
    messageEl.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, rgba(233, 30, 99, 0.9), rgba(255, 64, 129, 0.9));
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        z-index: 10000;
        text-align: center;
        backdrop-filter: blur(10px);
        border: 2px solid rgba(255, 255, 255, 0.3);
        animation: slideUp 0.5s ease, slideDown 0.5s ease 2.5s forwards;
    `;
    
    messageEl.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 1.2rem;">🎵</span>
            <span style="font-weight: 500;">${message}</span>
            <span style="font-size: 1.2rem;">🌸</span>
        </div>
    `;
    
    document.body.appendChild(messageEl);
    
    setTimeout(() => {
        messageEl.remove();
    }, 3000);
}

// Efecto de tecleo en las memorias
function typeWriterMemories() {
    const memories = document.querySelectorAll('.memory-text p');
    
    memories.forEach((memory, index) => {
        setTimeout(() => {
            const text = memory.textContent;
            memory.textContent = '';
            
            let i = 0;
            function type() {
                if (i < text.length) {
                    memory.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, 30);
                }
            }
            type();
        }, index * 500);
    });
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    createFlowerGarden();
    createFallingPetals();
    createMusicNotes();
    
    // Efecto de escritura después de un tiempo
    setTimeout(typeWriterMemories, 1000);
    
    // Efecto especial al cargar
    setTimeout(() => {
        showMusicMessage('🌸🎶 Bienvenida a nuestro jardín musical');
    }, 2000);
});

// Agregar animación para los pétalos del botón
const style = document.createElement('style');
style.textContent = `
    @keyframes buttonPetal {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translate(-50%, 100px);
        }
        to {
            opacity: 1;
            transform: translate(-50%, 0);
        }
    }
    
    @keyframes slideDown {
        from {
            opacity: 1;
            transform: translate(-50%, 0);
        }
        to {
            opacity: 0;
            transform: translate(-50%, 100px);
        }
    }
`;
document.head.appendChild(style);