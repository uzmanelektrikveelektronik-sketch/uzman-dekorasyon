// Fon müziği: J.S. Bach, Goldberg Varyasyonları, Aria. Piyano: Kimiko Ishizaka (Open Goldberg Variations, CC0)
(function(){
  var bar=document.querySelector('header .bar');if(!bar)return;
  var K='uzman-muzik',Y='uzman-muzik-yer';
  function oku(d,k){try{return d.getItem(k)}catch(e){return null}}
  function yaz(d,k,v){try{d.setItem(k,v)}catch(e){}}
  var st=document.createElement('style');
  st.textContent='header .bar{flex-wrap:nowrap!important;gap:12px}header .logo{white-space:nowrap}header .tel{margin-left:auto}header nav{flex-wrap:nowrap}header nav a{white-space:nowrap}@media(max-width:1300px){header nav{gap:2px}header nav a{padding:10px 6px;font-size:14px}}@media(min-width:1121px) and (max-width:1200px){header nav{gap:0}header nav a{padding:10px 5px}header .logo{font-size:19px}header .tel{font-size:15px}}'
  +'.muzik{flex:none;width:44px;height:44px;margin-left:4px;padding:0;display:grid;place-items:center;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;cursor:pointer}.muzik:hover{background:rgba(255,255,255,.26)}.muzik:focus-visible{outline:3px solid #fff;outline-offset:2px}'
  +'@media(max-width:480px){header .bar{gap:8px!important}header .logo{font-size:17px!important;gap:7px!important;white-space:nowrap}header .logo svg{width:34px;height:34px}header .tel{font-size:14px!important;white-space:nowrap}.muzik{margin-left:0;width:42px}}@media(max-width:350px){header .logo svg{display:none}}@media print{.muzik{display:none}}';
  document.head.appendChild(st);
  var b=document.createElement('button');b.type='button';b.className='muzik';bar.appendChild(b);
  var a=new Audio();a.preload='none';a.loop=true;a.volume=.35;a.src='/muzik/aria.aac';
  var kapali=oku(localStorage,K)==='kapali',yer=parseFloat(oku(sessionStorage,Y))||0,bekle=false;
  function ciz(){var c=!a.paused;b.setAttribute('aria-label',c?'Müziği kapat':'Müziği aç');b.title=c?'Müziği kapat':'Müziği aç';
    b.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>'+(c?'<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.300 6.500a8 8 0 0 1 0 11"/>':'<path d="M16 9.500l5 5M21 9.500l-5 5"/>')+'</svg>'}
  a.addEventListener('playing',function(){if(yer){try{a.currentTime=yer}catch(e){}yer=0}});
  a.addEventListener('play',ciz);a.addEventListener('pause',ciz);ciz();
  var olay=['click','touchend','keydown'];
  function birak(){olay.forEach(function(o){document.removeEventListener(o,ilk,true)})}
  function cal(){var p=a.play();return p?p.then(function(){birak();if(kapali)a.pause()}):Promise.resolve()}
  // Tarayıcı sesli açılışa izin vermezse müzik ilk dokunuşta başlar
  function ilk(e){var t=e.target&&e.target.closest?e.target:null;
    if(t&&(t.closest('.muzik')||t.closest('a[target=_blank],a[href^="tel:"]')))return;
    if(e.type==='keydown'&&(e.key==='Tab'||e.key==='Escape'))return;
    cal().catch(function(){ciz()})}
  if(!kapali){olay.forEach(function(o){document.addEventListener(o,ilk,true)});cal().catch(function(){ciz()})}
  b.addEventListener('click',function(){
    if(a.paused){kapali=false;yaz(localStorage,K,'acik');cal().catch(function(){ciz()})}
    else{kapali=true;yaz(localStorage,K,'kapali');birak();a.pause()}});
  document.addEventListener('visibilitychange',function(){if(document.hidden){bekle=!a.paused;a.pause()}else if(bekle&&!kapali){bekle=false;a.play().catch(function(){ciz()})}});
  addEventListener('pagehide',function(){if(a.currentTime)yaz(sessionStorage,Y,a.currentTime)});
})();
