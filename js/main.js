(function(){
var d=document,root=d.documentElement;
var tg=d.getElementById('mob-toggle'),dr=d.getElementById('mob-drawer'),ov=d.getElementById('mob-overlay'),cl=d.getElementById('drawer-close');
function setOpen(o){if(!dr)return;dr.classList.toggle('open',o);if(ov)ov.classList.toggle('visible',o);if(tg){tg.setAttribute('aria-expanded',o?'true':'false');tg.classList.toggle('active',o);}root.style.overflow=o?'hidden':'';}
if(tg)tg.addEventListener('click',function(){setOpen(!dr.classList.contains('open'));});
if(cl)cl.addEventListener('click',function(){setOpen(false);});
if(ov)ov.addEventListener('click',function(){setOpen(false);});
d.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});
if(dr)dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setOpen(false);});});
window.addEventListener('resize',function(){if(window.innerWidth>900)setOpen(false);});
d.querySelectorAll('.faq-q').forEach(function(b){b.addEventListener('click',function(){
var it=b.parentNode,a=it.querySelector('.faq-a'),o=!it.classList.contains('open');
it.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');
a.style.maxHeight=o?a.scrollHeight+'px':null;});});
})();
