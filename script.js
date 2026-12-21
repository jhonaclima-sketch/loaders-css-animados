var LOADERS = [
{ name:"Bolinha Pulando", cat:"pontos", c:"#38bdf8",
  html:'<div class="l-ball"><i></i><b></b></div>',
  css:`.l-ball{display:flex;flex-direction:column;align-items:center;gap:10px}
.l-ball i{width:34px;height:34px;border-radius:50%;
  background:radial-gradient(circle at 32% 28%,#fff8,var(--c) 55%);
  animation:bounce .62s cubic-bezier(.28,.84,.42,1) infinite alternate}
.l-ball b{width:44px;height:9px;border-radius:50%;background:#000;
  opacity:.35;filter:blur(3px);
  animation:shadow .62s cubic-bezier(.28,.84,.42,1) infinite alternate}
@keyframes bounce{from{transform:translateY(-26px)}
  to{transform:translateY(16px) scale(1.12,.82)}}
@keyframes shadow{from{transform:scale(.55);opacity:.18}
  to{transform:scale(1.15);opacity:.42}}`},

{ name:"Círculo Girando", cat:"circulos", c:"#818cf8",
  html:'<div class="l-spin"></div>',
  css:`.l-spin{width:56px;height:56px;border-radius:50%;
  border:6px solid #818cf838;border-top-color:var(--c);
  animation:rot .8s linear infinite}
@keyframes rot{to{transform:rotate(360deg)}}`},

{ name:"Pontinhos Saltando", cat:"pontos", c:"#f472b6", c2:"#a78bfa", c3:"#38bdf8",
  html:'<div class="l-dots"><i></i><i></i><i></i></div>',
  css:`.l-dots{display:flex;gap:10px}
.l-dots i{width:17px;height:17px;border-radius:50%;background:var(--c);
  animation:hop .62s ease-in-out infinite alternate}
.l-dots i:nth-child(2){animation-delay:.14s;background:#a78bfa}
.l-dots i:nth-child(3){animation-delay:.28s;background:#38bdf8}
@keyframes hop{from{transform:translateY(10px)}
  to{transform:translateY(-16px)}}`},

{ name:"Anéis Pulsando", cat:"circulos", c:"#34d399",
  html:'<div class="l-rings"><i></i><i></i><i></i><b></b></div>',
  css:`.l-rings{position:relative;width:70px;height:70px}
.l-rings i{position:absolute;inset:0;border-radius:50%;
  border:4px solid var(--c);animation:ring 1.6s ease-out infinite}
.l-rings i:nth-child(2){animation-delay:.53s}
.l-rings i:nth-child(3){animation-delay:1.06s}
.l-rings b{position:absolute;inset:0;margin:auto;width:14px;
  height:14px;border-radius:50%;background:var(--c)}
@keyframes ring{0%{transform:scale(.18);opacity:1}
  100%{transform:scale(1);opacity:0}}`},

{ name:"Barra de Progresso", cat:"barras", c:"#38bdf8", c2:"#a78bfa",
  html:'<div class="l-bar"><div class="track"><div class="fill"></div></div><small>CARREGANDO</small></div>',
  css:`.l-bar{width:150px}
.l-bar .track{height:12px;border-radius:999px;
  background:#38bdf82e;overflow:hidden}
.l-bar .fill{height:100%;width:42%;border-radius:999px;
  background:linear-gradient(90deg,var(--c),#a78bfa);
  animation:slide 1.25s ease-in-out infinite}
.l-bar small{display:block;text-align:center;margin-top:12px;
  font-weight:700;font-size:12px;letter-spacing:.12em}
@keyframes slide{0%{transform:translateX(-110%)}
  100%{transform:translateX(360%)}}`},

{ name:"Esqueleto Brilhando", cat:"interface", c:"#94a3b8",
  html:'<div class="l-skel"><div class="row"><div class="ava"></div><div class="grow"><div class="ln w70"></div><div class="ln w45"></div></div></div><div class="ln full"></div><div class="ln w70 full"></div></div>',
  css:`.l-skel{width:158px;border:1px solid #94a3b855;border-radius:14px;
  padding:14px;position:relative;overflow:hidden}
.l-skel .row{display:flex;gap:11px;align-items:center;margin-bottom:12px}
.l-skel .ava{width:38px;height:38px;border-radius:50%;
  background:#94a3b855;flex:none}
.l-skel .ln{height:11px;border-radius:6px;background:#94a3b855}
.l-skel .grow{flex:1;display:grid;gap:8px}
.l-skel .w70{width:70%}.l-skel .w45{width:45%}
.l-skel .full{margin-top:10px}
.l-skel::after{content:"";position:absolute;inset:0;
  background:linear-gradient(100deg,transparent 25%,
  #ffffff55 50%,transparent 75%);
  transform:translateX(-100%);
  animation:shimmer 1.5s ease-in-out infinite}
@keyframes shimmer{to{transform:translateX(100%)}}`},

{ name:"Órbita", cat:"circulos", c:"#f59e0b", c2:"#fbbf24",
  html:'<div class="l-orbit"><i></i><b></b></div>',
  css:`.l-orbit{position:relative;width:76px;height:76px;border-radius:50%;
  border:2px dashed #f59e0b66;animation:rot 2.2s linear infinite}
.l-orbit i{position:absolute;top:-9px;left:50%;margin-left:-9px;
  width:18px;height:18px;border-radius:50%;background:var(--c);
  box-shadow:0 0 16px var(--c)}
.l-orbit b{position:absolute;inset:0;margin:auto;width:20px;
  height:20px;border-radius:50%;background:#fbbf24;
  animation:pulse 1.1s ease-in-out infinite alternate}
@keyframes rot{to{transform:rotate(360deg)}}
@keyframes pulse{from{transform:scale(.8)}to{transform:scale(1.18)}}`},

{ name:"Equalizador", cat:"barras", c:"#22d3ee", c2:"#2563eb",
  html:'<div class="l-eq"><i></i><i></i><i></i><i></i><i></i></div>',
  css:`.l-eq{display:flex;gap:7px;align-items:center;height:64px}
.l-eq i{width:11px;height:56px;border-radius:6px;
  background:linear-gradient(180deg,var(--c),#2563eb);
  animation:eq .85s ease-in-out infinite alternate}
.l-eq i:nth-child(2){animation-delay:.14s}
.l-eq i:nth-child(3){animation-delay:.28s}
.l-eq i:nth-child(4){animation-delay:.42s}
.l-eq i:nth-child(5){animation-delay:.56s}
@keyframes eq{from{transform:scaleY(.22)}to{transform:scaleY(1)}}`},

{ name:"Quadrado que Muda de Forma", cat:"formas", c:"#fb7185", c2:"#db2777",
  html:'<div class="l-morph"></div>',
  css:`.l-morph{width:56px;height:56px;
  background:linear-gradient(135deg,var(--c),#db2777);
  animation:morph 2.4s ease-in-out infinite}
@keyframes morph{
  0%,100%{border-radius:14%;transform:rotate(0) scale(1)}
  33%{border-radius:50%;transform:rotate(120deg) scale(.82)}
  66%{border-radius:38% 62% 55% 45%/48% 40% 60% 52%;
      transform:rotate(240deg) scale(1.05)}}`},

{ name:"Líquido Enchendo", cat:"formas", c:"#2dd4bf", c2:"#0369a1",
  html:'<div class="l-liquid"><div class="fill"></div></div>',
  css:`.l-liquid{width:70px;height:70px;border-radius:50%;
  border:4px solid var(--c);overflow:hidden;position:relative}
.l-liquid .fill{position:absolute;left:0;right:0;bottom:0;
  background:linear-gradient(180deg,var(--c),#0369a1);
  animation:rise 2.6s ease-in-out infinite alternate}
.l-liquid .fill::before,.l-liquid .fill::after{content:"";
  position:absolute;top:-16px;width:90px;height:90px;
  border-radius:42%;background:var(--c);opacity:.55;
  animation:wave 2.4s linear infinite}
.l-liquid .fill::before{left:-18px}
.l-liquid .fill::after{right:-18px;opacity:.35;
  animation-direction:reverse;animation-duration:3.4s}
@keyframes rise{from{height:22%}to{height:82%}}
@keyframes wave{to{transform:rotate(360deg)}}`},

{ name:"Grade de Pontos", cat:"pontos", c:"#a78bfa",
  html:'<div class="l-grid">' + '<i></i>'.repeat(9) + '</div>',
  css:`.l-grid{display:grid;grid-template-columns:repeat(3,17px);gap:9px}
.l-grid i{width:17px;height:17px;border-radius:5px;background:var(--c);
  animation:cell 1.15s ease-in-out infinite}
/* atrase cada ponto pela diagonal: */
.l-grid i:nth-child(2),.l-grid i:nth-child(4){animation-delay:.12s}
.l-grid i:nth-child(3),.l-grid i:nth-child(5),
.l-grid i:nth-child(7){animation-delay:.24s}
.l-grid i:nth-child(6),.l-grid i:nth-child(8){animation-delay:.36s}
.l-grid i:nth-child(9){animation-delay:.48s}
@keyframes cell{0%,100%{opacity:.18;transform:scale(.72)}
  45%{opacity:1;transform:scale(1.08)}}`},

{ name:"Onda de Pontos", cat:"pontos", c:"#38bdf8",
  html:'<div class="l-wave"><i></i><i></i><i></i><i></i><i></i></div>',
  css:`.l-wave{display:flex;gap:8px;align-items:center;height:60px}
.l-wave i{width:14px;height:14px;border-radius:50%;background:var(--c);
  animation:wavy 1s ease-in-out infinite}
.l-wave i:nth-child(2){animation-delay:.12s}
.l-wave i:nth-child(3){animation-delay:.24s}
.l-wave i:nth-child(4){animation-delay:.36s}
.l-wave i:nth-child(5){animation-delay:.48s}
@keyframes wavy{0%,100%{transform:translateY(15px)}
  50%{transform:translateY(-15px)}}`},

{ name:"Infinito", cat:"formas", c:"#e879f9",
  html:'<div class="l-inf"><svg viewBox="0 0 100 60"><path class="base" d="M25 30 C25 8 50 8 50 30 C50 52 75 52 75 30 C75 8 50 8 50 30 C50 52 25 52 25 30 Z"/><path class="run" d="M25 30 C25 8 50 8 50 30 C50 52 75 52 75 30 C75 8 50 8 50 30 C50 52 25 52 25 30 Z"/></svg></div>',
  css:`.l-inf svg{width:110px;height:62px;overflow:visible}
.l-inf .base{fill:none;stroke:#e879f938;stroke-width:7;
  stroke-linecap:round}
.l-inf .run{fill:none;stroke:var(--c);stroke-width:7;
  stroke-linecap:round;stroke-dasharray:52 190;
  animation:dash 1.7s linear infinite}
@keyframes dash{to{stroke-dashoffset:-242}}`},

{ name:"Quadrado Virando", cat:"formas", c:"#818cf8", c2:"#7c3aed",
  html:'<div class="l-flip"></div>',
  css:`.l-flip{width:52px;height:52px;border-radius:12px;
  background:linear-gradient(135deg,var(--c),#7c3aed);
  box-shadow:0 14px 24px rgba(0,0,0,.28);
  animation:flip 1.5s cubic-bezier(.45,.05,.35,1) infinite}
@keyframes flip{
  0%{transform:perspective(320px) rotateX(0) rotateY(0)}
  50%{transform:perspective(320px) rotateX(-180deg) rotateY(0)}
  100%{transform:perspective(320px) rotateX(-180deg) rotateY(-180deg)}}`},

{ name:"Anel em Gradiente", cat:"circulos", c:"#38bdf8", c2:"#f472b6",
  html:'<div class="l-grad"></div>',
  css:`.l-grad{width:62px;height:62px;border-radius:50%;
  background:conic-gradient(from 0deg,transparent 0 12%,
    var(--c) 55%,#f472b6 100%);
  -webkit-mask:radial-gradient(farthest-side,
    transparent calc(100% - 9px),#000 calc(100% - 8px));
  mask:radial-gradient(farthest-side,
    transparent calc(100% - 9px),#000 calc(100% - 8px));
  animation:rot .95s linear infinite}
@keyframes rot{to{transform:rotate(360deg)}}`},

{ name:"Digitando…", cat:"pontos", c:"#34d399",
  html:'<div class="l-type"><i></i><i></i><i></i></div>',
  css:`.l-type{display:flex;gap:8px;align-items:center;
  border:1px solid #34d39955;border-radius:22px 22px 22px 6px;
  padding:16px 20px}
.l-type i{width:12px;height:12px;border-radius:50%;background:var(--c);
  animation:typing 1.05s ease-in-out infinite}
.l-type i:nth-child(2){animation-delay:.16s}
.l-type i:nth-child(3){animation-delay:.32s}
@keyframes typing{0%,60%,100%{transform:translateY(0);opacity:.45}
  30%{transform:translateY(-8px);opacity:1}}`},

{ name:"Raios Girando", cat:"circulos", c:"#fbbf24",
  html:'<div class="l-spokes">' + [0,1,2,3,4,5,6,7].map(function(i){return '<i style="--i:'+i+'"></i>'}).join('') + '</div>',
  css:`.l-spokes{position:relative;width:70px;height:70px}
.l-spokes i{position:absolute;left:50%;top:50%;width:7px;height:19px;
  margin:-9px 0 0 -3.5px;border-radius:5px;background:var(--c);
  transform:rotate(calc(var(--i)*45deg)) translateY(-25px);
  animation:spoke .9s linear infinite;
  animation-delay:calc(var(--i)*.1125s)}
@keyframes spoke{0%{opacity:1}100%{opacity:.12}}`},

{ name:"Barra de Porcentagem", cat:"barras", c:"#4ade80", c2:"#16a34a",
  html:'<div class="l-pct"><div class="track"><div class="fill"></div></div><div class="num-p"></div></div>',
  css:`@property --p{syntax:"<integer>";initial-value:0;inherits:false}
.l-pct{width:158px;text-align:center}
.l-pct .track{height:13px;border-radius:999px;
  background:#4ade802e;overflow:hidden;margin-bottom:11px}
.l-pct .fill{height:100%;border-radius:999px;
  background:linear-gradient(90deg,var(--c),#16a34a);
  animation:fillpct 2.6s ease-in-out infinite}
.l-pct .num-p{font-weight:800;font-size:22px;color:var(--c);
  --p:0;counter-reset:p var(--p);
  animation:countpct 2.6s ease-in-out infinite}
.l-pct .num-p::after{content:counter(p)"%"}
@keyframes fillpct{0%{width:0}72%,100%{width:100%}}
@keyframes countpct{0%{--p:0}72%,100%{--p:100}}`},

{ name:"Quadrados se Perseguindo", cat:"formas", c:"#38bdf8", c2:"#f59e0b",
  html:'<div class="l-chase"><i></i><i></i></div>',
  css:`.l-chase{position:relative;width:70px;height:70px;
  animation:rot 1.7s cubic-bezier(.65,.05,.36,1) infinite}
.l-chase i{position:absolute;width:26px;height:26px;border-radius:7px}
.l-chase i:first-child{top:0;left:0;background:var(--c);
  animation:chaseA 1.7s ease-in-out infinite}
.l-chase i:last-child{bottom:0;right:0;background:#f59e0b;
  animation:chaseB 1.7s ease-in-out infinite}
@keyframes rot{to{transform:rotate(360deg)}}
@keyframes chaseA{0%,100%{transform:translate(0,0)}
  50%{transform:translate(44px,44px)}}
@keyframes chaseB{0%,100%{transform:translate(0,0)}
  50%{transform:translate(-44px,-44px)}}`},

{ name:"Texto Brilhando", cat:"interface", c:"#38bdf8",
  html:'<div class="l-text">CARREGANDO<small>AGUARDE</small></div>',
  css:`.l-text{font-weight:800;font-size:21px;letter-spacing:.16em;
  text-align:center;
  background:linear-gradient(100deg,#64748b 35%,var(--c) 50%,#64748b 65%);
  background-size:220% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent;
  animation:textshine 1.7s linear infinite}
.l-text small{display:block;font-size:11px;letter-spacing:.3em;
  margin-top:8px}
@keyframes textshine{from{background-position:180% 0}
  to{background-position:-60% 0}}`},

{ name:"Bateria Carregando", cat:"interface", c:"#4ade80", c2:"#16a34a",
  html:'<div class="l-batt"><div class="shell"><div class="body-b"><div class="fill"></div><svg viewBox="0 0 24 32"><path d="M13 0 2 18h7l-2 14L20 12h-8z"/></svg></div><div class="tip"></div></div><small>CARREGANDO</small></div>',
  css:`.l-batt{display:flex;flex-direction:column;align-items:center;gap:12px}
.l-batt .shell{display:flex;align-items:center;gap:4px}
.l-batt .body-b{width:104px;height:48px;border:4px solid var(--c);
  border-radius:13px;padding:5px;position:relative}
.l-batt .fill{height:100%;border-radius:7px;
  background:linear-gradient(90deg,#16a34a,var(--c));
  animation:batt 2.4s steps(5,end) infinite}
.l-batt .tip{width:8px;height:24px;border-radius:0 5px 5px 0;
  background:var(--c)}
.l-batt svg{position:absolute;inset:0;margin:auto;width:20px;
  height:28px;fill:#fff}
.l-batt small{font-weight:700;font-size:12px;letter-spacing:.12em}
@keyframes batt{0%{width:8%}100%{width:100%}}`}
];

