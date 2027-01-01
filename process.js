(function(){
  var video=document.querySelector('.process-video'),list=document.querySelector('.steps-list');
  if(!video||!list||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items=list.querySelectorAll('li'),busy=false;
  list.classList.add('live');
  function clamp(v){return Math.min(1,Math.max(0,v));}
  function draw(){
    busy=false;
    var h=innerHeight,v=video.getBoundingClientRect(),l=list.getBoundingClientRect(),line=h*.72;
    video.style.setProperty('--grow',.72+.28*clamp((h-v.top)/(h*.75)));
    list.style.setProperty('--fill',clamp((line-l.top)/l.height));
    items.forEach(function(li){li.classList.toggle('on',li.getBoundingClientRect().top+30<line);});
  }
  function req(){if(!busy){busy=true;requestAnimationFrame(draw);}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);draw();
})();
