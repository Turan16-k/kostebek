/* ============================================================
   KÖSTEBEK — Oyun Mantığı
   Akış: Kurulum → Kart Gösterme (elden ele) → Anımsatma Turu
         → Oylama → (yakalanırsa) Köstebek Tahmini → Sonuç
   ============================================================ */

/* ---------- STATE ---------- */
let players = [];          // ["Ali","Ayşe",...]
let spyCount = 1;
let category = "__all__";  // "__all__" = tüm kategoriler
let round = null;          // { word, roles:[{name,isSpy,clue}], order:[...], caught:[] }
let revealIdx = 0;
let timer = { t:120, id:null, running:false };
let voteSel = null;
let guessRole = null;

/* ---------- HELPERS ---------- */
const $ = id => document.getElementById(id);
const shuffle = a => { for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];} return a; };
const normalize = s => s.toLocaleLowerCase('tr').replace(/\s+/g,' ').trim();
function show(scr){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  $(scr).classList.add('active');
  window.scrollTo(0,0);
}

/* ============ KURULUM: OYUNCULAR ============ */
function renderPlayers(){
  const ul = $('playerList'); ul.innerHTML='';
  players.forEach((p,i)=>{
    const li=document.createElement('li');
    li.innerHTML=`<span><span class="num">${i+1}</span>${p}</span>`;
    const del=document.createElement('button');
    del.className='del'; del.textContent='✕';
    del.onclick=()=>{ players.splice(i,1); renderPlayers(); refresh(); };
    li.appendChild(del); ul.appendChild(li);
  });
}
function addPlayer(){
  const v=$('nameInput').value.trim();
  if(!v || players.length>=12) return;
  players.push(v);
  $('nameInput').value=''; $('nameInput').focus();
  renderPlayers(); refresh();
}
function refresh(){
  const maxSpy=Math.max(1, players.length-1);   // en az 1 sivil kalmalı
  if(spyCount>maxSpy) spyCount=maxSpy;
  $('spyVal').textContent=spyCount;
  $('startBtn').disabled = players.length<3;
  $('spyHint').textContent = players.length<3
    ? "En az 3 oyuncu ekleyin."
    : (spyCount>1 ? `${spyCount} köstebek olacak; her birine farklı ipucu verilir.`
                  : "Köstebek kelimeyi bilmez, sadece bir ipucu alır.");
}

/* ============ KURULUM: KATEGORİLER ============ */
function renderCategories(){
  const wrap=$('catChips'); wrap.innerHTML='';
  const mk=(key,label)=>{
    const c=document.createElement('div');
    c.className='chip cat'+(category===key?' sel':'');
    c.textContent=label;
    c.onclick=()=>{ category=key; renderCategories(); };
    wrap.appendChild(c);
  };
  mk("__all__","🎲 Tümü");
  Object.keys(CATEGORIES).forEach(k=>mk(k,k));
}

/* ============ OYUN BAŞLAT ============ */
function startGame(){
  const pool = category==="__all__"
    ? ALL_WORDS
    : ALL_WORDS.filter(w=>w.category===category);
  const pick = pool[Math.random()*pool.length|0];

  const idxs = shuffle([...players.keys()]);
  const spySet = new Set(idxs.slice(0, spyCount));
  const clues = shuffle([...pick.clues]);

  let ci = 0;
  const roles = players.map((name,i)=>{
    if(spySet.has(i)){
      const clue = clues[ci % clues.length]; ci++;
      return { name, isSpy:true, clue };
    }
    return { name, isSpy:false, clue:null };
  });

  round = { word: pick.word, roles, order: shuffle([...players]), caught:[] };
  revealIdx = 0;
  showPass();
}

/* ============ KART GÖSTERME (elden ele) ============ */
function showPass(){
  show('s-pass');
  $('passCard').innerHTML = `
    <div class="who">Telefonu şu kişiye ver:</div>
    <div class="name">${round.roles[revealIdx].name}</div>
    <div class="tapzone" id="tapZone">
      <div class="ico">👆</div>
      <p>Kartını görmek için dokun</p>
    </div>`;
  $('tapZone').onclick = showSecret;
}
function showSecret(){
  const r = round.roles[revealIdx];
  const inner = r.isSpy
    ? `<div class="secret spy">
         <div class="role">Sen Köstebeksin 🕵️</div>
         <div class="big">AJAN</div>
         <div class="clue">İpucu kelimen: <b>${r.clue}</b></div>
         <div class="sub">Ana kelimeyi bilmiyorsun. İpucundan yola çıkıp belli etmeden konuş.<br>Yakalanırsan kelimeyi tahmin edip yine de kazanabilirsin!</div>
       </div>`
    : `<div class="secret word">
         <div class="role">Gizli Kelime</div>
         <div class="big">${round.word}</div>
         <div class="sub">Bunu bilenlerden birisin. Sırayla, kelimeyi ele vermeden<br>bildiğini kanıtlayan tek bir kelime söyleyeceksin.</div>
       </div>`;
  $('passCard').innerHTML = inner +
    `<button class="btn" id="nextReveal">Gördüm, gizledim ✓</button>`;
  $('nextReveal').onclick = ()=>{
    revealIdx++;
    if(revealIdx >= round.roles.length) showRound();
    else showPass();
  };
}

/* ============ ANIMSATMA TURU ============ */
function showRound(){
  show('s-round');
  const ul=$('orderList'); ul.innerHTML='';
  round.order.forEach((n,i)=>{
    const li=document.createElement('li');
    li.innerHTML=`<span class="n">${i+1}</span><span>${n}</span>`;
    ul.appendChild(li);
  });
  resetTimer();
}

