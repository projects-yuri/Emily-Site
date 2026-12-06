const icons = {
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  arrow: '<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>'
};

const videos = [
  {
    "title": "Distribuição de frequência em intervalos de classes",
    "short": "Distribuição de frequência",
    "summary": "Como agrupar os dados em intervalos e contar quantas observações ficam em cada classe.",
    "duration": 935,
    "youtube": "MY7p4q90OW8"
  },
  {
    "title": "Introdução às variáveis aleatórias discretas",
    "short": "Variáveis discretas",
    "summary": "Os valores que uma variável aleatória discreta pode assumir e a probabilidade de cada um deles.",
    "duration": 561,
    "youtube": "gxqFgxp0hCA"
  },
  {
    "title": "Como calcular a probabilidade",
    "short": "Cálculo de probabilidade",
    "summary": "Como identificar os resultados possíveis de um experimento e calcular a chance de um evento.",
    "duration": 622,
    "youtube": "V5e8_Jp67M0"
  },
  {
    "title": "Média, moda e mediana",
    "short": "Média, moda e mediana",
    "summary": "Três maneiras de resumir um conjunto de dados e como calcular cada medida.",
    "duration": 257,
    "youtube": "JN67Jq0YqPQ"
  },
  {
    "title": "Análise combinatória",
    "short": "Análise combinatória",
    "summary": "Como contar as maneiras de escolher ou organizar elementos de um conjunto.",
    "duration": 543,
    "youtube": "8JNrS7KApGs"
  },
  {
    "title": "Esperança e variância de variáveis aleatórias discretas",
    "short": "Esperança e variância",
    "summary": "Como calcular o valor esperado e medir a dispersão dos possíveis resultados.",
    "duration": 1210,
    "youtube": "b1XDMswalts"
  },
  {
    "title": "Distribuição de Bernoulli",
    "short": "Bernoulli",
    "summary": "Um modelo de probabilidade para experimentos com dois resultados possíveis.",
    "duration": 398,
    "youtube": "gl-HADNqTTQ"
  },
  {
    "title": "Distribuição de Poisson",
    "short": "Poisson",
    "summary": "Como modelar a contagem de ocorrências em um intervalo usando a distribuição de Poisson.",
    "duration": 300,
    "youtube": "C3pdH2NbuzU"
  },
  {
    "title": "Probabilidade condicional",
    "short": "Probabilidade condicional",
    "summary": "Como recalcular a chance de um evento quando já sabemos que outro aconteceu.",
    "duration": 1315,
    "youtube": "nons0GcdVqM"
  },
  {
    "title": "Quartis, decis e percentis",
    "short": "Quartis, decis e percentis",
    "summary": "Como encontrar os pontos que dividem uma distribuição ordenada em quatro, dez ou cem partes.",
    "duration": 874,
    "youtube": "_BBN-qeXM60"
  }
];

const list = document.getElementById('video-list');
const collectionIndex = document.getElementById('collection-index');
const videoSelector = document.getElementById('video-selector');
function number(index){return String(index + 1).padStart(2,'0');}
function formatTime(seconds){const n=Math.max(0,Math.floor(seconds));return `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;}
videos.forEach((video,index) => {
  const n=number(index);
  const next = index < videos.length-1
    ? `<a class="next-link" href="#video-${number(index+1)}">Próximo vídeo <span class="arrow-down" aria-hidden="true">${icons.arrow}</span></a>`
    : `<a class="next-link" href="#video-01">Ver de novo <span aria-hidden="true">${icons.arrow}</span></a>`;
  const card=document.createElement('article');
  card.className='video-card';
  card.id=`video-${n}`;
  card.dataset.index=index;
  card.setAttribute('aria-labelledby',`title-${n}`);
  card.innerHTML=`
    <video class="lesson-player" controls playsinline preload="none"
      src="aulas/aula-${n}.mp4" poster="aulas/aula-${n}.jpg" aria-labelledby="title-${n}"></video>
    <div class="video-summary">
      <div><div class="video-meta"><span>VÍDEO ${n}</span><span class="meta-dot"></span><a class="lesson-source" href="https://www.youtube.com/watch?v=${video.youtube}" target="_blank" rel="noopener noreferrer">Ver no YouTube</a></div><h2 id="title-${n}">${video.title}</h2><p>${video.summary}</p></div>
      <div class="summary-side"><span class="summary-duration">${icons.clock} ${formatTime(video.duration)} min</span>${next}</div>
    </div>`;
  list.appendChild(card);

  const anchor=document.createElement('a');
  anchor.href=`#video-${n}`;
  anchor.className=`index-item${index===0?' active':''}`;
  anchor.innerHTML=`<span>${n}</span><span>${video.short}</span><span class="index-arrow" aria-hidden="true">${icons.arrow}</span>`;
  anchor.dataset.index=index;
  if(index===0)anchor.setAttribute('aria-current','true');
  collectionIndex.appendChild(anchor);
  videoSelector.add(new Option(`${n} — ${video.short}`,String(index)));
});


list.addEventListener('play', event => {
  for (const player of list.querySelectorAll('video')) {
    if (player !== event.target && !player.paused) player.pause();
  }
}, true);

const widthControl = document.getElementById('toggle-width');
widthControl.addEventListener('click', () => {
  const wide = document.body.classList.toggle('wide-view');
  widthControl.setAttribute('aria-pressed', String(wide));
  widthControl.textContent = wide ? 'Mostrar índice' : 'Ampliar vídeos';
});

videoSelector.addEventListener('change',()=>{document.getElementById(`video-${number(Number(videoSelector.value))}`).scrollIntoView({behavior:'smooth',block:'start'});});

function setActive(index){
  collectionIndex.querySelectorAll('.index-item').forEach(anchor=>{
    const active=Number(anchor.dataset.index)===index;
    anchor.classList.toggle('active',active);
    if(active)anchor.setAttribute('aria-current','true');else anchor.removeAttribute('aria-current');
  });
  videoSelector.value=String(index);
}
let scrollQueued=false;
function syncIndex(){
  scrollQueued=false;
  let current=0;
  const reference=window.innerHeight*.38;
  [...list.children].forEach((card,index)=>{if(card.getBoundingClientRect().top<=reference)current=index;});
  setActive(current);
}
window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(syncIndex);}},{passive:true});
window.addEventListener('resize',syncIndex);
syncIndex();
