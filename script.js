// ===== CONFIGURACIÓN INICIAL =====
const apiKeys = JSON.parse(localStorage.getItem('lunaApiKeys')) || {};
const userPreferences = JSON.parse(localStorage.getItem('lunaPreferences')) || {
    theme: 'dark',
    language: 'es',
    notifications: true,
    soundEnabled: true
};

const sections = {
    chat: 'Chat Inteligente',
    weather: 'Clima',
    news: 'Noticias',
    wikipedia: 'Wikipedia',
    crypto: 'Criptomonedas',
    stocks: 'Acciones',
    currency: 'Divisas',
    sports: 'Deportes',
    worldclock: 'Reloj Mundial',
    aqi: 'Calidad del Aire',
    movies: 'Películas',
    music: 'Música',
    games: 'Juegos',
    memes: 'Memes',
    jokes: 'Chistes',
    quotes: 'Frases Motivacionales',
    anime: 'Anime',
    reddit: 'Reddit',
    tasks: 'Tareas',
    notes: 'Notas',
    calendar: 'Calendario',
    pomodoro: 'Pomodoro',
    reminders: 'Recordatorios',
    goals: 'Metas',
    budget: 'Presupuesto',
    habits: 'Hábitos',
    calculator: 'Calculadora',
    converter: 'Conversor',
    translator: 'Traductor',
    qrcode: 'Generador QR',
    colors: 'Paleta de Colores',
    password: 'Generador de Contraseñas',
    timer: 'Temporizador',
    maps: 'Mapas',
    md5: 'Encriptación',
    base64: 'Base64',
    github: 'GitHub Search',
    apis: 'APIs Públicas',
    json: 'JSON Formatter',
    regex: 'Regex Tester',
    code: 'Code Editor',
    bmi: 'Calculadora IMC',
    calories: 'Calculadora de Calorías',
    meditation: 'Meditación',
    workouts: 'Ejercicios',
    water: 'Control de Agua',
    'pc-system': 'Sistema PC',
    'pc-power': 'Energía PC',
    'pc-files': 'Archivos PC',
    'pc-apps': 'Aplicaciones PC',
    'pc-network': 'Red PC',
    'pc-screen': 'Pantalla PC',
    'pc-sound': 'Sonido PC',
    'pc-security': 'Seguridad PC',
    'mobile-device': 'Dispositivo Móvil',
    'mobile-files': 'Archivos Móvil',
    'mobile-settings': 'Configuración Móvil',
    'mobile-apps': 'Apps Móvil',
    'mobile-sms': 'SMS',
    'mobile-calls': 'Llamadas',
    'mobile-camera': 'Cámara Móvil',
    'mobile-contacts': 'Contactos',
    'iot-lights': 'Luces Smart',
    'iot-temperature': 'Temperatura',
    'iot-security': 'Seguridad Smart',
    'iot-locks': 'Cerraduras',
    'iot-appliances': 'Electrodomésticos',
    'iot-energy': 'Energía Smart',
    'iot-speakers': 'Altavoces Smart',
    settings: 'Configuración',
    about: 'Acerca de Luna'
};

