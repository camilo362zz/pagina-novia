// Datos de los poemas
const poemsData = [
    {
        id: 1,
        title: "Eres Mi Todo",
        content: `Eres la luz que ilumina mi camino,
el susurro dulce en el viento divino.
Eres el latido que marca mi ser,
la razón perfecta para querer.

En tus ojos encuentro el universo,
en tu risa, la fuente del verso.
Eres el sueño que no quiero olvidar,
el amor que no dejaré de cantar.`,
        date: "Escrito para ti, mi amor",
        inspiration: "Este poema nació una noche mirando las estrellas y pensando en ti."
    },
    {
        id: 2,
        title: "Bajo el Mismo Cielo",
        content: `Bajo el mismo cielo que nos vio nacer,
nuestros destinos supieron tejer.
El hilo dorado del amor y la fe,
un lazo eterno que el tiempo no ve.

Compartimos risas, lágrimas y sueños,
construyendo juntos nuestros empeños.
En cada amanecer, en cada ocasión,
renace mi amor con más pasión.`,
        date: "En nuestros atardeceres",
        inspiration: "Inspirado en esos atardeceres que compartimos abrazados."
    },
    {
        id: 3,
        title: "Tu Nombre en el Viento",
        content: `Escribo tu nombre en el viento,
para que el mundo sepa mi sentimiento.
Lo grabo en la arena de la playa,
para que el mar nuestro amor desplegara.

Tu nombre es música en mi pecho,
un dulce eco que tengo derecho.
De repetir hasta el infinito,
en este amor que es mi delito.`,
        date: "Cuando extraño tu voz",
        inspiration: "Pensando en ti durante esos días que no podemos vernos."
    },
    {
        id: 4,
        title: "El Jardín de Tu Alma",
        content: `En el jardín de tu alma cultivo,
flores de amor con esmero y brío.
Cada cualidad tuya es un rosa,
que en mi corazón reposa.

Tu sonrisa es el sol que da vida,
tu mirada, la lluvia que convida.
Y en este jardín quiero estar,
por siempre jamás, sin dudar.`,
        date: "Descubriéndote cada día",
        inspiration: "Cada día descubro algo nuevo y hermoso en ti."
    },
    {
        id: 5,
        title: "Mar de Emociones",
        content: `Navego en el mar de tus ojos,
donde se ahogan mis antojos.
En sus profundidades me pierdo,
encontrando un amor tan cierto.

Tus pupilas son dos luceros,
que alumbran mis senderos.
En ellas me quedo a vivir,
porque contigo quiero existir.`,
        date: "Navegando en tus ojos",
        inspiration: "Cuando me pierdo en tu mirada, encuentro mi hogar."
    },
    {
        id: 6,
        title: "Canción Eterna",
        content: `Eres la canción que mi alma canta,
la melodía dulce que nunca se quebranta.
Cada nota es un latido de este corazón,
que te entrega su amor en total comunión.

El ritmo lo marcan nuestros pasos,
en este baile de amor, tan escasos.
Y aunque el tiempo pase y todo cambie,
nuestra canción por siempre perdure.`,
        date: "Nuestra melodía",
        inspiration: "Cada momento contigo tiene su propia música."
    }
];

// Crear palabras flotantes
function createFloatingWords() {
    const container = document.querySelector('.floating-words');
    const wordCount = 25;
    const words = ['Amor', 'Pasión', 'Eternidad', 'Suspiro', 'Verso', 'Poesía', 'Corazón', 'Alma', 'Sueño', 'Destino', 'Mirada', 'Sonrisa', 'Abrazo', 'Besos', 'Romance'];
    
    for (let i = 0; i < wordCount; i++) {
        const word = document.createElement('div');
        word.className = 'floating-word';
        word.textContent = words[Math.floor(Math.random() * words.length)];
        
        const left = Math.random() * 100;
        const animationDuration = 12 + Math.random() * 8;
        const animationDelay = Math.random() * 10;
        const fontSize = 1 + Math.random() * 0.5;
        
        word.style.cssText = `
            left: ${left}%;
            animation-duration: ${animationDuration}s;
            animation-delay: ${animationDelay}s;
            font-size: ${fontSize}rem;
        `;
        
        container.appendChild(word);
    }
}

// Crear salpicaduras de tinta
function createInkSplatters() {
    const container = document.querySelector('.ink-splatters');
    const splatterCount = 8;
    
    for (let i = 0; i < splatterCount; i++) {
        const splatter = document.createElement('div');
        splatter.className = 'ink-splatter';
        
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const animationDuration = 6 + Math.random() * 4;
        const animationDelay = Math.random() * 5;
        const size = 50 + Math.random() * 100;
        
        splatter.style.cssText = `
            left: ${left}%;
            top: ${top}%;
            animation-duration: ${animationDuration}s;
            animation-delay: ${animationDelay}s;
            width: ${size}px;
            height: ${size}px;
        `;
        
        container.appendChild(splatter);
    }
}