var CAT_LABEL = {circulos:"Círculos",pontos:"Pontos",barras:"Barras",formas:"Formas",interface:"Interface"};
var grid = document.getElementById('grid');
var currentCat = 'todos', query = '', speed = 1, paused = false, modalIndex = 0;

function loaderHTML(l){
  var style = '--c:' + l.c + (l.c2 ? ';--c2:' + l.c2 : '') + (l.c3 ? ';--c3:' + l.c3 : '');
  return '<div class="loader" style="' + style + '">' + l.html + '</div>';
}
function prettyHTML(html){
  return html.replace(/></g, '>\n<');
}
function fullCode(l){
  return '<!-- HTML -->\n' + prettyHTML(l.html) +
    '\n\n/* CSS — troque a cor em --c */\n:root{--c:' + l.c + '}\n' + l.css;
}

LOADERS.forEach(function(l, i){
  var card = document.createElement('article');
  card.className = 'card';
  card.style.setProperty('--c', l.c);
  card.dataset.cat = l.cat;
  card.dataset.name = l.name.toLowerCase();
  var num = ('0' + (i + 1)).slice(-2);
  card.innerHTML =
    '<div class="stage"><span class="num">' + num + '</span>' +
    '<span class="tag">' + CAT_LABEL[l.cat] + '</span>' + loaderHTML(l) + '</div>' +
    '<div class="card-body"><h3>' + l.name + '</h3>' +
    '<button class="code-btn" data-open="' + i + '">&lt;/&gt; Ver código</button></div>';
  grid.appendChild(card);
});

