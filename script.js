// ====== Banco de preguntas (20 por tema) ======
const BANK = {
  "Cuenta/Menciona (categorías)": [
    "Menciona 5 animales del mar.",
    "Menciona 4 mamíferos.",
    "Menciona 6 aves.",
    "Menciona 5 insectos.",
    "Menciona 3 reptiles.",
    "Menciona 5 animales nocturnos.",
    "Menciona 4 animales de granja.",
    "Menciona 5 animales del bosque.",
    "Menciona 6 frutas.",
    "Menciona 5 vegetales.",
    "Menciona 5 instrumentos musicales.",
    "Menciona 4 figuras geométricas y descríbelas.",
    "Menciona 5 verbos en infinitivo.",
    "Menciona 5 palabras con la letra R.",
    "Menciona 5 municipios de Puerto Rico con playa.",
    "Menciona 5 municipios de Puerto Rico que empiecen con vocal.",
    "Menciona 3 ríos o lagos de Puerto Rico.",
    "Menciona 5 deportes.",
    "Menciona 5 profesiones.",
    "Menciona 5 objetos que lleves en una mochila."
  ],
  "Retos sanos (acción en clase)": [
    "Canta el coro de una canción infantil (opcional en grupo).",
    "Haz silencio absoluto por 2 turnos seguidos.",
    "Imita el sonido de 3 animales.",
    "Di el abecedario al revés hasta la letra M.",
    "Haz 10 segundos de estatua sin moverte.",
    "Di un trabalenguas despacio y luego un poco más rápido.",
    "Dibuja en el aire una estrella con tu dedo.",
    "Aplaude un ritmo corto y que otro lo repita.",
    "Cuenta 1 anécdota positiva en 20 segundos.",
    "Di 5 palabras que rimen con 'sol'.",
    "Haz una mueca graciosa (apta para clase).",
    "Di 3 cualidades positivas de un compañero (sin repetir nombres).",
    "Imita caminar en la luna por 5 pasos.",
    "Di 3 reglas de buena convivencia en el aula.",
    "Inventa un saludo corto para el equipo.",
    "Respira profundo 3 veces y describe cómo te sientes.",
    "Di 3 hábitos saludables.",
    "Menciona 3 cosas por las que estás agradecido hoy.",
    "Cuenta hasta 15 usando solo números impares.",
    "Di 5 palabras en inglés relacionadas a la escuela."
  ],
  "Puerto Rico – Conocimientos básicos": [
    "¿Cuáles son los colores de la bandera de Puerto Rico?",
    "Menciona 5 pueblos costeros de Puerto Rico.",
    "Nombra 3 platos típicos de Puerto Rico.",
    "Menciona 3 músicos o cantantes famosos de PR.",
    "¿Qué significa para ti El Morro?",
    "Nombra 3 festividades tradicionales de PR.",
    "¿Cuál es el bosque tropical famoso en PR?",
    "Menciona 3 deportes populares en PR.",
    "Nombra 4 ríos o cuerpos de agua en PR.",
    "Menciona 3 palabras del hablar boricua (jerga).",
    "Menciona 5 pueblos que empiecen con la letra ‘A’, ‘C’ o ‘S’.",
    "Di 3 inventos o aportes de boricuas al mundo.",
    "Nombra 3 lugares turísticos que te gustaría visitar.",
    "Menciona 3 animales que vivan en PR.",
    "Nombra 3 héroes o figuras históricas de PR.",
    "Menciona 3 juegos tradicionales boricuas.",
    "Di 3 palabras en taíno que conozcas.",
    "Menciona 3 islas o cayos alrededor de PR.",
    "Di 3 municipios de la montaña.",
    "Menciona 3 comidas típicas de Navidad en PR."
  ],
  "¿Qué harías si…? (situaciones)": [
    "¿Qué harías si encuentras una cartera con dinero?",
    "¿Qué harías si pudieras volar por 10 minutos?",
    "¿Qué harías si fueras director de la escuela un día?",
    "¿Qué harías si te teletransportas a otra ciudad?",
    "¿Qué harías si un amigo está triste?",
    "¿Qué harías si pudieras hablar con animales?",
    "¿Qué harías si no hubiera internet por una semana?",
    "¿Qué harías si ganas un premio sorpresa?",
    "¿Qué harías si pudieras retroceder 1 hora?",
    "¿Qué harías si te quedas solo en una isla?",
    "¿Qué harías si pudieras ser invisible?",
    "¿Qué harías si conoces a tu deportista favorito?",
    "¿Qué harías si llueve helado por un día?",
    "¿Qué harías si un extraterrestre te visita?",
    "¿Qué harías si tuvieras que resolver un misterio?",
    "¿Qué harías si tuvieras 100 dólares hoy?",
    "¿Qué harías si pudieras cambiar una regla?",
    "¿Qué harías si todo lo que dibujas cobra vida?",
    "¿Qué harías si te invitan a un concurso de talento?",
    "¿Qué harías si encuentras un perrito perdido?"
  ],
  "Reto Refrán (completa la otra mitad)": [
    "A mal tiempo… (____)",
    "Camarón que se duerme… (____)",
    "En boca cerrada… (____)",
    "Más vale pájaro en mano… (____)",
    "El que mucho abarca… (____)",
    "No hay mal… (____)",
    "Dime con quién andas… (____)",
    "Perro que ladra… (____)",
    "A caballo regalado… (____)",
    "Al que madruga… (____)",
    "De tal palo… (____)",
    "El que no oye consejo… (____)",
    "Cría fama… (____)",
    "Más vale tarde… (____)",
    "No por mucho madrugar… (____)",
    "Ojos que no ven… (____)",
    "Quien mucho se ausenta… (____)",
    "Árbol que nace torcido… (____)",
    "Barriga llena… (____)",
    "Haz bien… (____)"
  ]
};

