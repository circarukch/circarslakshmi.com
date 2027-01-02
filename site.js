(function(){
var d=document,H=d.querySelector('header'),M=d.getElementById('mbtn');
// Menu order: links marked data-first (About Us, then Shop) stay on top, all others are sorted A to Z.
// To add a product, add its link to the menu in index.html, about-us/, epc-contracts/ and shop/index.html.
var U=d.getElementById('menu');
[].slice.call(U.querySelectorAll('a:not([data-first])')).sort(function(a,b){return a.textContent.trim().localeCompare(b.textContent.trim(),'en',{sensitivity:'base'})}).forEach(function(a){U.appendChild(a)});
function menu(o){H.classList.toggle('open',o);M.setAttribute('aria-expanded',o?'true':'false')}
H.classList.add('js');M.hidden=false;
d.addEventListener('click',function(e){if(M.contains(e.target))menu(!H.classList.contains('open'));else if(e.target.closest('#menu a')||!H.contains(e.target))menu(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&H.classList.contains('open')){menu(false);M.focus()}});
d.querySelectorAll('.slider').forEach(function(s){
var t=s.querySelector('.track'),L=t.children,bar=s.querySelector('.bar'),D=s.querySelector('.dots'),P=s.querySelector('.prev'),N=s.querySelector('.next'),n=0,seen=false,calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,save=navigator.connection&&navigator.connection.saveData;
function go(i){t.scrollTo({left:L[Math.max(0,Math.min(L.length-1,i))].offsetLeft-L[0].offsetLeft,behavior:calm?'auto':'smooth'})}
function sync(){for(var i=0;i<L.length;i++){D.children[i][i===n?'setAttribute':'removeAttribute']('aria-current','true');var v=L[i].querySelector('video');if(v){if(i===n&&seen&&!v.stopped){var p=v.play();if(p)p.catch(function(){})}else v.pause()}}P.disabled=n===0;N.disabled=n===L.length-1}
for(var i=0;i<L.length;i++)(function(i){var b=d.createElement('button');b.type='button';b.setAttribute('aria-label','Show '+(i+1)+' of '+L.length);b.onclick=function(){go(i)};D.appendChild(b);
var v=L[i].querySelector('video');if(!v)return;v.controls=false;v.muted=true;v.stopped=!!(calm||save);
var k=d.createElement('button');k.type='button';k.className='play';k.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="pl" d="M8 5.500v13l10.500-6.500z"/><path class="pa" d="M9 6v12M15 6v12"/></svg>';L[i].appendChild(k);
function lab(){k.setAttribute('aria-label',v.paused?'Play video':'Pause video');k.classList.toggle('on',!v.paused)}
v.addEventListener('play',lab);v.addEventListener('pause',lab);lab();
k.onclick=function(){v.stopped=!v.paused;if(v.paused)v.play();else v.pause()}})(i);
P.onclick=function(){go(n-1)};N.onclick=function(){go(n+1)};
t.addEventListener('scroll',function(){var i=Math.round(t.scrollLeft/t.clientWidth);if(i!==n){n=i;sync()}});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;sync()},{threshold:.4}).observe(t);
bar.hidden=L.length<2;sync()});
})()
