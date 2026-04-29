// --- DATOS SIMULADOS ---
const VALID_USERNAME = "juanperez";
const VALID_PASSWORD = "1234"; 
const USER_ID = "1012";

// Datos de Mercado 
const marketData = [
    { product: "Plátano Barahonero", price: 850, unit: "Quintal", trend: "down", change: "5%" },
    { product: "Arroz Nacional (Grano Largo)", price: 2800, unit: "Saco (125 lb)", trend: "up", change: "2%" },
    { product: "Yuca (Cosecha fresca)", price: 15, unit: "Libra", trend: "stable", change: "0%" },
    { product: "Cacao (Grano seco)", price: 6200, unit: "Quintal", trend: "up", change: "8%" },
    { product: "Café (Grano Oro)", price: 7500, unit: "Quintal", trend: "up", change: "4%" },
    { product: "Aguacate Hass", price: 60, unit: "Unidad", trend: "down", change: "10%" },
    { product: "Cebolla Roja", price: 35, unit: "Libra", trend: "stable", change: "0%" },
    { product: "Guandul Verde", price: 120, unit: "Medio Galón", trend: "up", change: "7%" },
    { product: "Mango Mingolo", price: 25, unit: "Unidad", trend: "down", change: "3%" },
    { product: "Tabaco (Hoja Seca)", price: 4500, unit: "Lote (100 lb)", trend: "stable", change: "0%" },
    { product: "Auyama (Calabaza)", price: 40, unit: "Libra", trend: "up", change: "1%" },
    { product: "Huevo (Cartones)", price: 280, unit: "Cartón", trend: "stable", change: "0%" },
    { product: "Maíz (Grano Seco)", price: 1400, unit: "Quintal", trend: "up", change: "6%" },
    { product: "Ají Cubano", price: 55, unit: "Libra", trend: "down", change: "2%" },
    { product: "Batata (Cosecha)", price: 30, unit: "Libra", trend: "stable", change: "0%" }
];

// Datos de Insumos y Proveedores
const suppliesData = [
    { name: "Urea (46-0-0)", price: 1850, unit: "Saco (100 lb)", supplier: "Agro Esperanza", category: "fertilizer", location: "Esperanza" },
    { name: "Triple 15 (15-15-15)", price: 1920, unit: "Saco (100 lb)", supplier: "Agro Mao Central", category: "fertilizer", location: "Mao" },
    { name: "Fungicida MANZATE", price: 320, unit: "Litro", supplier: "Distribuidora del Cibao", category: "pesticides", location: "Santiago" },
    { name: "Semilla de Arroz (Ina 9)", price: 2500, unit: "Funda (50 lb)", supplier: "Agro Esperanza", category: "seeds", location: "Esperanza" },
    { name: "Insecticida CIROMEX", price: 410, unit: "Litro", supplier: "Agro Mao Central", category: "pesticides", location: "Mao" },
    { name: "Fosfato Diamónico", price: 2200, unit: "Saco (100 lb)", supplier: "Distribuidora del Cibao", category: "fertilizer", location: "Santiago" },
    { name: "Semilla de Yuca (Estacas)", price: 1500, unit: "Lote (100 estacas)", supplier: "Agro Esperanza", category: "seeds", location: "Esperanza" },
    { name: "Abono Foliar F-GRO", price: 500, unit: "Galón", supplier: "Agro Mao Central", category: "fertilizer", location: "Mao" }
];


const diagnosisResults = {
    'plaga.jpg': {
        name: "Roya del Café (Hemileia vastatrix)",
        description: "Enfermedad fúngica común. Causa manchas amarillas.",
        treatment: "Aplicación de fungicidas cúpricos. Podar ramas afectadas."
    },
    'sano.jpg': {
        name: "Planta saludable",
        description: "¡Felicidades! Planta sin síntomas de plagas.",
        treatment: "Mantener el monitoreo semanal y fertilizante foliar."
    }
};

