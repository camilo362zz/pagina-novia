// Datos de las fotos
const photosData = [
    {
        id: 1,
        title: "El Primer Día",
        description: "El momento en que nuestros caminos se cruzaron y comenzó esta hermosa historia de amor.",
        date: "Enero 15, 2024",
        category: "primeros-momentos"
    },
    {
        id: 2,
        title: "Primera Aventura",
        description: "Explorando el mundo juntos por primera vez, descubriendo nuevos lugares y creando recuerdos.",
        date: "Febrero 3, 2024",
        category: "aventuras"
    },
    {
        id: 3,
        title: "Atardecer Mágico",
        description: "Mirando la puesta de sol abrazados, prometiéndonos eternidad en cada rayo de luz.",
        date: "Marzo 12, 2024",
        category: "momentos-especiales"
    },
    {
        id: 4,
        title: "Risa Compartida",
        description: "Un momento espontáneo lleno de alegría y complicidad que define nuestra relación.",
        date: "Abril 5, 2024",
        category: "selfies"
    },
    {
        id: 5,
        title: "Día de Campo",
        description: "Disfrutando de la naturaleza juntos, respirando aire puro y amando cada instante.",
        date: "Mayo 20, 2024",
        category: "aventuras"
    },
    {
        id: 6,
        title: "Celebración",
        description: "Compartiendo logros y felicidad, apoyándonos mutuamente en cada paso del camino.",
        date: "Junio 8, 2024",
        category: "momentos-especiales"
    },
    {
        id: 7,
        title: "Día Normal",
        description: "Los momentos simples son los más especiales cuando se comparten con la persona amada.",
        date: "Julio 15, 2024",
        category: "selfies"
    },
    {
        id: 8,
        title: "Primera Cita",
        description: "El comienzo de algo hermoso, donde las mariposas en el estómago se convirtieron en amor eterno.",
        date: "Enero 22, 2024",
        category: "primeros-momentos"
    }
];

// Variables globales
let currentPhotoIndex = 0;
let filteredPhotos = [...photosData];

// Crear elementos flotantes de recuerdos
function createFloatingMemories() {
    const container = document.querySelector('.floating-memories');
    const memoryCount = 20;
    const memories = ['💖', '📸', '🌟', '💫', '🌹', '✨', '📷', '💕', '🌷', '🎀'];
    
    for (let i = 0; i < memoryCount; i++) {
        const memory = document.createElement('div');
        memory.className = 'memory';
        memory.innerHTML = memories[Math.floor(Math.random() * memories.length)];
        
        const left = Math.random() * 100;
        const animationDuration = 12 + Math.random() * 8;
        const animationDelay = Math.random() * 10;
        const fontSize = 1 + Math.random() * 1;
        
        memory.style.cssText = `
            left: ${left}%;
            animation-duration: ${animationDuration}s;
            animation-delay: ${animationDelay}s;
            font-size: ${fontSize}rem;
        `;
        
        container.appendChild(memory);
    }
}

// Crear marcos flotantes
function createFloatingFrames() {
    const container = document.querySelector('.photo-frames');
    const frameCount = 15;
    
    for (let i = 0; i < frameCount; i++) {
        const frame = document.createElement('div');
        frame.className = 'mini-frame';
        
        const left = Math.random() * 100;
        const animationDuration = 15 + Math.random() * 15;
        const animationDelay = Math.random() * 10;
        
        frame.style.cssText = `
            left: ${left}%;
            animation-duration: ${animationDuration}s;
            animation-delay: ${animationDelay}s;
        `;
        
        container.appendChild(frame);
    }
}

// Crear brillos
function createSparkles() {
    const container = document.querySelector('.sparkles');
    const sparkleCount = 30;
    
    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const animationDuration = 2 + Math.random() * 2;
        const animationDelay = Math.random() * 3;
        const size = 2 + Math.random() * 3;
        
        sparkle.style.cssText = `
            left: ${left}%;
            top: ${top}%;
            animation-duration: ${animationDuration}s;
            animation-delay: ${animationDelay}s;
            width: ${size}px;
            height: ${size}px;
        `;
        
        container.appendChild(sparkle);
    }
}