/* ---- Sayaç ---- */
function fmt(t){ const m=String(t/60|0).padStart(2,'0'), s=String(t%60).padStart(2,'0'); return `${m}:${s}`; }
function paintTimer(){ const el=$('timer'); el.textContent=fmt(timer.t); el.classList.toggle('low', timer.t<=15); }
function resetTimer(){ clearInterval(timer.id); timer={t:120,id:null,running:false}; paintTimer(); $('timerToggle').textContent='Başlat'; }
function toggleTimer(){
  if(timer.running){ clearInterval(timer.id); timer.running=false; $('timerToggle').textContent='Devam'; return; }
  timer.running=true; $('timerToggle').textContent='Duraklat';
  timer.id=setInterval(()=>{
    timer.t--; paintTimer();
    if(timer.t<=0){ clearInterval(timer.id); timer.running=false; $('timerToggle').textContent='Başlat'; }
  },1000);
}

/* ============ OYLAMA / AVLAMA ============ */
function showVote(){
  show('s-vote'); voteSel=null;
  const wrap=$('voteChips'); wrap.innerHTML='';
  round.roles.forEach((r,i)=>{
    if(round.caught.includes(i)) return;       // zaten yakalananı tekrar gösterme
    const c=document.createElement('div');
    c.className='chip'; c.textContent=r.name;
    c.onclick=()=>{
      wrap.querySelectorAll('.chip').forEach(x=>x.classList.remove('sel'));
      c.classList.add('sel'); voteSel=i; $('accuseBtn').disabled=false;
    };
    wrap.appendChild(c);
  });
  $('accuseBtn').disabled=true;
}
function accuse(){
  const r=round.roles[voteSel];
  if(r.isSpy){
    round.caught.push(voteSel);
    showGuess(r);                              // doğru köstebek → tahmin şansı
  } else {
    finish('spy', `${r.name} köstebek değildi! Yanlış kişiyi suçladınız.`);
  }
}

/* ============ KÖSTEBEK TAHMİNİ ============ */
function showGuess(r){
  guessRole=r; show('s-guess');
  $('guessTitle').textContent=`${r.name} yakalandı! 🕵️`;
  $('guessSub').textContent=`İpucun "${r.clue}" idi.`;
  $('guessInput').value=''; $('guessInput').focus();
}
function submitGuess(){
  const raw=$('guessInput').value;
  const g=normalize(raw);
  if(!g) return;
  if(g===normalize(round.word)){
    finish('spyguess', `${guessRole.name} yakalandı ama ana kelimeyi ("${round.word}") bildi!`);
  } else {
    afterCatch(`${guessRole.name} kelimeyi bilemedi ("${raw}").`);
  }
}
function afterCatch(msg){
  const remaining = round.roles.some((r,i)=>r.isSpy && !round.caught.includes(i));
  if(remaining){
    // hâlâ yakalanmamış köstebek var → tekrar oylamaya dön
    finish('partial', msg+' Ama aranızda hâlâ başka bir köstebek olabilir!');
  } else {
    finish('civ', msg+' Tüm köstebekler yakalandı, siviller kazandı!');
  }
}

/* ============ SONUÇ ============ */
function finish(winner, sub){
  show('s-result');
  const map={
    civ:     {e:'🎉', t:'Siviller Kazandı!'},
    spy:     {e:'🕵️', t:'Köstebek Kazandı!'},
    spyguess:{e:'🏆', t:'Köstebek Son Anda Kazandı!'},
    partial: {e:'⚖️', t:'Bir Köstebek Yakalandı'},
  };
  const m=map[winner];
  $('resEmoji').textContent=m.e;
  $('resTitle').textContent=m.t;
  $('resSub').textContent=sub;
  $('resWord').textContent=round.word;

  const list=$('resList'); list.innerHTML='';
  round.roles.forEach(r=>{
    const d=document.createElement('div'); d.className='r';
    d.innerHTML=`<span>${r.name}${r.isSpy?` · ipucu: <b>${r.clue}</b>`:''}</span>
                 <span class="tag ${r.isSpy?'spy':'civ'}">${r.isSpy?'Köstebek':'Sivil'}</span>`;
    list.appendChild(d);
  });

  // Hâlâ köstebek varsa "oylamaya dön" seçeneği sun
  const cont = round.roles.some((r,i)=>r.isSpy && !round.caught.includes(i));
  $('againSame').textContent = cont ? 'Oylamaya Devam Et' : 'Aynı Oyuncularla Tekrar';
  $('againSame').onclick = cont ? showVote : startGame;
}

/* ============ OLAY BAĞLAMA ============ */
function bind(){
  $('addBtn').onclick=addPlayer;
  $('nameInput').addEventListener('keydown',e=>{ if(e.key==='Enter') addPlayer(); });
  $('spyMinus').onclick=()=>{ if(spyCount>1){spyCount--; refresh();} };
  $('spyPlus').onclick =()=>{ if(spyCount<players.length-1){spyCount++; refresh();} };
  $('startBtn').onclick=startGame;

  $('timerToggle').onclick=toggleTimer;
  $('timerReset').onclick=resetTimer;
  $('toVote').onclick=()=>{ clearInterval(timer.id); showVote(); };

  $('accuseBtn').onclick=accuse;
  $('revealAllBtn').onclick=()=>finish('spy', 'Köstebek(ler) fark edilmeden tuttu.');

  $('guessSubmit').onclick=submitGuess;
  $('guessInput').addEventListener('keydown',e=>{ if(e.key==='Enter') submitGuess(); });
  $('guessSkip').onclick=()=>afterCatch(`${guessRole.name} tahmin etmedi.`);

  $('againNew').onclick=()=>{ round=null; show('s-setup'); refresh(); };
}

/* ============ BAŞLAT ============ */
bind();
renderCategories();
renderPlayers();
refresh();