const topics = Object.keys(BANK);

// ====== UI Elements ======
const topicSelect = document.getElementById('topicSelect');
const spinBtn = document.getElementById('spinBtn');
const randomTopicBtn = document.getElementById('randomTopicBtn');
const questionModal = document.getElementById('questionModal');
const modalQuestion = document.getElementById('modalQuestion');
const modalTopic = document.getElementById('modalTopic');
const closeModal = document.getElementById('closeModal');

topics.forEach(t=>{
  const opt=document.createElement('option');
  opt.value=t; opt.textContent=t; topicSelect.appendChild(opt);
});
topicSelect.value = topics[0];

// ====== Ruleta (Canvas) ======
const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;
const R = Math.min(W,H)/2 - 16; // radio
const center = {x: W/2, y: H/2};
const SEGMENTS = 12;
let angle = 0;

function drawWheel(){
  ctx.clearRect(0,0,W,H);
  const g = ctx.createRadialGradient(center.x, center.y, 20, center.x, center.y, R+40);
  g.addColorStop(0, '#1a2045'); g.addColorStop(1, '#0c1125');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(center.x, center.y, R+14, 0, Math.PI*2); ctx.fill();

  const step = (Math.PI*2)/SEGMENTS;
  for(let i=0;i<SEGMENTS;i++){
    const start = angle + i*step; const end = start + step;
    const hue = 260 + (i*20);
    const grad = ctx.createLinearGradient(center.x, center.y, center.x+Math.cos(start)*R, center.y+Math.sin(start)*R);
    grad.addColorStop(0, `hsla(${hue}, 80%, 62%, 1)`);
    grad.addColorStop(1, `hsla(${hue+10}, 90%, 45%, 1)`);
    ctx.fillStyle = grad; ctx.beginPath(); ctx.moveTo(center.x, center.y); ctx.arc(center.x, center.y, R, start, end); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(center.x, center.y, R, start, end); ctx.stroke();
    const mid = (start+end)/2; const rx = center.x + Math.cos(mid)*(R*0.72); const ry = center.y + Math.sin(mid)*(R*0.72);
    ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.font = 'bold 28px Arial'; ctx.textAlign = 'center'; ctx.textBaseline='middle'; ctx.fillText('?', rx, ry);
  }
  ctx.beginPath(); ctx.arc(center.x, center.y, 78, 0, Math.PI*2);
  const g2 = ctx.createRadialGradient(center.x, center.y, 10, center.x, center.y, 78);
  g2.addColorStop(0, 'rgba(124,92,255,1)'); g2.addColorStop(1, 'rgba(0,229,255,1)');
  ctx.fillStyle = g2; ctx.fill();
  ctx.fillStyle = '#0b1020'; ctx.font = 'bold 20px Arial'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('¡Gira!', center.x, center.y);
}
drawWheel();

