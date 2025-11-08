// Crear pétalos de rosa
function createRosePetals() {
    const petalsContainer = document.querySelector('.rose-petals');
    const petalCount = 30;
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        
        const left = Math.random() * 100;
        const animationDuration = 15 + Math.random() * 15;
        const animationDelay = Math.random() * 10;
        const size = 10 + Math.random() * 15;
        
        petal.style.cssText = `
            left: ${left}%;
            animation-duration: ${animationDuration}s;
            animation-delay: ${animationDelay}s;
            width: ${size}px;
            height: ${size}px;
        `;
        
        petalsContainer.appendChild(petal);
    }
}

// Crear corazones flotantes
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const heartCount = 12;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-float';
        heart.innerHTML = '💖';
        
        const left = Math.random() * 100;
        const animationDuration = 8 + Math.random() * 8;
        const animationDelay = Math.random() * 6;
        const fontSize = 1 + Math.random() * 1.5;
        
        heart.style.cssText = `
            left: ${left}%;
            animation-duration: ${animationDuration}s;
            animation-delay: ${animationDelay}s;
            font-size: ${fontSize}rem;
        `;
        
        heartsContainer.appendChild(heart);
    }
}

// Navegación entre páginas
let currentPage = 1;
const totalPages = 5;

function showPage(pageNumber) {
    // Ocultar todas las páginas
    document.querySelectorAll('.story-page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Mostrar la página actual
    document.querySelector(`.story-page:nth-child(${pageNumber})`).classList.add('active');
    
    // Actualizar indicador
    document.getElementById('current-page').textContent = pageNumber;
    
    // Actualizar botones
    document.querySelector('.prev-btn').disabled = pageNumber === 1;
    document.querySelector('.next-btn').disabled = pageNumber === totalPages;
}

function nextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        showPage(currentPage);
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
    }
}

// Efecto de escritura para el primer párrafo
function typeWriterEffect() {
    const firstParagraph = document.querySelector('.story-page.active .story-text p:first-child');
    if (firstParagraph && !firstParagraph.dataset.typed) {
        const text = firstParagraph.textContent;
        firstParagraph.textContent = '';
        firstParagraph.dataset.typed = 'true';
        
        let i = 0;
        function type() {
            if (i < text.length) {
                firstParagraph.textContent += text.charAt(i);
                i++;
                setTimeout(type, 50);
            }
        }
        type();
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    createRosePetals();
    createFloatingHearts();
    showPage(1);
    
    // Efecto de escritura cuando cambia la página
    document.querySelector('.story-book').addEventListener('click', function() {
        setTimeout(typeWriterEffect, 500);
    });
    
    // Efecto inicial
    setTimeout(typeWriterEffect, 1000);
    
    // Navegación con teclado
    document.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowRight') {
            nextPage();
        } else if (event.key === 'ArrowLeft') {
            prevPage();
        }
    });
    
    // Mensaje especial al llegar a la última página
    const originalNextPage = nextPage;
    nextPage = function() {
        originalNextPage();
        if (currentPage === totalPages) {
            setTimeout(() => {
                showFloatingMessage('💝 Esta es nuestra hermosa historia... y apenas comienza');
            }, 1000);
        }
    };
});

// Función para mensajes flotantes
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
        border: 2px solid #ff6b6b;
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