const notificationData = [
    { type: 'warning', icon: 'fas fa-wind', message: '¡Alerta de Viento Fuerte! Riesgo para cultivos de Plátano en la zona de Esperanza.', time: 'Hace 5 min' },
    { type: 'market', icon: 'fas fa-arrow-up', message: 'El precio del Cacao ha alcanzado un nuevo máximo: RD$6200/Quintal. ¡Es buen momento para vender!', time: 'Hace 2 horas' },
    { type: 'advisory', icon: 'fas fa-microscope', message: 'Su diagnóstico de Yuca está listo. Resultados disponibles en la sección Asesoría.', time: 'Ayer' },
    { type: 'finance', icon: 'fas fa-hand-holding-usd', message: 'Su solicitud de préstamo ha sido revisada por la Cooperativa. Estado: Pendiente de firma.', time: '2 días' },
    { type: 'general', icon: 'fas fa-tractor', message: 'Recordatorio: Próximo taller de Buenas Prácticas Agrícolas en Mao este sábado.', time: '3 días' }
];


// =========================================================
// --- 1. FUNCIONES DE AUTENTICACIÓN (LOGIN/LOGOUT) ---
// =========================================================

function setupLogin() {
    const form = document.getElementById('login-form');
    const message = document.getElementById('login-message');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        message.textContent = '';

        if (username === VALID_USERNAME && password === VALID_PASSWORD) {
            sessionStorage.setItem('loggedIn', 'true');
            sessionStorage.setItem('userId', USER_ID);
            showApp();
        } else {
            message.textContent = 'Usuario o Contraseña incorrectos.';
            message.style.color = 'red';
        }
    });
}

function showApp() {
    const loginContainer = document.getElementById('login-container');
    const mainApp = document.getElementById('main-app');
    
    loginContainer.classList.add('hidden');
    mainApp.classList.remove('hidden');

    document.getElementById('user-id').textContent = sessionStorage.getItem('userId');
    
    loadMarket();
    loadSupplies(); 
    loadNotifications(); 
    setupNavigation();
    setupFinancing();
}

function showLogin() {
    const loginContainer = document.getElementById('login-container');
    const mainApp = document.getElementById('main-app');

    loginContainer.classList.remove('hidden');
    mainApp.classList.add('hidden');
    
    const loginForm = document.getElementById('login-form');
    if (loginForm) loginForm.reset();
    const loginMessage = document.getElementById('login-message');
    if (loginMessage) loginMessage.textContent = '';
}

window.logout = function() {
    sessionStorage.removeItem('loggedIn');
    sessionStorage.removeItem('userId');
    alert('Sesión cerrada con éxito. ¡Vuelve pronto!');
    showLogin();
}

// =========================================================
// --- 2. FUNCIONES DEL DASHBOARD ---
// =========================================================

function loadMarket() {
    const marketGrid = document.querySelector('.market-grid');
    if (!marketGrid) return;
    
    marketGrid.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Conectando con los datos de mercado en tiempo real...</p>';

    setTimeout(() => {
        marketGrid.innerHTML = ''; 
        marketData.forEach(item => {
            const trendClass = item.trend === 'up' ? 'up' : item.trend === 'down' ? 'down' : 'stable';
            const trendIcon = item.trend === 'up' ? '▲' : item.trend === 'down' ? '▼' : '▬';

            const card = document.createElement('div');
            card.classList.add('product-card');
            card.innerHTML = `
                <h3>${item.product}</h3>
                <p class="price">RD$${item.price.toLocaleString('es-DO')}</p>
                <p>${item.unit}</p>
                <p class="trend ${trendClass}">
                    ${trendIcon} ${item.change} (${item.trend.toUpperCase()})
                </p>
            `;
            marketGrid.appendChild(card);
        });
    }, 1500);
}

// --- FUNCIÓN: CARGAR INSUMOS ---
window.loadSupplies = function() {
    const listContainer = document.getElementById('supplies-list');
    if (!listContainer) return;

    const filterElement = document.getElementById('insumo-filter');
    const searchElement = document.getElementById('supplier-search');

    const filter = filterElement ? filterElement.value : 'all';
    const search = searchElement ? searchElement.value.toLowerCase() : '';
    
    const filteredData = suppliesData.filter(item => {
        const matchesCategory = filter === 'all' || item.category === filter;
        const matchesSearch = item.supplier.toLowerCase().includes(search) || item.name.toLowerCase().includes(search);
        return matchesCategory && matchesSearch;
    });

    listContainer.innerHTML = ''; 
    
    if (filteredData.length === 0) {
        listContainer.innerHTML = '<p>No se encontraron insumos que coincidan con los filtros.</p>';
        return;
    }

    filteredData.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('supply-card');
        card.innerHTML = `
            <h3><i class="fas fa-tag"></i> ${item.name}</h3>
            <p class="supply-price">RD$${item.price.toLocaleString('es-DO')} <span>/${item.unit}</span></p>
            <div class="supplier-info">
                <p><i class="fas fa-store"></i> Proveedor: <strong>${item.supplier}</strong></p>
                <p><i class="fas fa-map-marker-alt"></i> Ubicación: ${item.location}</p>
                <button class="action-btn secondary small-btn">Ver contacto</button>
            </div>
        `;
        listContainer.appendChild(card);
    });
}