/* grade: atrasos diagonais + onda */
document.querySelectorAll('.l-grid i').forEach(function(el, i){
  var r = Math.floor(i / 3), c = i % 3;
  el.style.animationDelay = ((r + c) * 0.12) + 's';
});
document.querySelectorAll('.l-wave i').forEach(function(el, i){
  el.style.animationDelay = (i * 0.12) + 's';
});

function applyFilter(){
  var visible = 0;
  document.querySelectorAll('.card').forEach(function(card){
    var okCat = currentCat === 'todos' || card.dataset.cat === currentCat;
    var okQ = !query || card.dataset.name.indexOf(query) !== -1;
    var show = okCat && okQ;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });
  document.getElementById('empty').style.display = visible ? 'none' : 'block';
  document.getElementById('count').textContent =
    visible + (visible === 1 ? ' loader' : ' loaders');
}
applyFilter();

document.getElementById('chips').addEventListener('click', function(e){
  var btn = e.target.closest('.chip'); if (!btn) return;
  document.querySelectorAll('.chip').forEach(function(c){ c.classList.remove('active'); });
  btn.classList.add('active');
  currentCat = btn.dataset.cat;
  applyFilter();
});
document.getElementById('search').addEventListener('input', function(e){
  query = e.target.value.trim().toLowerCase();
  applyFilter();
});

