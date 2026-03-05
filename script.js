class FlowerAnimation {
    constructor() {
        this.flowerContainer = document.getElementById('flower-container');
        this.flowers = [];
        this.particles = [];
        this.maxFlowers = 50;
        this.flowerLifetime = 15000; // 15 segundos
        
        this.init();
    }
    
    init() {
        // Crear flores automáticamente cada 2 segundos
        this.autoCreateFlowers();
        
        // Crear partículas de fondo
        this.createBackgroundParticles();
        
        // Event listener para clics - reiniciar la animación
        document.addEventListener('click', (e) => {
            if (this.flowers.length > 0) {
                this.restartFlowerAnimation(this.flowers[0].element);
            } else {
                this.createFlowerAtPosition(0, 0);
            }
        });
        
        // Limpiar flores viejas periódicamente
        setInterval(() => this.cleanupOldFlowers(), 1000);
    }
    
    createFlowerAtPosition(x, y) {
        // Limpiar flores existentes para mostrar solo una
        this.flowers.forEach(flowerData => {
            this.removeFlower(flowerData);
        });
        this.flowers = [];
        
        const flower = document.createElement('div');
        flower.className = 'flower flower-fade-in';
        
        // Crear 5 pétalos hermosos
        for (let i = 0; i < 5; i++) {
            const petal = document.createElement('div');
            petal.className = 'petal';
            petal.style.setProperty('--rotation', (i * 72) + 'deg');
            flower.appendChild(petal);
        }
        
        // Crear centro de la flor
        const center = document.createElement('div');
        center.className = 'center';
        flower.appendChild(center);
        
        // Crear estambres
        for (let i = 0; i < 12; i++) {
            const stamen = document.createElement('div');
            stamen.className = 'stamen';
            stamen.style.setProperty('--rotation', (i * 30) + 'deg');
            flower.appendChild(stamen);
        }
        
        this.flowerContainer.appendChild(flower);
        
        // Guardar referencia de la flor
        const flowerData = {
            element: flower,
            createdAt: Date.now(),
            x: 0,
            y: 0
        };
        
        this.flowers.push(flowerData);
        
        // Añadir efecto de hover
        flower.addEventListener('mouseenter', () => {
            this.createPetalEffect(flower);
        });
        
        // Añadir efecto de clic para reiniciar la animación
        flower.addEventListener('click', (e) => {
            e.stopPropagation();
            this.restartFlowerAnimation(flower);
        });
        
        // Crear efecto de partículas cuando aparece la flor
        this.createFlowerParticles(window.innerWidth / 2, window.innerHeight / 2);
    }
    
    restartFlowerAnimation(flower) {
        // Remover la flor actual
        flower.remove();
        
        // Crear una nueva flor
        setTimeout(() => {
            this.createFlowerAtPosition(0, 0);
        }, 500);
    }
    
    createFlowerBurst(flower) {
        const rect = flower.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Crear múltiples flores pequeñas alrededor
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const angle = (i * 72) * (Math.PI / 180);
                const distance = 80;
                const newX = centerX + Math.cos(angle) * distance;
                const newY = centerY + Math.sin(angle) * distance;
                this.createFlowerAtPosition(newX, newY);
            }, i * 100);
        }
        
        // Efecto de pulso en la flor original
        flower.style.transform = 'scale(1.5)';
        setTimeout(() => {
            flower.style.transform = 'scale(1)';
        }, 200);
    }
    
    createPetalEffect(flower) {
        const rect = flower.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 12; i++) {
            const petal = document.createElement('div');
            petal.style.position = 'absolute';
            petal.style.left = centerX + 'px';
            petal.style.top = centerY + 'px';
            petal.style.width = '8px';
            petal.style.height = '8px';
            petal.style.background = 'radial-gradient(circle, #FFD700, #FFA500)';
            petal.style.borderRadius = '50%';
            petal.style.pointerEvents = 'none';
            petal.style.zIndex = '1000';
            petal.style.boxShadow = '0 0 10px rgba(255, 215, 0, 0.8)';
            
            document.body.appendChild(petal);
            
            const angle = (i * 30) * (Math.PI / 180);
            const distance = 80 + Math.random() * 40;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance;
            
            petal.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1500,
                easing: 'ease-out'
            }).onfinish = () => {
                petal.remove();
            };
        }
    }
    
    createFlowerParticles(x, y) {
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = (x + (Math.random() - 0.5) * 20) + 'px';
            particle.style.top = (y + (Math.random() - 0.5) * 20) + 'px';
            particle.style.animationDelay = Math.random() * 0.5 + 's';
            particle.style.boxShadow = '0 0 6px rgba(255, 215, 0, 0.8)';
            
            this.flowerContainer.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 8000);
        }
    }
    
    createBackgroundParticles() {
        setInterval(() => {
            if (this.particles.length < 20) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * window.innerWidth + 'px';
                particle.style.animationDuration = (5 + Math.random() * 5) + 's';
                
                this.flowerContainer.appendChild(particle);
                this.particles.push(particle);
                
                setTimeout(() => {
                    particle.remove();
                    const index = this.particles.indexOf(particle);
                    if (index > -1) {
                        this.particles.splice(index, 1);
                    }
                }, 10000);
            }
        }, 500);
    }
    
    autoCreateFlowers() {
        // Crear solo una flor al inicio
        setTimeout(() => {
            this.createFlowerAtPosition(0, 0);
        }, 1000);
    }
    
    removeFlower(flowerData) {
        if (flowerData && flowerData.element) {
            flowerData.element.classList.add('flower-fade-out');
            setTimeout(() => {
                if (flowerData.element.parentNode) {
                    flowerData.element.remove();
                }
            }, 2000);
        }
    }
    
    cleanupOldFlowers() {
        const now = Date.now();
        this.flowers = this.flowers.filter(flowerData => {
            if (now - flowerData.createdAt > this.flowerLifetime) {
                this.removeFlower(flowerData);
                return false;
            }
            return true;
        });
    }
}

