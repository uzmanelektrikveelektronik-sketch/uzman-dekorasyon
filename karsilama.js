(function(){
  var btn=document.querySelector('.wabtn');if(!btn)return;
  var K='uzman-karsilama';
  // Çarpıyla kapatan, site içinde sayfa gezerken tekrar görmez; yeni girişte ve yenilemede yine çıkar
  var nav=(performance.getEntriesByType('navigation')[0]||{}).type;
  var icGezinti=nav!=='reload'&&document.referrer.indexOf(location.origin+'/')===0;
  try{if(!icGezinti)sessionStorage.removeItem(K);else if(sessionStorage.getItem(K))return}catch(e){}
  var no='https://wa.me/905353358569?text=';
  var isler=[['Banyo','banyo tadilatı'],['Mutfak','mutfak tadilatı'],['Elektrik','elektrik tesisatı'],['Su tesisatı','su tesisatı'],['Boya','boya badana'],['Başka bir iş','başka bir iş']];
  var st=document.createElement('style');
  st.textContent='.wahos{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:calc(max(18px,env(safe-area-inset-bottom)) + 72px);z-index:6;box-sizing:border-box;width:min(340px,calc(100vw - 36px));padding:16px;border-radius:16px;background:#fff;color:#16302e;box-shadow:0 12px 36px rgba(0,0,0,.35);font-size:16px;line-height:1.45;animation:wagel .3s ease-out}'
  +'@keyframes wagel{from{opacity:0;transform:translateY(12px)}}'
  +'.wahos b{display:block;font-size:18px;padding-right:40px}.wahos p{margin:4px 0 12px;color:inherit;font-size:16px}'
  +'.wahos div{display:flex;flex-wrap:wrap;gap:8px}'
  +'.wahos a{display:inline-flex;align-items:center;min-height:42px;padding:0 11px;border:1.5px solid #12843f;border-radius:999px;color:#0e6f34;background:#fff;font-weight:700;font-size:15px;text-decoration:none}.wahos a:hover{background:#e6f5ec}'
  +'.wahos button{position:absolute;top:6px;right:6px;width:44px;height:44px;border:0;background:none;color:#4a5f5d;font-size:26px;line-height:1;cursor:pointer}'
  +'.wahos a:focus-visible,.wahos button:focus-visible{outline:3px solid #12843f;outline-offset:2px}'
  +'@media(prefers-reduced-motion:reduce){.wahos{animation:none}}@media print{.wahos{display:none}}';
  var kutu=document.createElement('section');kutu.className='wahos';kutu.setAttribute('aria-label','Karşılama');
  kutu.innerHTML='<button type="button" aria-label="Kapat">×</button><b>Hoş geldiniz!</b><p>Size nasıl yardımcı olabiliriz? Seçin, WhatsApp’tan yazışalım.</p><div></div>';
  isler.forEach(function(i){var a=document.createElement('a');a.textContent=i[0];a.target='_blank';a.rel='noopener';a.href=no+encodeURIComponent('Merhaba, sitenizden yazıyorum. '+i[1].charAt(0).toLocaleUpperCase('tr')+i[1].slice(1)+' için bilgi almak istiyorum.');kutu.querySelector('div').appendChild(a)});
  function kapat(){kutu.remove();try{sessionStorage.setItem(K,'1')}catch(e){}}
  kutu.querySelector('button').addEventListener('click',kapat);
  kutu.addEventListener('click',function(e){if(e.target.closest('a'))setTimeout(function(){kutu.remove()},300)});
  btn.addEventListener('click',function(){kutu.remove()});
  setTimeout(function(){document.head.appendChild(st);btn.before(kutu)},1500);
})();