// Crear cartas de amor flotantes
function createLoveLetters() {
    const container = document.querySelector('.love-letters');
    const letterCount = 12;
    const letters = ['💌', '📜', '✉️', '💝', '💞', '💕'];
    
    for (let i = 0; i < letterCount; i++) {
        const letter = document.createElement('div');
        letter.className = 'love-letter';
        letter.innerHTML = letters[Math.floor(Math.random() * letters.length)];
        
        const left = Math.random() * 100;
        const animationDuration = 10 + Math.random() * 8;
        const animationDelay = Math.random() * 8;
        const fontSize = 1 + Math.random() * 1;
        
        letter.style.cssText = `
            left: ${left}%;
            animation-duration: ${animationDuration}s;
            animation-delay: ${animationDelay}s;
            font-size: ${fontSize}rem;
        `;
        
        container.appendChild(letter);
    }
}

// Leer poema en voz alta
function readPoemAloud(poemId) {
    const poem = poemsData.find(p => p.id === poemId);
    if (!poem) return;
    
    const readBtn = document.querySelectorAll('.read-btn')[poemId - 1];
    
    // Efecto visual
    readBtn.style.background = '#e91e63';
    readBtn.style.color = 'white';
    readBtn.innerHTML = '🔊';
    
    // Usar la API de síntesis de voz
    if ('speechSynthesis' in window) {
        const speech = new SpeechSynthesisUtterance();
        speech.text = `${poem.title}. ${poem.content}`;
        speech.lang = 'es-ES';
        speech.rate = 0.9;
        speech.pitch = 1;
        speech.volume = 1;
        
        speech.onend = function() {
            readBtn.style.background = 'rgba(233, 30, 99, 0.1)';
            readBtn.style.color = '#e91e63';
            readBtn.innerHTML = '🔊';
        };
        
        window.speechSynthesis.speak(speech);
    } else {
        showFloatingMessage('❌ Tu navegador no soporta lectura en voz alta');
        readBtn.style.background = 'rgba(233, 30, 99, 0.1)';
        readBtn.style.color = '#e91e63';
    }
}

// Guardar poema del usuario
function savePoem() {
    const poemInput = document.getElementById('poemInput');
    const poemText = poemInput.value.trim();
    
    if (!poemText) {
        showFloatingMessage('📝 Escribe un poema primero');
        return;
    }
    
    const savedPoems = JSON.parse(localStorage.getItem('userPoems') || '[]');
    const newPoem = {
        id: Date.now(),
        content: poemText,
        date: new Date().toLocaleDateString('es-ES')
    };
    
    savedPoems.push(newPoem);
    localStorage.setItem('userPoems', JSON.stringify(savedPoems));
    
    displayUserPoems();
    poemInput.value = '';
    showFloatingMessage('💾 Poema guardado con amor');
}

// Limpiar editor
function clearPoem() {
    document.getElementById('poemInput').value = '';
    showFloatingMessage('🗑️ Editor limpiado');
}

// Mostrar poemas del usuario
function displayUserPoems() {
    const savedPoems = JSON.parse(localStorage.getItem('userPoems') || '[]');
    const container = document.getElementById('savedPoems');
    
    if (savedPoems.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; font-style: italic;">Aún no has escrito ningún poema. ¡Anímate a escribir el primero!</p>';
        return;
    }
    
    container.innerHTML = '<h4 style="color: #e91e63; margin-bottom: 20px;">Tus Poemas Guardados</h4>';
    
    savedPoems.reverse().forEach(poem => {
        const poemElement = document.createElement('div');
        poemElement.className = 'user-poem';
        poemElement.innerHTML = `
            <div style="white-space: pre-line; margin-bottom: 10px;">${poem.content}</div>
            <div style="font-size: 0.8rem; color: #999; text-align: right;">Escrito el ${poem.date}</div>
            <button onclick="deletePoem(${poem.id})" style="background: #ff6b6b; color: white; border: none; padding: 5px 10px; border-radius: 15px; cursor: pointer; font-size: 0.8rem; margin-top: 10px;">Eliminar</button>
        `;
        container.appendChild(poemElement);
    });
}

// Eliminar poema del usuario
function deletePoem(poemId) {
    const savedPoems = JSON.parse(localStorage.getItem('userPoems') || '[]');
    const updatedPoems = savedPoems.filter(poem => poem.id !== poemId);
    localStorage.setItem('userPoems', JSON.stringify(updatedPoems));
    displayUserPoems();
    showFloatingMessage('🗑️ Poema eliminado');
}

// Efecto de escritura en la introducción
function typeWriterIntro() {
    const introText = document.querySelector('.poems-intro p');
    const text = introText.textContent;
    introText.textContent = '';
    
    let i = 0;
    function type() {
        if (i < text.length) {
            introText.textContent += text.charAt(i);
            i++;
            setTimeout(type, 30);
        }
    }
    setTimeout(type, 1000);
}

// Mostrar mensaje flotante
function showFloatingMessage(message) {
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
            <span style="font-size: 1.2rem;">📜</span>
            <span style="font-weight: 500;">${message}</span>
            <span style="font-size: 1.2rem;">💖</span>
        </div>
    `;
    
    document.body.appendChild(messageEl);
    
    setTimeout(() => {
        messageEl.remove();
    }, 3000);
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    createFloatingWords();
    createInkSplatters();
    createLoveLetters();
    typeWriterIntro();
    displayUserPoems();
    
    // Mensaje de bienvenida
    setTimeout(() => {
        showFloatingMessage('📜 Bienvenida a nuestro poemario de amor');
    }, 2000);
});

// Agregar estilos de animación para los mensajes
const style = document.createElement('style');
style.textContent = `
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