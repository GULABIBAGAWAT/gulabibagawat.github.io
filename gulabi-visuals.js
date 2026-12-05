(()=>{const art=[
["https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1000&q=85","ART / MEMORY / RESISTANCE"],
["https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85","THE POLITICS OF MAKING"],
["https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85","CULTURE IS NEVER NEUTRAL"],
["https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85","LANDSCAPES OF BELONGING"],
["https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1000&q=85","POWER / PEOPLE / PLACE"],
["https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=85","NOTES FROM THE ARCHIVE"]];
const choose=(s)=>{s=(s||"").toLowerCase();if(/city|woman|gender|women/.test(s))return art[3][0];if(/protest|student|dissent|movement/.test(s))return art[2][0];if(/human|rights|solidarity|shadow/.test(s))return art[0][0];if(/geo|polit|power|state|diplom/.test(s))return art[4][0];if(/history|myth|culture|essay/.test(s))return art[1][0];return art[5][0]};
function init(){const header=document.querySelector('.site-header,.site-head');if(header&&!document.querySelector('.gb-art-strip')){const section=document.createElement('section');section.className='gb-art-strip';section.innerHTML='<div class="gb-art-head"><div><small>GULABI BAGAWAT / VISUAL NOTES</small><h2>Ideas, in images.</h2></div><small>SCROLL TO EXPLORE →</small></div><div class="gb-art-track">'+art.map(a=>'<div class="gb-art-tile"><img loading="lazy" src="'+a[0]+'" alt="'+a[1]+'"><span>'+a[1]+'</span></div>').join('')+'</div>';header.insertAdjacentElement('afterend',section)}
document.querySelectorAll('img').forEach(img=>{if(img.closest('.contributor-card')||/soumya-sharma|nitesh-kumar-yadav|mandala/.test(img.src))return;const context=[img.alt,img.closest('a')?.innerText,img.closest('article')?.querySelector('h1,h2,h3')?.innerText].filter(Boolean).join(' ');if(img.closest('.gb-art-tile'))return;img.src=choose(context);img.removeAttribute('srcset');});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();