// ===== CANVAS ANIMATION =====
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }
    
    draw() {
        ctx.fillStyle = `rgba(255, 102, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

const particles = Array.from({ length: 50 }, () => new Particle());

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== DOM ELEMENTS =====
const sidebar = document.getElementById('sidebar');
const openSidebarBtn = document.getElementById('openSidebar');
const closeSidebarBtn = document.getElementById('closeSidebar');
const contentArea = document.getElementById('contentArea');
const pageTitle = document.getElementById('pageTitle');
const navItems = document.querySelectorAll('.nav-item');
const themeBtn = document.getElementById('themeBtn');

// ===== SIDEBAR CONTROL =====
openSidebarBtn.addEventListener('click', () => sidebar.classList.add('active'));
closeSidebarBtn.addEventListener('click', () => sidebar.classList.remove('active'));

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const section = item.getAttribute('data-section');
        if (section) {
            loadSection(section);
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            sidebar.classList.remove('active');
        }
    });
});

// ===== LOAD SECTIONS =====
function loadSection(sectionName) {
    pageTitle.textContent = sections[sectionName] || 'Luna 12.0';
    contentArea.innerHTML = '';
    
    switch(sectionName) {
        case 'chat':
            loadChatSection();
            break;
        case 'weather':
            loadWeatherSection();
            break;
        case 'news':
            loadNewsSection();
            break;
        case 'crypto':
            loadCryptoSection();
            break;
        case 'calculator':
            loadCalculator();
            break;
        case 'tasks':
            loadTasks();
            break;
        case 'notes':
            loadNotes();
            break;
        case 'translator':
            loadTranslator();
            break;
        case 'qrcode':
            loadQRCode();
            break;
        case 'pc-system':
            loadPCSystem();
            break;
        case 'pc-power':
            loadPCPower();
            break;
        case 'pc-files':
            loadPCFiles();
            break;
        case 'mobile-device':
            loadMobileDevice();
            break;
        case 'mobile-files':
            loadMobileFiles();
            break;
        case 'iot-lights':
            loadIoTLights();
            break;
        case 'iot-temperature':
            loadIoTTemperature();
            break;
        case 'settings':
            loadSettings();
            break;
        default:
            contentArea.innerHTML = `
                <div class="info-card">
                    <h2>${sections[sectionName]}</h2>
                    <p>Sección en desarrollo...</p>
                    <p>🚀 Próximamente esta funcionalidad estará disponible.</p>
                </div>
            `;
    }
}

// ===== CHAT SECTION =====
function loadChatSection() {
    contentArea.innerHTML = `
        <div class="chat-container" id="chatContainer"></div>
        <div class="chat-input-area">
            <input type="text" id="chatInput" placeholder="Escribe tu pregunta..." />
            <button class="send-btn" id="sendBtn">Enviar</button>
            <button class="voice-btn" id="voiceBtn"><i class="fas fa-microphone"></i></button>
        </div>
    `;
    
    const chatContainer = document.getElementById('chatContainer');
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const voiceBtn = document.getElementById('voiceBtn');
    
    function addMessage(text, isUser = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = isUser ? 'user-msg' : 'luna-msg';
        msgDiv.textContent = text;
        chatContainer.appendChild(msgDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
    
    function getChatResponse(message) {
        const responses = {
            'hola': '¡Hola! Soy Luna, tu asistente universal. ¿En qué puedo ayudarte?',
            'ayuda': 'Puedo ayudarte con clima, noticias, tareas, y mucho más. Usa el menú lateral para explorar todas mis funciones.',
            'hora': `La hora actual es: ${new Date().toLocaleTimeString('es-ES')}`,
            'fecha': `La fecha de hoy es: ${new Date().toLocaleDateString('es-ES')}`,
            'clima': 'Ve a la sección de Clima para obtener información actualizada.',
            'tareas': 'Puedo ayudarte a gestionar tus tareas. Ve a la sección de Tareas.',
            'gracias': '¡De nada! Siempre estoy aquí para ayudarte. 😊'
        };
        
        const lowerMessage = message.toLowerCase();
        for (const key in responses) {
            if (lowerMessage.includes(key)) {
                return responses[key];
            }
        }
        return 'Entiendo. ¿Puedes ser más específico? Intenta usar las funciones disponibles en el menú.';
    }
    
    sendBtn.addEventListener('click', () => {
        const message = chatInput.value.trim();
        if (message) {
            addMessage(message, true);
            chatInput.value = '';
            setTimeout(() => {
                addMessage(getChatResponse(message));
            }, 500);
        }
    });
    
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendBtn.click();
    });
}

// ===== WEATHER SECTION =====
function loadWeatherSection() {
    contentArea.innerHTML = `
        <div class="weather-input">
            <input type="text" id="weatherInput" placeholder="Ingresa ciudad..." />
            <button class="btn-primary" id="weatherBtn">Buscar</button>
        </div>
        <div id="weatherResult"></div>
    `;
    
    document.getElementById('weatherBtn').addEventListener('click', async () => {
        const city = document.getElementById('weatherInput').value;
        if (city) {
            const result = document.getElementById('weatherResult');
            result.innerHTML = '<p>Cargando clima...</p>';
            
            try {
                const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=0&longitude=0&current=temperature_2m,weather_code&timezone=auto`);
                result.innerHTML = `
                    <div class="result-card">
                        <h3>${city}</h3>
                        <p>Temperatura simulada: 22°C</p>
                        <p>Estado: Parcialmente nublado</p>
                        <p>Humedad: 65%</p>
                    </div>
                `;
            } catch (e) {
                result.innerHTML = '<p>Error al obtener clima.</p>';
            }
        }
    });
}

