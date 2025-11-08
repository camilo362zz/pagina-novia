// Navegación móvil
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Scroll suave
function scrollToContent() {
    document.getElementById('content').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Contador de tiempo juntos
function updateTimeTogether() {
    const startDate = new Date('2024-10-12'); // CAMBIA ESTA FECHA por cuando empezaron
    const now = new Date();
    
    const diffTime = Math.abs(now - startDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffYears = Math.floor(diffDays / 365);
    const diffMonths = Math.floor((diffDays % 365) / 30);
    const remainingDays = diffDays - (diffYears * 365) - (diffMonths * 30);
    const diffHours = now.getHours();
    
    document.getElementById('years').textContent = diffYears;
    document.getElementById('months').textContent = diffMonths;
    document.getElementById('days').textContent = remainingDays;
    document.getElementById('hours').textContent = diffHours;
}

// Fecha actual en el footer
function updateCurrentDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    document.getElementById('current-date').textContent = 
        now.toLocaleDateString('es-ES', options);
}

// Crear estrellas
function createStars() {
    const starsContainer = document.querySelector('.stars');
    const starCount = 200;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        const size = Math.random() * 2 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 5;
        
        star.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${posX}%;
            top: ${posY}%;
            animation-delay: ${delay}s;
        `;
        
        starsContainer.appendChild(star);
    }
}

// Crear luciérnagas
function createFireflies() {
    const firefliesContainer = document.querySelector('.fireflies');
    const fireflyCount = 15;
    
    for (let i = 0; i < fireflyCount; i++) {
        const firefly = document.createElement('div');
        firefly.className = 'firefly';
        
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = 10 + Math.random() * 20;
        
        firefly.style.cssText = `
            left: ${posX}%;
            top: ${posY}%;
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
        `;
        
        firefliesContainer.appendChild(firefly);
    }
}

// Efecto de escritura para el subtítulo
function typeWriterEffect() {
    const subtitle = document.querySelector('.hero-subtitle');
    const text = "Cada latido de mi corazón murmura tu nombre";
    let i = 0;
    
    subtitle.textContent = '';
    
    function type() {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    
    setTimeout(type, 2000);
}

// Mensaje secreto
function showSecretMessage() {
    const messages = [
        "Eres lo mejor que me ha pasado 💕",
        "Tu sonrisa es mi felicidad 🌟",
        "Cada día te amo más 🥰",
        "Eres mi persona favorita en el mundo 💖",
        "No puedo esperar para nuestro futuro juntos ✨",
        "Eres perfecta tal como eres 💫",
        "Mi amor por crece cada día 🌷",
        "Eres el sueño hecho realidad 🌙",
        "Tu amor ilumina mi vida ☀️",
        "Eres mi todo 💞"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Crear un modal bonito para el mensaje
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white;
            padding: 3rem;
            border-radius: 20px;
            text-align: center;
            max-width: 500px;
            margin: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            border: 3px solid #ffeb3b;
        ">
            <div style="font-size: 4rem; margin-bottom: 1rem;">💌</div>
            <h3 style="color: #e91e63; margin-bottom: 1rem; font-family: 'Dancing Script', cursive; font-size: 2rem;">Mensaje Secreto</h3>
            <p style="font-size: 1.2rem; line-height: 1.6; margin-bottom: 2rem; color: #333;">${randomMessage}</p>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: #e91e63;
                color: white;
                border: none;
                padding: 10px 30px;
                border-radius: 25px;
                cursor: pointer;
                font-size: 1rem;
                transition: transform 0.3s;
            " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">Cerrar</button>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Función para mensajes flotantes estilo luciérnaga
function showFloatingMessage(message) {
    const messageEl = document.createElement('div');
    messageEl.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(255, 255, 255, 0.95);
        padding: 20px 30px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        text-align: center;
        border: 2px solid #ffeb3b;
        animation: floatUp 3s ease-in-out forwards;
    `;
    
    messageEl.innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 10px;">💖</div>
        <p style="margin: 0; color: #333; font-weight: 500;">${message}</p>
    `;
    
    document.body.appendChild(messageEl);
    
    setTimeout(() => {
        messageEl.remove();
    }, 3000);
}

// Efectos de scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(12, 20, 69, 0.98)';
    } else {
        navbar.style.background = 'rgba(12, 20, 69, 0.9)';
    }
});

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    updateTimeTogether();
    updateCurrentDate();
    createStars();
    createFireflies();
    typeWriterEffect();
    
    // Actualizar contador cada hora
    setInterval(updateTimeTogether, 3600000);
    
    // Mensaje de bienvenida
    setTimeout(() => {
        showFloatingMessage("¡Bienvenida mi amor! 💖 Este sitio mágico fue creado con todo mi cariño para ti.");
    }, 3000);
});