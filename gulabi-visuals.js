/* Gulabi Bagawat — shared navigation and progressive enhancement.
   Editorial covers are authored per story; never replace them with generic stock photos. */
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
})();