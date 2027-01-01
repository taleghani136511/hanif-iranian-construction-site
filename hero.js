(function(){
  var hx=document.querySelector('.hx');
  if(!hx||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var city=hx.querySelector('.city'),title=hx.querySelector('h1'),bld=hx.querySelector('.bld'),exc=hx.querySelector('.exc'),busy=false;
  function draw(){
    busy=false;
    var r=hx.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));
    city.style.transform='scale('+(1+.1*p)+')';
    title.style.transform='translateY('+(p*56)+'svh)';
    bld.style.transform='scale('+(1+.22*p)+')';
    exc.style.transform='translateX('+(-p*8)+'vw) scale('+(1+.35*p)+')';
  }
  function req(){if(!busy){busy=true;requestAnimationFrame(draw);}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);draw();
})();
