(function(){
  var hx=document.querySelector('.hx');
  if(!hx||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var city=hx.querySelector('.city'),title=hx.querySelector('h1'),bld=hx.querySelector('.bld'),exc=hx.querySelector('.exc'),busy=false;
  function draw(){
    busy=false;
    var r=hx.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));
    city.style.transform='scale('+(1+.06*p)+')';
    title.style.transform='translateY('+(p*(innerWidth<innerHeight*.75?44:22))+'svh)';
  }
  function req(){if(!busy){busy=true;requestAnimationFrame(draw);}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);draw();
})();
