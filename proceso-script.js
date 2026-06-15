// proceso-script.js - Script específico para la página de proceso

document.addEventListener('DOMContentLoaded', function() {
    
    // === ANIMACIÓN DE LÍNEA DE TIEMPO ===
    const timelineSteps = document.querySelectorAll('.timeline-step');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const step = entry.target;
                const stepNumber = parseInt(step.getAttribute('data-step'));
                
                // Animar con delay según el número de paso
                setTimeout(() => {
                    step.classList.add('visible');
                }, stepNumber * 200);
                
                // Animar elementos internos
                const stepContent = step.querySelector('.step-content');
                if (stepContent) {
                    setTimeout(() => {
                        stepContent.style.opacity = '1';
                        stepContent.style.transform = 'translateY(0)';
                    }, stepNumber * 200 + 300);
                }
            }
        });
    }, { threshold: 0.3 });
    
    timelineSteps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateX(-30px)';
        step.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        timelineObserver.observe(step);
    });
    
    // === ANIMACIÓN DE BARRAS DE CALIDAD ===
    const qualityBars = document.querySelectorAll('.quality-bar');
    
    function animateQualityBars() {
        qualityBars.forEach(bar => {
            const percentage = bar.getAttribute('data-percentage');
            const barFill = bar.querySelector('.bar-fill');
            
            // Resetear animación
            barFill.style.width = '0%';
            
            // Animar después de un pequeño delay
            setTimeout(() => {
                barFill.style.width = `${percentage}%`;
            }, 500);
        });
    }
    
    // Animar barras cuando sean visibles
    const qualitySection = document.querySelector('.quality-section');
    
    const qualityObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateQualityBars();
                qualityObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    if (qualitySection) {
        qualityObserver.observe(qualitySection);
    }
    
    // === ANIMACIÓN DE PASOS EN HERO ===
    const animationSteps = document.querySelectorAll('.animation-step');
    
    animationSteps.forEach((step, index) => {
        // Agregar delay escalonado
        setTimeout(() => {
            step.style.opacity = '1';
            step.style.transform = 'translateY(0)';
        }, index * 300);
        
        // Efecto hover con información
        step.addEventListener('mouseenter', function() {
            const stepNumber = Array.from(animationSteps).indexOf(this) + 1;
            const stepNames = ['Selección', 'Corte', 'Deshidratado', 'Mezcla', 'Empacado'];
            
            // Agrandar ligeramente
            this.style.transform = 'scale(1.1)';
            this.style.zIndex = '10';
            
            // Podrías agregar tooltip aquí si quieres
        });
        
        step.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.zIndex = '';
        });
    });
    
    // === EFECTO DE LÍNEA ANIMADA ===
    const animationLine = document.querySelector('.animation-line');
    if (animationLine) {
        // Crear puntos animados a lo largo de la línea
        for (let i = 0; i < 5; i++) {
            const dot = document.createElement('div');
            dot.className = 'line-dot';
            dot.style.position = 'absolute';
            dot.style.width = '8px';
            dot.style.height = '8px';
            dot.style.backgroundColor = 'var(--primary-color)';
            dot.style.borderRadius = '50%';
            dot.style.opacity = '0';
            
            // Posicionar a lo largo de la línea
            const positions = [
                { top: '15%', left: '25%' },
                { top: '35%', left: '80%' },
                { top: '60%', left: '20%' },
                { top: '80%', left: '75%' },
                { top: '55%', left: '52%' }
            ];
            
            if (positions[i]) {
                dot.style.top = positions[i].top;
                dot.style.left = positions[i].left;
            }
            
            // Animación secuencial
            dot.style.animation = `pulse-dot 2s infinite ${i * 0.5}s`;
            animationLine.appendChild(dot);
        }
    }
    
    // === ANIMACIÓN DE ELEMENTOS DE ESTACIÓN DE TRABAJO ===
    const workstationElements = document.querySelectorAll('.fruit-item, .gear, .dehydrator-light');
    
    workstationElements.forEach((el, index) => {
        // Delay escalonado para animación inicial
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // === INTERACTIVIDAD DE LA TABLA DE COMPARACIÓN ===
    const tableRows = document.querySelectorAll('.table-row');
    
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'var(--bg-secondary)';
            this.style.transform = 'translateX(5px)';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
            this.style.transform = '';
        });
    });
    
    // === ANIMACIÓN DE RATIO BAR ===
    const ratioSegments = document.querySelectorAll('.ratio-segment');
    
    const ratioObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                ratioSegments.forEach(segment => {
                    // La animación de width ya está en el CSS con transition
                    segment.style.opacity = '1';
                });
                ratioObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const ratioContainer = document.querySelector('.blend-ratio');
    if (ratioContainer) {
        ratioObserver.observe(ratioContainer);
    }
    
    // === ANIMACIÓN CSS PARA PUNTOS EN LÍNEA ===
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse-dot {
            0%, 100% {
                opacity: 0.3;
                transform: scale(0.8);
            }
            50% {
                opacity: 1;
                transform: scale(1.2);
            }
        }
        
        .line-dot {
            animation: pulse-dot 2s infinite;
        }
    `;
    document.head.appendChild(style);
    
    // === COMPARTIR FUNCIONALIDADES DEL SCRIPT PRINCIPAL ===
    initializeSharedFeatures();
});

// Funciones compartidas con el script principal
function initializeSharedFeatures() {
    // Navegación suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Actualizar enlaces activos
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // Menú hamburguesa (si existe)
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            
            if (window.innerWidth <= 768) {
                if (navMenu.style.display === 'flex') {
                    navMenu.style.position = 'absolute';
                    navMenu.style.top = '70px';
                    navMenu.style.left = '0';
                    navMenu.style.width = '100%';
                    navMenu.style.backgroundColor = 'var(--bg-color)';
                    navMenu.style.flexDirection = 'column';
                    navMenu.style.padding = '20px';
                    navMenu.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                    navMenu.style.gap = '15px';
                }
            }
        });
        
        // Cerrar menú al hacer clic en un enlace (en móviles)
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    navMenu.style.display = 'none';
                }
            });
        });
    }
}