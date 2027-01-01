(function(){var s=document.querySelector('.map');if(!s||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var cap=document.getElementById('map-cap'),txt=[].map.call(document.querySelectorAll('.steps-list p'),function(e){return e.textContent}),way=document.getElementById('way'),dot=document.getElementById('dot'),w=document.getElementById('world'),pins=[].slice.call(document.querySelectorAll('.map .pin')),L=way.getTotalLength(),busy=false;
var at=pins.map(function(g,i){return i/(pins.length-1)});way.style.strokeDasharray=L;
function draw(){busy=false;var r=s.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));
way.style.strokeDashoffset=L*(1-p);var q=way.getPointAtLength(L*p);dot.setAttribute('cx',q.x);dot.setAttribute('cy',q.y);
w.setAttribute('transform','translate('+(400-q.x)*.5+','+(400-q.y)+')');pins.forEach(function(g,i){g.classList.toggle('on',p>=at[i]-.04);if(p>=at[i]-.04&&cap.textContent!==txt[i]&&(i===pins.length-1||p<at[i+1]-.04))cap.textContent=txt[i]});}
function req(){if(!busy){busy=true;requestAnimationFrame(draw)}}addEventListener('scroll',req,{passive:true});addEventListener('resize',req);draw();})();