// ====== Giro ======
let spinning = false;
function spin(){
  if(spinning) return; spinning = true;
  const turns = 5 + Math.random()*3;
  const target = angle + turns * Math.PI*2 + (Math.random()*Math.PI*2);
  const start = angle; const duration = 2600 + Math.random()*800;
  const t0 = performance.now();
  function animate(t){
    const p = Math.min(1, (t - t0)/duration);
    const eased = 1 - Math.pow(1 - p, 4);
    angle = start + (target - start) * eased;
    drawWheel();
    if(p<1){ requestAnimationFrame(animate); }
    else { spinning = false; revealQuestion(); confettiBurst(); }
  }
  requestAnimationFrame(animate);
}

// ====== Mostrar pregunta ======
function revealQuestion(){
  const topic = topicSelect.value;
  const list = BANK[topic];
  const q = list[Math.floor(Math.random()*list.length)];
  modalTopic.textContent = topic;
  modalQuestion.textContent = q;
  questionModal.style.display = 'flex';
}

// Eventos UI
spinBtn.addEventListener('click', spin);
randomTopicBtn.addEventListener('click', ()=>{
  const idx = Math.floor(Math.random()*topics.length);
  topicSelect.value = topics[idx];
});
closeModal.addEventListener('click', ()=> questionModal.style.display='none');
questionModal.addEventListener('click', (e)=>{ if(e.target===questionModal) questionModal.style.display='none'; });
document.addEventListener('keydown', (e)=>{
  if(e.code==='Space'){ e.preventDefault(); spin(); }
  if(e.code==='Escape'){ questionModal.style.display='none'; }
});

// ====== Confeti ======
const confettiCanvas = document.createElement('canvas');
confettiCanvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999';
document.body.appendChild(confettiCanvas);
const cctx = confettiCanvas.getContext('2d');
function resize(){ confettiCanvas.width = innerWidth; confettiCanvas.height = innerHeight; }
addEventListener('resize', resize); resize();
let particles = [];
function confettiBurst(){
  const colors = ['#7c5cff','#00e5ff','#36d399','#fbbf24','#ef4444','#e879f9','#60a5fa'];
  const N = 150;
  for(let i=0;i<N;i++){
    particles.push({ x: innerWidth/2, y: innerHeight*0.18, vx: (Math.random()*2-1)*6, vy: -Math.random()*8 - 2, g: 0.18 + Math.random()*0.12, r: 2 + Math.random()*3, color: colors[(Math.random()*colors.length)|0], life: 80 + Math.random()*60, rot: Math.random()*Math.PI, vr: (Math.random()*2-1)*0.2 });
  }
}
function tick(){
  cctx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
  particles.forEach(p=>{ p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 1; cctx.save(); cctx.translate(p.x,p.y); cctx.rotate(p.rot); cctx.fillStyle = p.color; cctx.globalAlpha = Math.max(0, Math.min(1, p.life/80)); cctx.fillRect(-p.r, -p.r, p.r*2, p.r*2); cctx.restore(); });
  particles = particles.filter(p=> p.life>0 && p.y<innerHeight+40);
  requestAnimationFrame(tick);
}
tick();

// ====== PWA: Registrar Service Worker & botón instalar ======
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{
    navigator.serviceWorker.register('./sw.js');
  });
}
let deferredPrompt = null;
const installBtn = document.getElementById('installBtn');
installBtn.style.opacity = .6;
window.addEventListener('beforeinstallprompt', (e)=>{
  e.preventDefault();
  deferredPrompt = e;
  installBtn.style.opacity = 1;
});
installBtn.addEventListener('click', async ()=>{
  if(!deferredPrompt) return alert('Si el navegador lo permite, aparecerá el cuadro para instalar.');
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
});