function applySpeed(){
  if (document.getAnimations) {
    document.getAnimations().forEach(function(a){ a.playbackRate = speed; });
  }
}
document.querySelector('.speed').addEventListener('click', function(e){
  var btn = e.target.closest('button'); if (!btn) return;
  document.querySelectorAll('.speed button').forEach(function(b){ b.classList.remove('active'); });
  btn.classList.add('active');
  speed = parseFloat(btn.dataset.speed);
  applySpeed();
});

var pauseBtn = document.getElementById('pauseBtn');
pauseBtn.addEventListener('click', function(){
  paused = !paused;
  document.body.classList.toggle('paused', paused);
  pauseBtn.textContent = paused ? '▶ Continuar' : '⏸ Pausar';
  pauseBtn.setAttribute('aria-pressed', paused);
});

var themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', function(){
  var light = document.body.classList.toggle('light');
  themeBtn.textContent = light ? '🌙 Fundo escuro' : '☀️ Fundo claro';
});

/* ---------- modal ---------- */
var overlay = document.getElementById('overlay');
function openModal(i){
  modalIndex = (i + LOADERS.length) % LOADERS.length;
  var l = LOADERS[modalIndex];
  document.getElementById('modalTitle').textContent =
    ('0' + (modalIndex + 1)).slice(-2) + ' · ' + l.name;
  var stage = document.getElementById('modalStage');
  stage.style.setProperty('--c', l.c);
  stage.innerHTML = loaderHTML(l);
  stage.querySelectorAll('.l-grid i').forEach(function(el, j){
    el.style.animationDelay = ((Math.floor(j / 3) + j % 3) * 0.12) + 's';
  });
  stage.querySelectorAll('.l-wave i').forEach(function(el, j){
    el.style.animationDelay = (j * 0.12) + 's';
  });
  document.getElementById('codePre').textContent = fullCode(l);
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.textContent = '📋 Copiar código';
  copyBtn.classList.remove('done');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  applySpeed();
  document.getElementById('closeBtn').focus();
}
function closeModal(){
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}
grid.addEventListener('click', function(e){
  var btn = e.target.closest('[data-open]');
  if (btn) openModal(parseInt(btn.dataset.open, 10));
});
document.getElementById('closeBtn').addEventListener('click', closeModal);
overlay.addEventListener('click', function(e){ if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', function(e){
  if (!overlay.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowRight') openModal(modalIndex + 1);
  if (e.key === 'ArrowLeft') openModal(modalIndex - 1);
});
document.getElementById('prevBtn').addEventListener('click', function(){ openModal(modalIndex - 1); });
document.getElementById('nextBtn').addEventListener('click', function(){ openModal(modalIndex + 1); });

var toast = document.getElementById('toast'), toastTimer;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2600);
}
document.getElementById('copyBtn').addEventListener('click', function(){
  var btn = this, code = fullCode(LOADERS[modalIndex]);
  function done(){
    btn.textContent = '✅ Copiado!';
    btn.classList.add('done');
    showToast('Código do loader "' + LOADERS[modalIndex].name + '" copiado ✅');
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(done, function(){ fallback(); });
  } else fallback();
  function fallback(){
    var ta = document.createElement('textarea');
    ta.value = code;
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); }
    catch (err) { showToast('Não consegui copiar — selecione o código e copie manualmente.'); }
    document.body.removeChild(ta);
  }
});