function loadNotifications() {
    const listContainer = document.getElementById('notifications-list');
    if (!listContainer) return;
    
    listContainer.innerHTML = ''; 

    notificationData.forEach(n => {
        const notification = document.createElement('div');
        notification.classList.add('notification-item');
        notification.classList.add(n.type); 
        
        notification.innerHTML = `
            <div class="notification-icon"><i class="${n.icon}"></i></div>
            <div class="notification-content">
                <p class="notification-message">${n.message}</p>
                <span class="notification-time">${n.time}</span>
            </div>
        `;
        listContainer.appendChild(notification);
    });

    if (notificationData.length === 0) {
        listContainer.innerHTML = '<p>No tienes notificaciones nuevas.</p>';
    }
}


function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section-module');

    const showInitialSection = () => {
        const activeLink = document.querySelector('.nav-link.active');
        if (activeLink) {
            const targetId = activeLink.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                sections.forEach(s => s.classList.add('hidden')); 
                targetSection.classList.remove('hidden');
            }
        }
    };

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            sections.forEach(s => s.classList.add('hidden'));
            navLinks.forEach(l => l.classList.remove('active'));
            const targetId = e.currentTarget.getAttribute('data-target');
            document.getElementById(targetId).classList.remove('hidden');
            e.currentTarget.classList.add('active');
        });
    });

    showInitialSection();
}

window.simulateDiagnosis = function() {
    const fileInput = document.getElementById('image-upload');
    const resultBox = document.getElementById('diagnosis-result');
    
    if (fileInput.files.length === 0) {
        resultBox.innerHTML = '<p style="color:red;">Por favor, selecciona una imagen para analizar.</p>';
        return;
    }

    resultBox.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Subiendo imagen y consultando Modelo IA...</p>';

    const fileName = fileInput.files[0].name.toLowerCase();
    
    setTimeout(() => {
        let result = diagnosisResults['sano.jpg'];
        if (fileName.includes('plaga') || fileName.includes('roya')) {
            result = diagnosisResults['plaga.jpg'];
        }

        resultBox.innerHTML = `
            <div style="text-align:left;">
                <h3>Resultado del Análisis</h3>
                <p><strong>Diagnóstico:</strong> ${result.name}</p>
                <p><strong>Descripción:</strong> ${result.description}</p>
                <p><strong>Recomendación:</strong> ${result.treatment}</p>
                <button class="action-btn" style="margin-top:15px; background-color:#28a745;">
                    <i class="fas fa-file-medical"></i> Contactar a un Técnico
                </button>
            </div>
        `;
    }, 4000);
}

function setupFinancing() {
    const form = document.getElementById('loan-form');
    const statusBox = document.getElementById('loan-status');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const amount = document.getElementById('amount').value;
        const purpose = document.getElementById('purpose').value;

        statusBox.innerHTML = `<p><i class="fas fa-hourglass-half fa-spin"></i> Enviando solicitud a la entidad financiera...</p>`;
        
        await new Promise(r => setTimeout(r, 3000));
        
        const randomNumber = Math.random();
        if (randomNumber > 0.3) {
            statusBox.innerHTML = `<p style="color:green; font-weight:bold;"><i class="fas fa-check-circle"></i> ¡Felicidades! Su solicitud de RD$${Number(amount).toLocaleString('es-DO')} ha sido **PRE-APROBADA**. Nos contactaremos en 24 horas.</p>`;
        } else {
            statusBox.innerHTML = `<p style="color:red; font-weight:bold;"><i class="fas fa-times-circle"></i> Su solicitud requiere más documentación. Contacte a su asesor de AgroConecta.</p>`;
        }
        form.reset();
    });
}

window.simulateListing = function() {
    alert('Simulación: La información de listado se enviaría a una base de datos de compradores.');
}

// =========================================================
// --- 3. INICIALIZACIÓN ---
// =========================================================

document.addEventListener('DOMContentLoaded', function() {
    setupLogin();
    
    if (sessionStorage.getItem('loggedIn') === 'true') {
        showApp();
    } else {
        showLogin();
    }
});