// Inicializar la animación cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    new FlowerAnimation();
    
    // Mensaje de bienvenida
    setTimeout(() => {
        const welcomeMsg = document.createElement('div');
        welcomeMsg.style.position = 'fixed';
        welcomeMsg.style.top = '50%';
        welcomeMsg.style.left = '50%';
        welcomeMsg.style.transform = 'translate(-50%, -50%)';
        welcomeMsg.style.background = 'rgba(0, 0, 0, 0.8)';
        welcomeMsg.style.color = '#FFD700';
        welcomeMsg.style.border = '2px solid rgba(255, 215, 0, 0.5)';
        welcomeMsg.style.padding = '20px';
        welcomeMsg.style.borderRadius = '15px';
        welcomeMsg.style.fontSize = '1.2rem';
        welcomeMsg.style.fontWeight = 'bold';
        welcomeMsg.style.zIndex = '1000';
        welcomeMsg.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
        welcomeMsg.textContent = '¡Una hermosa flor amarilla para el 21 de septiembre! 🌻';
        
        document.body.appendChild(welcomeMsg);
        
        setTimeout(() => {
            welcomeMsg.style.opacity = '0';
            welcomeMsg.style.transition = 'opacity 1s ease-out';
            setTimeout(() => {
                welcomeMsg.remove();
            }, 1000);
        }, 3000);
    }, 1000);
});

// Efecto de viento ocasional
setInterval(() => {
    const flowers = document.querySelectorAll('.flower');
    flowers.forEach(flower => {
        const windStrength = Math.random() * 20 - 10;
        flower.style.transform = `translateX(${windStrength}px)`;
        
        setTimeout(() => {
            flower.style.transform = 'translateX(0px)';
        }, 2000);
    });
}, 8000);
