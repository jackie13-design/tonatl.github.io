// producto-script.js - Script específico para la página de producto

document.addEventListener('DOMContentLoaded', function() {
    
    // === FILTRO DE INGREDIENTES ===
    const filterButtons = document.querySelectorAll('.filter-btn');
    const ingredientCards = document.querySelectorAll('.ingredient-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Filtrar ingredientes
            ingredientCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
    
    // === ACORDEÓN DE BENEFICIOS ===
    const benefitItems = document.querySelectorAll('.benefit-item');
    
    benefitItems.forEach(item => {
        const header = item.querySelector('.benefit-header');
        
        header.addEventListener('click', function() {
            // Cerrar todos los demás items
            benefitItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Alternar el item clickeado
            item.classList.toggle('active');
        });
    });
    
    // === MODAL DE DETALLES DE INGREDIENTES ===
    const detailButtons = document.querySelectorAll('.ingredient-detail-btn');
    const ingredientModal = document.querySelector('.ingredient-modal-overlay');
    const modalClose = document.querySelector('.ingredient-modal-close');
    const modalContent = document.querySelector('.ingredient-modal-content');
    
    // Datos detallados de cada ingrediente
    const ingredientDetails = {
        chamomile: {
            name: "Flores de Manzanilla",
            description: "La manzanilla es conocida por sus propiedades calmantes y relajantes. Sus flores contienen compuestos que ayudan a reducir la ansiedad y promover un sueño reparador.",
            benefits: [
                "Propiedades calmantes y ansiolíticas naturales",
                "Ayuda a relajar los músculos y aliviar tensiones",
                "Alivia el insomnio y mejora la calidad del sueño",
                "Favorece la digestión y reduce la inflamación intestinal",
                "Efecto suavizante para la piel y mucosas"
            ],
            usage: "Ideal para momentos de estrés, antes de dormir, o después de las comidas para facilitar la digestión."
        },
        lavender: {
            name: "Lavanda",
            description: "La lavanda es famosa por su aroma relajante y sus propiedades para el sistema nervioso. Es un ingrediente clave en aromaterapia para reducir el estrés.",
            benefits: [
                "Actúa como relajante natural del sistema nervioso",
                "Reduce significativamente el estrés y la ansiedad",
                "Mejora la calidad del sueño y combate el insomnio",
                "Tiene potente efecto aromaterapéutico",
                "Ayuda a equilibrar el estado de ánimo naturalmente"
            ],
            usage: "Perfecta para momentos de alta tensión, meditación, o para crear un ambiente relajante en el hogar."
        },
        guava: {
            name: "Guayaba",
            description: "La guayaba es una fruta tropical rica en vitamina C y antioxidantes. Fortalece el sistema inmunológico y proporciona energía natural.",
            benefits: [
                "Refuerza el sistema inmunológico de manera natural",
                "Actúa como antioxidante protegiendo células del estrés oxidativo",
                "Alto contenido de vitamina C (4 veces más que la naranja)",
                "Aporta energía y mejora el estado de ánimo gracias a vitaminas B",
                "Mejora la salud digestiva y regula el tránsito intestinal"
            ],
            usage: "Excelente para reforzar defensas, recuperar energía, y mantener un estado de ánimo positivo."
        },
        apple: {
            name: "Manzana Amarilla",
            description: "La manzana amarilla aporta un sabor dulce natural y tiene propiedades suavemente sedantes. Es rica en pectina, beneficiosa para la digestión.",
            benefits: [
                "Tiene efecto suavemente sedante, ideal para infusiones relajantes",
                "Rica en pectina, que ayuda a la digestión y salud intestinal",
                "Su sabor dulce natural equilibra la mezcla de frutas",
                "Aporta fibra soluble que regula el colesterol",
                "Contiene antioxidantes como quercetina y vitamina C"
            ],
            usage: "Ideal para balancear sabores, mejorar la digestión, y como ingrediente base en mezclas relajantes."
        },
        strawberry: {
            name: "Fresa",
            description: "Las fresas aportan un aroma frutal delicioso y son ricas en antioxidantes. Mejoran la circulación y tienen un efecto sensorial positivo.",
            benefits: [
                "Aporta antioxidantes que combaten el estrés celular",
                "Mejora la circulación sanguínea naturalmente",
                "Ayuda a mantener un sistema nervioso sano",
                "Su aroma frutal tiene efecto sensorial positivo y relajante",
                "Rica en vitamina C, manganeso y folato"
            ],
            usage: "Perfecta para realzar el sabor frutal, mejorar la experiencia sensorial, y aportar antioxidantes."
        },
        cinnamon: {
            name: "Canela",
            description: "La canela estimula la circulación y tiene un aroma cálido y reconfortante. Ayuda a regular el metabolismo y reduce la ansiedad por dulces.",
            benefits: [
                "Estimula la circulación sanguínea y mejora el metabolismo",
                "Su aroma y sabor tienen efectos calmantes y reconfortantes",
                "Ayuda a reducir la ansiedad por alimentos dulces",
                "Tiene propiedades antiinflamatorias y antioxidantes",
                "Ayuda a regular los niveles de azúcar en sangre"
            ],
            usage: "Ideal para infusiones de otoño/invierno, para calmar antojos dulces, y mejorar la circulación."
        },
        stevia: {
            name: "Stevia Natural",
            description: "La stevia es un endulzante natural sin calorías derivado de la planta Stevia rebaudiana. Es una alternativa saludable al azúcar refinado.",
            benefits: [
                "Endulzante natural sin calorías ni carbohidratos",
                "Ayuda a regular los niveles de glucosa en sangre",
                "Tiene propiedades antioxidantes naturales",
                "Puede contribuir a la relajación sin aumentar el azúcar",
                "No afecta los dientes como el azúcar convencional"
            ],
            usage: "Perfecta para endulzar naturalmente sin calorías, ideal para personas con diabetes o en control de peso."
        }
    };
    
    // Abrir modal con detalles del ingrediente
    detailButtons.forEach(button => {
        button.addEventListener('click', function() {
            const ingredient = this.getAttribute('data-ingredient');
            const details = ingredientDetails[ingredient];
            
            if (details) {
                // Crear contenido del modal
                modalContent.innerHTML = `
                    <div class="modal-ingredient-header">
                        <div class="modal-ingredient-icon">
                            <i class="${getIngredientIcon(ingredient)}"></i>
                        </div>
                        <h2 class="modal-ingredient-title">${details.name}</h2>
                    </div>
                    
                    <div class="modal-ingredient-description">
                        <p>${details.description}</p>
                    </div>
                    
                    <div class="modal-ingredient-benefits">
                        <h3>Beneficios Principales:</h3>
                        <ul>
                            ${details.benefits.map(benefit => `<li><i class="fas fa-check"></i> ${benefit}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="modal-ingredient-usage">
                        <h3>Uso Recomendado:</h3>
                        <p>${details.usage}</p>
                    </div>
                `;
                
                // Mostrar modal
                ingredientModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Función para obtener icono según ingrediente
    function getIngredientIcon(ingredient) {
        const icons = {
            chamomile: 'fas fa-spa',
            lavender: 'fas fa-wind',
            guava: 'fas fa-apple-alt',
            apple: 'fas fa-apple-alt',
            strawberry: 'fas fa-strawberry',
            cinnamon: 'fas fa-fire',
            stevia: 'fas fa-leaf'
        };
        return icons[ingredient] || 'fas fa-leaf';
    }
    
    // Cerrar modal
    modalClose.addEventListener('click', function() {
        ingredientModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Cerrar modal al hacer clic fuera
    ingredientModal.addEventListener('click', function(e) {
        if (e.target === ingredientModal) {
            ingredientModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Cerrar modal con tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && ingredientModal.classList.contains('active')) {
            ingredientModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // === ANIMACIÓN DE BARRAS DE BENEFICIOS ===
    const chartBars = document.querySelectorAll('.chart-bar');
    
    function animateBars() {
        chartBars.forEach(bar => {
            const value = bar.getAttribute('data-value');
            const barFill = bar.querySelector('.bar-fill');
            
            // Resetear animación
            barFill.style.width = '0%';
            
            // Animar después de un pequeño delay
            setTimeout(() => {
                barFill.style.width = `${value}%`;
            }, 500);
        });
    }
    
    // Animar barras cuando sean visibles
    const benefitsSection = document.querySelector('.benefits-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateBars();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    if (benefitsSection) {
        observer.observe(benefitsSection);
    }
    
    // === ANIMACIÓN DE INGREDIENTES FLOTANTES ===
    const floatingIngredients = document.querySelectorAll('.ingredient');
    
    floatingIngredients.forEach(ing => {
        // Agregar tooltip
        ing.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.3)';
        });
        
        ing.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // === ANIMACIÓN DE PASOS DE PREPARACIÓN ===
    const steps = document.querySelectorAll('.step');
    
    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.2 });
    
    steps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(20px)';
        step.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        stepObserver.observe(step);
    });
    
    // === COMPARTIR FUNCIONALIDADES DEL SCRIPT PRINCIPAL ===
    // Inicializar funcionalidades compartidas con index.html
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