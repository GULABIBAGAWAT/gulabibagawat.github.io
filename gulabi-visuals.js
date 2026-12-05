/* Shared Gulabi Bagawat navigation and image carousel */
(()=> {
 const $=(s,r=document)=>r.querySelector(s);
 const nav=$('#mobileNav'), toggle=$('#menuToggle');
 if(nav&&toggle){
  toggle.addEventListener('click',()=>{
   const open=nav.classList.toggle('open');
   toggle.setAttribute('aria-expanded',String(open));
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
 }
 const year=$('#year'); if(year) year.textContent=new Date().getFullYear();
 const assets=[
  ['12-gulabi-bagawat-cover.webp','The Gulabi Bagawat cover','A feminist journal of ideas'],
  ['13-gulabi-art-atlas.webp','The pink revolt visual atlas','Art, identity and everyday politics'],
  ['04-pink-revolt-poster.webp','Pink Revolt','A visual language of dissent'],
  ['05-desi-bhabhi-poster.webp','Desi Bhabhi','Culture, body and representation'],
  ['03-palestine-solidarity-poster.webp','Solidarity and liberation','A poster on resistance and human dignity'],
  ['08-geopolitics-collage.webp','Geopolitics, power and protest','World order through a critical lens'],
  ['07-nari-tv-poster.webp','Nari TV','Gender, media and popular culture'],
  ['09-niobe-myth-art.webp','Myth, memory and power','Classical art revisited'],
  ['10-trojan-horse-art.webp','The Trojan Horse','History, strategy and political imagination'],
  ['02-kashmiri-portrait.webp','A portrait from Kashmir','People, place and memory'],
  ['11-gulabi-lotus-poster.webp','The Gulabi lotus','The visual emblem of the rebellion'],
  ['06-diet-coke-collage.webp','Everyday culture collage','Consumer culture and visual politics']
 ];
 const gallery=document.createElement('section');
 gallery.className='gb-gallery';
 gallery.setAttribute('aria-label','Gulabi Bagawat visual notebook');
 gallery.innerHTML='<div class="gb-gallery-inner"><div class="gb-gallery-head"><div><div class="gb-gallery-kicker">THE GULABI VISUAL NOTEBOOK · 2026</div><h2 class="gb-gallery-title">Ideas, in images.</h2></div><div class="gb-gallery-controls"><button type="button" class="gb-prev" aria-label="Scroll images left">‹</button><button type="button" class="gb-next" aria-label="Scroll images right">›</button></div></div><div class="gb-gallery-track" tabindex="0">'+assets.map(a=>'<figure class="gb-gallery-card"><img loading="lazy" src="assets/gulabi/'+a[0]+'" alt="'+a[1]+'"><figcaption>'+a[1]+'<span>'+a[2]+'</span></figcaption></figure>').join('')+'</div></div>';
 const track=$('.gb-gallery-track',gallery);
 $('.gb-prev',gallery).addEventListener('click',()=>track.scrollBy({left:-track.clientWidth*.78,behavior:'smooth'}));
 $('.gb-next',gallery).addEventListener('click',()=>track.scrollBy({left:track.clientWidth*.78,behavior:'smooth'}));
 const anchor=$('.hero')||$('.page-intro')||$('main')||$('body');
 if(anchor&& !$('.gb-gallery')) anchor.insertAdjacentElement(anchor.classList.contains('hero')?'afterend':'afterend',gallery);
})();