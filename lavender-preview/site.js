const aside=document.querySelector('.aside');const note=document.querySelector('#net-note');aside.addEventListener('click',()=>{const open=aside.getAttribute('aria-expanded')==='true';aside.setAttribute('aria-expanded',String(!open));note.hidden=open;});document.querySelector('#year').textContent=new Date().getFullYear();

const dialog=document.querySelector('#site-menu'), trigger=document.querySelector('.menu-button'), closeButton=document.querySelector('.menu-close');
const menuLinks=[...dialog.querySelectorAll('a[href^="#"]')];
function markCurrent(){const current=location.hash||'#home';for(const link of menuLinks){if(link.closest('nav')&&link.hash===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}
trigger.addEventListener('click',()=>{markCurrent();dialog.showModal();trigger.setAttribute('aria-expanded','true');});
closeButton.addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{trigger.setAttribute('aria-expanded','false');});
menuLinks.forEach(link=>link.addEventListener('click',()=>dialog.close()));
window.addEventListener('hashchange',markCurrent);