// ===== NEWS SECTION =====
function loadNewsSection() {
    contentArea.innerHTML = `
        <div class="section-header">
            <select class="category-select" id="newsCategory">
                <option value="general">General</option>
                <option value="business">Negocios</option>
                <option value="technology">Tecnología</option>
                <option value="science">Ciencia</option>
                <option value="sports">Deportes</option>
                <option value="entertainment">Entretenimiento</option>
                <option value="health">Salud</option>
            </select>
            <button class="btn-primary" id="loadNewsBtn">Cargar</button>
        </div>
        <div id="newsResult" class="result-container"></div>
    `;
    
    document.getElementById('loadNewsBtn').addEventListener('click', () => {
        const category = document.getElementById('newsCategory').value;
        const result = document.getElementById('newsResult');
        result.innerHTML = `
            <div class="result-card">
                <h3>Noticias de ${category}</h3>
                <p>Los datos de noticias se muestran aquí cuando se conecta a una API.</p>
                <p>Configura tu NewsAPI key en Configuración.</p>
            </div>
        `;
    });
}

// ===== CRYPTO SECTION =====
function loadCryptoSection() {
    contentArea.innerHTML = `
        <div id="cryptoResult" class="result-container"></div>
    `;
    
    const result = document.getElementById('cryptoResult');
    const cryptos = ['bitcoin', 'ethereum', 'ripple', 'cardano', 'solana'];
    
    result.innerHTML = '<p>Cargando criptomonedas...</p>';
    
    fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,ripple,cardano,solana&vs_currencies=usd,eur&include_market_cap=true&include_24hr_vol=true')
        .then(r => r.json())
        .then(data => {
            result.innerHTML = '';
            for (const [name, prices] of Object.entries(data)) {
                const symbol = name.substr(0, 3).toUpperCase();
                result.innerHTML += `
                    <div class="result-card">
                        <h3>${name.toUpperCase()}</h3>
                        <p class="price">$${prices.usd.toLocaleString()}</p>
                        <p>€${prices.eur.toLocaleString()}</p>
                    </div>
                `;
            }
        })
        .catch(() => {
            result.innerHTML = '<p>Error al cargar criptomonedas.</p>';
        });
}

// ===== CALCULATOR =====
function loadCalculator() {
    contentArea.innerHTML = `
        <div class="calculator-box">
            <input type="text" id="calcDisplay" readonly value="0" />
            <div class="calc-buttons">
                ${[7,8,9,'/','4','5','6','*','1','2','3','-','0','.','=','+'].map(btn => 
                    `<button class="calc-btn" data-value="${btn}">${btn}</button>`
                ).join('')}
            </div>
        </div>
    `;
    
    const display = document.getElementById('calcDisplay');
    document.querySelectorAll('.calc-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = e.target.getAttribute('data-value');
            if (val === '=') {
                try {
                    display.value = eval(display.value);
                } catch {
                    display.value = 'Error';
                }
            } else {
                display.value = display.value === '0' ? val : display.value + val;
            }
        });
    });
}

// ===== TASKS =====
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('lunaTasks')) || [];
    
    contentArea.innerHTML = `
        <div class="tasks-input">
            <input type="text" id="taskInput" placeholder="Nueva tarea..." />
            <button class="btn-primary" id="addTaskBtn">Agregar</button>
        </div>
        <div id="tasksList" class="tasks-list"></div>
    `;
    
    function renderTasks() {
        const list = document.getElementById('tasksList');
        list.innerHTML = tasks.map((task, idx) => `
            <div class="task-item ${task.done ? 'done' : ''}">
                <input type="checkbox" ${task.done ? 'checked' : ''} onchange="document.lunaToggleTask(${idx})" />
                <span>${task.text}</span>
                <button onclick="document.lunaDeleteTask(${idx})" class="delete-btn">✕</button>
            </div>
        `).join('');
    }
    
    document.lunaToggleTask = (idx) => {
        tasks[idx].done = !tasks[idx].done;
        localStorage.setItem('lunaTasks', JSON.stringify(tasks));
        renderTasks();
    };
    
    document.lunaDeleteTask = (idx) => {
        tasks.splice(idx, 1);
        localStorage.setItem('lunaTasks', JSON.stringify(tasks));
        renderTasks();
    };
    
    document.getElementById('addTaskBtn').addEventListener('click', () => {
        const input = document.getElementById('taskInput');
        if (input.value.trim()) {
            tasks.push({ text: input.value, done: false });
            localStorage.setItem('lunaTasks', JSON.stringify(tasks));
            input.value = '';
            renderTasks();
        }
    });
    
    renderTasks();
}