// Filtrar fotos
function filterPhotos(category) {
    const photoCards = document.querySelectorAll('.photo-card');
    
    if (category === 'all') {
        photoCards.forEach(card => {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 50);
        });
        filteredPhotos = [...photosData];
    } else {
        photoCards.forEach(card => {
            if (card.dataset.category === category) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
        filteredPhotos = photosData.filter(photo => photo.category === category);
    }
    
    // Actualizar botones activos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Abrir lightbox
function openLightbox(photoId) {
    const photo = photosData.find(p => p.id === photoId);
    if (!photo) return;
    
    currentPhotoIndex = filteredPhotos.findIndex(p => p.id === photoId);
    
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const lightboxDate = document.getElementById('lightbox-date');
    
    // Usar imagen real o placeholder
    const imageSrc = `assets/images/foto${photoId}.jpg`;
    lightboxImg.src = imageSrc;
    lightboxImg.alt = photo.title;
    
    // Agregar manejo de error para imágenes
    lightboxImg.onerror = function() {
        this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjBGMEYwIi8+CjxwYXRoIGQ9Ik0xMjAgMTIwSDE4MFYxODBIMTIwVjEyMFoiIGZpbGw9IiNEOEQ4RDgiLz4KPHBhdGggZD0iTTIyMCAxMjBIMjgwVjE4MEgyMjBWMTIwWiIgZmlsbD0iI0Q4RDhEOCIvPgo8cGF0aCBkPSJNMTIwIDIwMEgxODBWMjYwSDEyMFYyMDBaIiBmaWxsPSIjRDhEOEQ4Ii8+CjxwYXRoIGQ9Ik0yMjAgMjAwSDI4MFYyNjBIMjIwVjIwMFoiIGZpbGw9IiNEOEQ4RDgiLz4KPHN2Zz4=';
        this.alt = 'Imagen no disponible - Agrega tus fotos en assets/images/';
    };
    
    lightboxTitle.textContent = photo.title;
    lightboxDescription.textContent = photo.description;
    lightboxDate.textContent = photo.date;
    
    lightbox.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Efecto de aparición
    setTimeout(() => {
        lightbox.style.opacity = '1';
    }, 10);
}

// Cerrar lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.opacity = '0';
    
    setTimeout(() => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Cambiar foto en el lightbox
function changePhoto(direction) {
    if (filteredPhotos.length === 0) return;
    
    currentPhotoIndex += direction;
    
    if (currentPhotoIndex < 0) {
        currentPhotoIndex = filteredPhotos.length - 1;
    } else if (currentPhotoIndex >= filteredPhotos.length) {
        currentPhotoIndex = 0;
    }
    
    const photo = filteredPhotos[currentPhotoIndex];
    openLightbox(photo.id);
}

// Cerrar lightbox con ESC
function handleKeyPress(event) {
    if (event.key === 'Escape') {
        closeLightbox();
    } else if (event.key === 'ArrowLeft') {
        changePhoto(-1);
    } else if (event.key === 'ArrowRight') {
        changePhoto(1);
    }
}

// Efecto de escritura en la introducción
function typeWriterIntro() {
    const introText = document.querySelector('.gallery-intro p');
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
            <span style="font-size: 1.2rem;">📸</span>
            <span style="font-weight: 500;">${message}</span>
            <span style="font-size: 1.2rem;">💖</span>
        </div>
    `;
    
    document.body.appendChild(messageEl);
    
    setTimeout(() => {
        messageEl.remove();
    }, 3000);
}

// Efecto de carga progresiva para las imágenes
function setupLazyLoading() {
    const images = document.querySelectorAll('.gallery-photo');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.getAttribute('data-src');
                if (src) {
                    img.src = src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        const currentSrc = img.src;
        img.setAttribute('data-src', currentSrc);
        img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjBGMEYwIi8+CjxwYXRoIGQ9Ik0xMjAgMTIwSDE4MFYxODBIMTIwVjEyMFoiIGZpbGw9IiNEOEQ4RDgiLz4KPHBhdGggZD0iTTIyMCAxMjBIMjgwVjE4MEgyMjBWMTIwWiIgZmlsbD0iI0Q4RDhEOCIvPgo8cGF0aCBkPSJNMTIwIDIwMEgxODBWMjYwSDEyMFYyMDBaIiBmaWxsPSIjRDhEOEQ4Ii8+CjxwYXRoIGQ9Ik0yMjAgMjAwSDI4MFYyNjBIMjIwVjIwMFoiIGZpbGw9IiNEOEQ4RDgiLz4KPHN2Zz4=';
        imageObserver.observe(img);
    });
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    createFloatingMemories();
    createFloatingFrames();
    createSparkles();
    typeWriterIntro();
    
    // Configurar event listeners para los filtros
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            filterPhotos(this.dataset.filter);
        });
    });
    
    // Configurar event listeners para el lightbox
    document.addEventListener('keydown', handleKeyPress);
    
    // Cerrar lightbox al hacer clic fuera de la imagen
    document.getElementById('lightbox').addEventListener('click', function(event) {
        if (event.target === this) {
            closeLightbox();
        }
    });
    
    // Configurar carga perezosa
    setupLazyLoading();
    
    // Mensaje de bienvenida
    setTimeout(() => {
        showFloatingMessage('📸 Bienvenida a nuestra galería de recuerdos');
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

// Función para agregar nuevas fotos dinámicamente
function addNewPhoto(photoData) {
    // Crear nuevo elemento de foto
    const newPhotoCard = document.createElement('div');
    newPhotoCard.className = 'photo-card';
    newPhotoCard.dataset.category = photoData.category;
    
    newPhotoCard.innerHTML = `
        <div class="photo-frame">
            <img src="${photoData.imageUrl}" alt="${photoData.title}" class="gallery-photo">
            <div class="photo-overlay">
                <div class="photo-info">
                    <h3>${photoData.title}</h3>
                    <p>${photoData.description}</p>
                    <span class="photo-date">${photoData.date}</span>
                </div>
                <button class="view-btn" onclick="openLightbox(${photoData.id})">👀 Ver</button>
            </div>
        </div>
    `;
    
    // Agregar al grid
    document.querySelector('.gallery-grid').appendChild(newPhotoCard);
    
    // Agregar a los datos
    photosData.push(photoData);
    filteredPhotos.push(photoData);
    
    // Mostrar mensaje
    showFloatingMessage('📸 Nueva foto agregada a la galería');
}

// Ejemplo de cómo usar addNewPhoto:
/*
addNewPhoto({
    id: 9,
    title: "Nuevo Momento",
    description: "Una nueva memoria especial que queremos atesorar",
    date: "Agosto 1, 2024",
    category: "momentos-especiales",
    imageUrl: "assets/images/foto9.jpg"
});
*/