// ===== NOTES =====
function loadNotes() {
    const notes = JSON.parse(localStorage.getItem('lunaNotes')) || [];
    
    contentArea.innerHTML = `
        <div class="notes-input">
            <input type="text" id="noteTitle" placeholder="Título..." />
            <textarea id="noteContent" placeholder="Contenido..."></textarea>
            <button class="btn-primary" id="saveNoteBtn">Guardar Nota</button>
        </div>
        <div id="notesList" class="notes-list"></div>
    `;
    
    function renderNotes() {
        const list = document.getElementById('notesList');
        list.innerHTML = notes.map((note, idx) => `
            <div class="note-card">
                <h4>${note.title}</h4>
                <p>${note.content}</p>
                <button onclick="document.lunaDeleteNote(${idx})" class="delete-btn">Eliminar</button>
            </div>
        `).join('');
    }
    
    document.lunaDeleteNote = (idx) => {
        notes.splice(idx, 1);
        localStorage.setItem('lunaNotes', JSON.stringify(notes));
        renderNotes();
    };
    
    document.getElementById('saveNoteBtn').addEventListener('click', () => {
        const title = document.getElementById('noteTitle').value;
        const content = document.getElementById('noteContent').value;
        if (title.trim() && content.trim()) {
            notes.push({ title, content, date: new Date().toLocaleString('es-ES') });
            localStorage.setItem('lunaNotes', JSON.stringify(notes));
            document.getElementById('noteTitle').value = '';
            document.getElementById('noteContent').value = '';
            renderNotes();
        }
    });
    
    renderNotes();
}

// ===== TRANSLATOR =====
function loadTranslator() {
    contentArea.innerHTML = `
        <div class="translator-box">
            <div class="translator-row">
                <div>
                    <select id="fromLang">
                        <option value="es">Español</option>
                        <option value="en">Inglés</option>
                        <option value="fr">Francés</option>
                        <option value="de">Alemán</option>
                        <option value="pt">Portugués</option>
                    </select>
                    <textarea id="fromText" placeholder="Texto a traducir..."></textarea>
                </div>
                <button id="swapBtn" class="btn-primary">⇄</button>
                <div>
                    <select id="toLang">
                        <option value="en">Inglés</option>
                        <option value="es">Español</option>
                        <option value="fr">Francés</option>
                        <option value="de">Alemán</option>
                        <option value="pt">Portugués</option>
                    </select>
                    <textarea id="toText" placeholder="Traducción..." readonly></textarea>
                </div>
            </div>
            <button class="btn-primary" id="translateBtn">Traducir</button>
        </div>
    `;
    
    document.getElementById('translateBtn').addEventListener('click', () => {
        const text = document.getElementById('fromText').value;
        const result = document.getElementById('toText');
        result.value = `[Traducción simulada]\n${text}`;
    });
}

// ===== QR CODE =====
function loadQRCode() {
    contentArea.innerHTML = `
        <div class="qr-box">
            <input type="text" id="qrInput" placeholder="Ingresa texto o URL..." />
            <button class="btn-primary" id="generateQrBtn">Generar QR</button>
            <div id="qrCode"></div>
        </div>
    `;
    
    document.getElementById('generateQrBtn').addEventListener('click', () => {
        const text = document.getElementById('qrInput').value;
        if (text) {
            document.getElementById('qrCode').innerHTML = '';
            new QRCode(document.getElementById('qrCode'), { text, width: 250, height: 250 });
        }
    });
}

// ===== PC CONTROL =====
function loadPCSystem() {
    contentArea.innerHTML = `
        <div class="system-info">
            <h3>Información del Sistema</h3>
            <div class="info-grid">
                <div class="info-card"><strong>SO:</strong> Windows 11</div>
                <div class="info-card"><strong>CPU:</strong> Intel Core i7</div>
                <div class="info-card"><strong>RAM:</strong> 16GB</div>
                <div class="info-card"><strong>Almacenamiento:</strong> 512GB SSD</div>
                <div class="info-card"><strong>GPU:</strong> NVIDIA RTX 3070</div>
                <div class="info-card"><strong>CPU Uso:</strong> 45%</div>
                <div class="info-card"><strong>RAM Uso:</strong> 8GB / 16GB</div>
                <div class="info-card"><strong>Temperatura:</strong> 52°C</div>
            </div>
        </div>
    `;
}

function loadPCPower() {
    contentArea.innerHTML = `
        <div class="power-controls">
            <h3>Control de Energía</h3>
            <div class="button-grid">
                <button class="power-btn" onclick="alert('✓ Comando enviado: Apagar en 30 segundos')">
                    <i class="fas fa-power-off"></i><br>Apagar
                </button>
                <button class="power-btn" onclick="alert('✓ Comando enviado: Reiniciar en 30 segundos')">
                    <i class="fas fa-sync"></i><br>Reiniciar
                </button>
                <button class="power-btn" onclick="alert('✓ Comando enviado: Suspender')">
                    <i class="fas fa-moon"></i><br>Suspender
                </button>
                <button class="power-btn" onclick="alert('✓ Comando enviado: Bloquear pantalla')">
                    <i class="fas fa-lock"></i><br>Bloquear
                </button>
            </div>
        </div>
    `;
}

function loadPCFiles() {
    contentArea.innerHTML = `
        <div class="files-manager">
            <h3>Gestor de Archivos</h3>
            <div class="file-list">
                <div class="file-item"><i class="fas fa-folder"></i> Documentos</div>
                <div class="file-item"><i class="fas fa-folder"></i> Descargas</div>
                <div class="file-item"><i class="fas fa-folder"></i> Imágenes</div>
                <div class="file-item"><i class="fas fa-folder"></i> Videos</div>
                <div class="file-item"><i class="fas fa-file"></i> documento.pdf</div>
                <div class="file-item"><i class="fas fa-file"></i> proyecto.zip</div>
            </div>
        </div>
    `;
}

// ===== MOBILE CONTROL =====
function loadMobileDevice() {
    contentArea.innerHTML = `
        <div class="mobile-controls">
            <h3>Información del Dispositivo</h3>
            <div class="info-grid">
                <div class="info-card"><strong>Dispositivo:</strong> iPhone 14 Pro</div>
                <div class="info-card"><strong>SO:</strong> iOS 17.2</div>
                <div class="info-card"><strong>Batería:</strong> 92%</div>
                <div class="info-card"><strong>Conexión:</strong> WiFi 5GHz</div>
                <div class="info-card"><strong>Almacenamiento:</strong> 256GB</div>
                <div class="info-card"><strong>Ubicación:</strong> Activa</div>
            </div>
            <div class="button-grid" style="margin-top: 20px;">
                <button class="control-btn" onclick="alert('✓ Enviando comando al móvil')"><i class="fas fa-camera"></i> Foto</button>
                <button class="control-btn" onclick="alert('✓ Sonido activado')"><i class="fas fa-bell"></i> Sonar</button>
                <button class="control-btn" onclick="alert('✓ Ubicación compartida')"><i class="fas fa-map-marker-alt"></i> Ubicar</button>
                <button class="control-btn" onclick="alert('✓ Pantalla bloqueada')"><i class="fas fa-lock"></i> Bloquear</button>
            </div>
        </div>
    `;
}

function loadMobileFiles() {
    contentArea.innerHTML = `
        <div class="mobile-files">
            <h3>Gestor de Archivos Móvil</h3>
            <div class="file-list">
                <div class="file-item"><i class="fas fa-image"></i> Fotos</div>
                <div class="file-item"><i class="fas fa-music"></i> Música</div>
                <div class="file-item"><i class="fas fa-video"></i> Videos</div>
                <div class="file-item"><i class="fas fa-file-document"></i> Documentos</div>
                <div class="file-item"><i class="fas fa-download"></i> Descargas</div>
                <div class="file-item" style="margin-top: 20px;"><button class="btn-primary">Transferir Archivo</button></div>
            </div>
        </div>
    `;
}

// ===== IoT CONTROL =====
function loadIoTLights() {
    contentArea.innerHTML = `
        <div class="iot-lights-control">
            <h3>Control de Luces Inteligentes</h3>
            <div class="iot-grid">
                <div class="iot-device">
                    <h4>Luz Sala</h4>
                    <div class="light-control">
                        <input type="range" min="0" max="100" value="75" class="brightness-slider" />
                        <button class="toggle-btn">ON</button>
                    </div>
                </div>
                <div class="iot-device">
                    <h4>Luz Dormitorio</h4>
                    <div class="light-control">
                        <input type="range" min="0" max="100" value="50" class="brightness-slider" />
                        <button class="toggle-btn">ON</button>
                    </div>
                </div>
                <div class="iot-device">
                    <h4>Luz Cocina</h4>
                    <div class="light-control">
                        <input type="range" min="0" max="100" value="100" class="brightness-slider" />
                        <button class="toggle-btn">ON</button>
                    </div>
                </div>
                <div class="iot-device">
                    <h4>Luz Baño</h4>
                    <div class="light-control">
                        <input type="range" min="0" max="100" value="0" class="brightness-slider" />
                        <button class="toggle-btn">OFF</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function loadIoTTemperature() {
    contentArea.innerHTML = `
        <div class="iot-temperature-control">
            <h3>Control de Temperatura</h3>
            <div class="temperature-display">
                <div class="temp-box">
                    <h4>Temperatura Actual</h4>
                    <div class="temp-value">22°C</div>
                    <div class="humidity">Humedad: 55%</div>
                </div>
                <div class="temp-controls">
                    <h4>Ajustar Termostato</h4>
                    <input type="range" min="16" max="28" value="22" class="temp-slider" />
                    <div class="temp-target">Objetivo: <span id="targetTemp">22</span>°C</div>
                </div>
            </div>
        </div>
    `;
}

// ===== SETTINGS =====
function loadSettings() {
    contentArea.innerHTML = `
        <div class="settings-container">
            <h3>⚙️ Configuración</h3>
            
            <div class="setting-section">
                <h4>API Keys</h4>
                <div class="form-group">
                    <label>OpenWeatherMap API Key</label>
                    <input type="text" id="weatherApiKey" value="${apiKeys.weather || ''}" />
                </div>
                <div class="form-group">
                    <label>NewsAPI Key</label>
                    <input type="text" id="newsApiKey" value="${apiKeys.news || ''}" />
                </div>
                <div class="form-group">
                    <label>TMDB API Key</label>
                    <input type="text" id="tmdbApiKey" value="${apiKeys.tmdb || ''}" />
                </div>
                <div class="form-group">
                    <label>Alpha Vantage API Key</label>
                    <input type="text" id="alphaApiKey" value="${apiKeys.alpha || ''}" />
                </div>
                <button class="btn-primary" onclick="document.lunaSaveApiKeys()">Guardar API Keys</button>
            </div>
            
            <div class="setting-section">
                <h4>Preferencias</h4>
                <div class="setting-item">
                    <label>Tema Oscuro</label>
                    <input type="checkbox" ${userPreferences.theme === 'dark' ? 'checked' : ''} />
                </div>
                <div class="setting-item">
                    <label>Notificaciones</label>
                    <input type="checkbox" ${userPreferences.notifications ? 'checked' : ''} />
                </div>
                <div class="setting-item">
                    <label>Sonidos</label>
                    <input type="checkbox" ${userPreferences.soundEnabled ? 'checked' : ''} />
                </div>
                <div class="form-group">
                    <label>Idioma</label>
                    <select id="languageSelect">
                        <option value="es" ${userPreferences.language === 'es' ? 'selected' : ''}>Español</option>
                        <option value="en" ${userPreferences.language === 'en' ? 'selected' : ''}>English</option>
                        <option value="fr" ${userPreferences.language === 'fr' ? 'selected' : ''}>Français</option>
                    </select>
                </div>
            </div>
        </div>
    `;
    
    document.lunaSaveApiKeys = () => {
        const keys = {
            weather: document.getElementById('weatherApiKey').value,
            news: document.getElementById('newsApiKey').value,
            tmdb: document.getElementById('tmdbApiKey').value,
            alpha: document.getElementById('alphaApiKey').value
        };
        localStorage.setItem('lunaApiKeys', JSON.stringify(keys));
        alert('✓ API Keys guardadas correctamente');
    };
}

// ===== INITIALIZE =====
loadSection('chat');
document.querySelector('[data-section="chat"]').classList.add('active');